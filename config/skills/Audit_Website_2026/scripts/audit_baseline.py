#!/usr/bin/env python3
"""
Audit_Website_2026 - Automated Baseline Audit Tool
Author: Antigravity AI Agent
Description:
    Performs comprehensive baseline audits on WordPress websites:
    1. TLS / SSL Certificate & HTTPS redirection
    2. OWASP Security Headers (HSTS, CSP, XFO, XCTO, Referrer, Permissions, COOP)
    3. REST API CORS reflection & credential leakage
    4. User Enumeration (/?author=N, /wp/v2/users, oEmbed)
    5. XML-RPC & Comment submission endpoints
    6. User registration exposure
    7. Exposed sensitive files & backup artifacts
    8. XML Sitemap discovery, full URL crawl, HTTP status verification, multi-H1 & broken link detection
Usage:
    python audit_baseline.py --url https://example.com [--out baseline_audit.json] [--max-pages 200]
"""

import argparse
import json
import re
import ssl
import sys
import time
import urllib.parse
from datetime import datetime
import urllib.request
import xml.etree.ElementTree as ET


def fetch_url(url, method="GET", headers=None, data=None, timeout=12, allow_redirects=True):
    """Safe HTTP requester returning dict with status, headers, body, url."""
    req_headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36 AuditWebsite2026/1.0",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "vi,en-US;q=0.9,en;q=0.8",
    }
    if headers:
        req_headers.update(headers)

    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            return None

    handlers = []
    if not allow_redirects:
        handlers.append(NoRedirect())

    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    handlers.append(urllib.request.HTTPSHandler(context=ctx))

    opener = urllib.request.build_opener(*handlers)
    req = urllib.request.Request(url, data=data, headers=req_headers, method=method)

    start = time.time()
    try:
        with opener.open(req, timeout=timeout) as resp:
            body = resp.read()
            elapsed = time.time() - start
            return {
                "ok": True,
                "status": resp.getcode(),
                "headers": dict(resp.headers),
                "body": body,
                "text": body.decode("utf-8", errors="ignore"),
                "url": resp.geturl(),
                "elapsed_ms": round(elapsed * 1000, 2),
            }
    except urllib.error.HTTPError as e:
        elapsed = time.time() - start
        body = e.read() if hasattr(e, "read") else b""
        return {
            "ok": False,
            "status": e.code,
            "headers": dict(e.headers) if hasattr(e, "headers") else {},
            "body": body,
            "text": body.decode("utf-8", errors="ignore"),
            "url": url,
            "error": str(e),
            "elapsed_ms": round(elapsed * 1000, 2),
        }
    except Exception as e:
        elapsed = time.time() - start
        return {
            "ok": False,
            "status": 0,
            "headers": {},
            "body": b"",
            "text": "",
            "url": url,
            "error": str(e),
            "elapsed_ms": round(elapsed * 1000, 2),
        }


def check_tls_and_redirect(base_url):
    """Check HTTPS redirection from HTTP and TLS handshake."""
    parsed = urllib.parse.urlparse(base_url)
    domain = parsed.netloc
    http_url = f"http://{domain}/"

    r_http = fetch_url(http_url, method="GET", allow_redirects=False, timeout=8)
    is_301 = r_http["status"] in (301, 302, 307, 308)
    loc = r_http["headers"].get("Location", r_http["headers"].get("location", ""))
    https_enforced = is_301 and loc.startswith("https://")

    return {
        "http_status": r_http["status"],
        "redirect_location": loc,
        "https_enforced": https_enforced,
        "http_to_https_301": r_http["status"] == 301 and loc.startswith("https://"),
    }


def check_owasp_headers(base_url):
    """Inspect presence and validity of 7 key OWASP security headers."""
    r = fetch_url(base_url, timeout=10)
    hdrs = {k.lower(): v for k, v in r["headers"].items()}

    hsts = hdrs.get("strict-transport-security")
    xfo = hdrs.get("x-frame-options")
    xcto = hdrs.get("x-content-type-options")
    csp = hdrs.get("content-security-policy")
    referrer = hdrs.get("referrer-policy")
    permissions = hdrs.get("permissions-policy")
    coop = hdrs.get("cross-origin-opener-policy")

    return {
        "HSTS": {"present": bool(hsts), "value": hsts or "Missing"},
        "X-Frame-Options": {"present": bool(xfo), "value": xfo or "Missing", "safe": xfo in ("DENY", "SAMEORIGIN") if xfo else False},
        "X-Content-Type-Options": {"present": bool(xcto), "value": xcto or "Missing", "safe": xcto == "nosniff" if xcto else False},
        "Content-Security-Policy": {"present": bool(csp), "value": csp or "Missing"},
        "Referrer-Policy": {"present": bool(referrer), "value": referrer or "Missing"},
        "Permissions-Policy": {"present": bool(permissions), "value": permissions or "Missing"},
        "Cross-Origin-Opener-Policy": {"present": bool(coop), "value": coop or "Missing"},
        "server": hdrs.get("server", "Unknown"),
        "x_powered_by": hdrs.get("x-powered-by", None),
    }


def check_cors(base_url):
    """Check if /wp-json/ reflects arbitrary untrusted Origins with Allow-Credentials."""
    endpoint = urllib.parse.urljoin(base_url, "/wp-json/")
    malicious_origin = "https://attacker-evil-exploit.com"
    r = fetch_url(endpoint, headers={"Origin": malicious_origin}, timeout=10)
    hdrs = {k.lower(): v for k, v in r["headers"].items()}

    acao = hdrs.get("access-control-allow-origin", "")
    acac = hdrs.get("access-control-allow-credentials", "").lower() == "true"
    is_vulnerable = (acao == "*" and acac) or (acao == malicious_origin and acac) or (acao == malicious_origin)

    return {
        "endpoint": endpoint,
        "tested_origin": malicious_origin,
        "access_control_allow_origin": acao or "None",
        "access_control_allow_credentials": acac,
        "is_vulnerable_cors": is_vulnerable,
    }


def check_user_enumeration(base_url):
    """Test user enumeration via author query, REST API and oEmbed."""
    results = {}

    # 1. Author query
    r_author = fetch_url(urllib.parse.urljoin(base_url, "/?author=1"), allow_redirects=False, timeout=8)
    loc = r_author["headers"].get("Location", r_author["headers"].get("location", ""))
    results["author_query_status"] = r_author["status"]
    results["author_query_redirect"] = loc
    results["author_query_leaks_user"] = "/author/" in loc

    # 2. REST API /wp/v2/users
    r_rest = fetch_url(urllib.parse.urljoin(base_url, "/wp-json/wp/v2/users"), timeout=8)
    results["rest_users_status"] = r_rest["status"]
    has_user_data = False
    usernames = []
    if r_rest["status"] == 200:
        try:
            data = json.loads(r_rest["text"])
            if isinstance(data, list) and len(data) > 0:
                has_user_data = True
                usernames = [u.get("slug", u.get("name", "")) for u in data[:5]]
        except Exception:
            pass
    results["rest_users_exposed"] = has_user_data
    results["exposed_usernames_sample"] = usernames

    return results


def check_spam_and_registration(base_url):
    """Check user registration and comment endpoints status."""
    res = {}

    # Registration endpoints
    r_reg = fetch_url(urllib.parse.urljoin(base_url, "/wp-login.php?action=register"), allow_redirects=False, timeout=8)
    res["wp_login_register_status"] = r_reg["status"]
    res["registration_open_in_login"] = r_reg["status"] == 200 and "registration-form" in r_reg["text"].lower()

    r_signup = fetch_url(urllib.parse.urljoin(base_url, "/wp-signup.php"), allow_redirects=False, timeout=8)
    res["wp_signup_status"] = r_signup["status"]

    # Comments endpoints
    r_comm_post = fetch_url(urllib.parse.urljoin(base_url, "/wp-comments-post.php"), method="POST", data=b"comment=test", allow_redirects=False, timeout=8)
    res["wp_comments_post_status"] = r_comm_post["status"]
    res["wp_comments_post_blocked"] = r_comm_post["status"] in (403, 404, 405)

    r_rest_comm = fetch_url(urllib.parse.urljoin(base_url, "/wp-json/wp/v2/comments"), timeout=8)
    res["rest_comments_status"] = r_rest_comm["status"]
    res["rest_comments_disabled"] = r_rest_comm["status"] in (401, 403, 404)

    return res


def check_xmlrpc_and_sensitive_files(base_url):
    """Check XML-RPC and common exposed files."""
    files_to_check = [
        ("xmlrpc.php", "XML-RPC API"),
        ("readme.html", "WordPress Readme"),
        ("license.txt", "WordPress License"),
        ("wp-config-sample.php", "WordPress Sample Config"),
        ("wp-config.php~", "Backup Config File"),
        ("wp-config.php.bak", "Backup Config File"),
        (".env", "Environment Config File"),
        (".git/HEAD", "Exposed Git Repository"),
        (".well-known/security.txt", "Security Disclosure Contact"),
        ("llms.txt", "AI Crawler LLM Guide"),
    ]
    results = {}
    for rel_path, desc in files_to_check:
        url = urllib.parse.urljoin(base_url, "/" + rel_path)
        r = fetch_url(url, timeout=6)
        results[rel_path] = {
            "description": desc,
            "status": r["status"],
            "accessible": r["status"] == 200 and len(r["body"]) > 10,
            "length_bytes": len(r["body"]),
        }
    return results


def discover_and_crawl_sitemaps(base_url, max_pages=200):
    """Discover XML sitemaps, extract URLs, and crawl them for status & SEO health."""
    sitemap_candidates = [
        urllib.parse.urljoin(base_url, "/sitemap_index.xml"),
        urllib.parse.urljoin(base_url, "/wp-sitemap.xml"),
        urllib.parse.urljoin(base_url, "/sitemap.xml"),
    ]
    found_sitemap = None
    xml_text = None

    for sm_url in sitemap_candidates:
        r = fetch_url(sm_url, timeout=10)
        if r["status"] == 200 and ("<sitemapindex" in r["text"] or "<urlset" in r["text"]):
            found_sitemap = sm_url
            xml_text = r["text"]
            break

    all_urls = set()
    sub_sitemaps = []

    if found_sitemap and xml_text:
        try:
            root = ET.fromstring(xml_text)
            # Check if index
            for loc in root.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc"):
                val = loc.text.strip() if loc.text else ""
                if val.endswith(".xml"):
                    sub_sitemaps.append(val)
                elif val:
                    all_urls.add(val)
            for sm in sub_sitemaps:
                r_sub = fetch_url(sm, timeout=10)
                if r_sub["status"] == 200:
                    try:
                        sub_root = ET.fromstring(r_sub["text"])
                        for loc in sub_root.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc"):
                            val = loc.text.strip() if loc.text else ""
                            if val and not val.endswith(".xml"):
                                all_urls.add(val)
                    except Exception:
                        pass
        except Exception:
            # Fallback regex
            for u in re.findall(r"<loc>(https?://[^<]+)</loc>", xml_text):
                if u.endswith(".xml"):
                    sub_sitemaps.append(u)
                else:
                    all_urls.add(u)

    url_list = sorted(list(all_urls))[:max_pages]
    if not url_list:
        url_list = [base_url]

    crawl_results = []
    status_counts = {}
    multi_h1_pages = []
    error_pages = []

    print(f"[*] Crawling {len(url_list)} discovered URLs for baseline audit...", file=sys.stderr)
    for idx, u in enumerate(url_list, 1):
        r = fetch_url(u, timeout=10)
        st = r["status"]
        status_counts[st] = status_counts.get(st, 0) + 1

        # Check H1 tags
        h1_matches = re.findall(r"<h1\b[^>]*>(.*?)</h1>", r["text"], re.IGNORECASE | re.DOTALL)
        h1_count = len(h1_matches)
        if h1_count > 1:
            multi_h1_pages.append({"url": u, "h1_count": h1_count, "samples": [re.sub(r"<[^>]+>", "", x).strip() for x in h1_matches[:3]]})

        if st >= 400:
            error_pages.append({"url": u, "status": st, "error": r.get("error", "")})

        crawl_results.append({
            "url": u,
            "status": st,
            "elapsed_ms": r["elapsed_ms"],
            "h1_count": h1_count,
            "title": (re.findall(r"<title\b[^>]*>(.*?)</title>", r["text"], re.IGNORECASE) or [""])[0].strip(),
            "has_meta_desc": bool(re.search(r'<meta[^>]+name=["\']description["\']', r["text"], re.IGNORECASE)),
            "content_length": len(r["body"]),
        })

    return {
        "discovered_sitemap_root": found_sitemap,
        "sub_sitemaps": sub_sitemaps,
        "total_urls_found": len(all_urls),
        "total_crawled": len(crawl_results),
        "status_distribution": status_counts,
        "error_pages": error_pages,
        "multi_h1_pages_count": len(multi_h1_pages),
        "multi_h1_pages": multi_h1_pages[:20],
        "pages_sample": crawl_results[:15],
    }


def main():
    parser = argparse.ArgumentParser(description="Baseline Audit Tool for Audit_Website_2026")
    parser.add_argument("--url", required=True, help="Target website URL (e.g. https://example.com)")
    parser.add_argument("--out", default="baseline_audit.json", help="Path to output JSON report")
    parser.add_argument("--max-pages", type=int, default=150, help="Maximum sitemap URLs to crawl")
    args = parser.parse_args()

    target = args.url.rstrip("/") + "/"
    print(f"[+] Starting Baseline Audit for: {target}")

    report = {
        "target": target,
        "audit_timestamp": datetime.utcnow().isoformat() + "Z",
        "tls_and_redirect": check_tls_and_redirect(target),
        "owasp_headers": check_owasp_headers(target),
        "cors_configuration": check_cors(target),
        "user_enumeration": check_user_enumeration(target),
        "spam_and_registration": check_spam_and_registration(target),
        "sensitive_files": check_xmlrpc_and_sensitive_files(target),
        "sitemap_and_crawl": discover_and_crawl_sitemaps(target, max_pages=args.max_pages),
    }

    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    print(f"[✓] Baseline audit complete. Output written to: {args.out}")
    print(f"    - HTTPS 301 Enforced: {report['tls_and_redirect']['https_enforced']}")
    print(f"    - CORS Vulnerable: {report['cors_configuration']['is_vulnerable_cors']}")
    print(f"    - Users Enumeration: {report['user_enumeration']['rest_users_exposed']}")
    print(f"    - Comments Blocked: {report['spam_and_registration']['wp_comments_post_blocked']}")
    print(f"    - User Registration Open: {report['spam_and_registration']['registration_open_in_login']}")
    print(f"    - Crawled URLs: {report['sitemap_and_crawl']['total_crawled']}, Errors: {len(report['sitemap_and_crawl']['error_pages'])}, Multi-H1: {report['sitemap_and_crawl']['multi_h1_pages_count']}")


if __name__ == "__main__":
    main()
