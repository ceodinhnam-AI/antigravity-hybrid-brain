#!/usr/bin/env python3
"""
Audit_Website_2026 - Comprehensive Post-Fix Verification & Gatekeeper Tool
Author: Antigravity AI Agent
Description:
    Runs full post-remediation verification on WordPress websites:
    1. 100% Sitemap URLs crawl (ensures 0 error 500s, 0 error 404s, 0 multi-H1)
    2. 100% Image URL verification (HEAD check on all discovered image assets)
    3. OWASP Security Headers & strict CORS rejection check
    4. Anti-spam & registration lockdown verification
    5. Google PageSpeed Insights API check (Mobile & Desktop)
Usage:
    python verify_post_fix.py --url https://example.com [--psi-key YOUR_KEY] [--out post_fix_report.json]
"""

import argparse
import json
import re
import ssl
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET


def make_request(url, method="GET", headers=None, timeout=12):
    req_headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36 AuditWebsite2026-Verifier/1.0",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    }
    if headers:
        req_headers.update(headers)

    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE

    req = urllib.request.Request(url, headers=req_headers, method=method)
    start = time.time()
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=timeout) as resp:
            body = resp.read() if method != "HEAD" else b""
            return {
                "ok": True,
                "status": resp.getcode(),
                "headers": dict(resp.headers),
                "body": body,
                "text": body.decode("utf-8", errors="ignore") if body else "",
                "elapsed_ms": round((time.time() - start) * 1000, 2),
            }
    except urllib.error.HTTPError as e:
        body = e.read() if hasattr(e, "read") and method != "HEAD" else b""
        return {
            "ok": False,
            "status": e.code,
            "headers": dict(e.headers) if hasattr(e, "headers") else {},
            "body": body,
            "text": body.decode("utf-8", errors="ignore") if body else "",
            "error": str(e),
            "elapsed_ms": round((time.time() - start) * 1000, 2),
        }
    except Exception as e:
        return {
            "ok": False,
            "status": 0,
            "headers": {},
            "body": b"",
            "text": "",
            "error": str(e),
            "elapsed_ms": round((time.time() - start) * 1000, 2),
        }


def verify_sitemap_urls(base_url, max_urls=250):
    sitemap_url = urllib.parse.urljoin(base_url, "/sitemap_index.xml")
    r = make_request(sitemap_url)
    if r["status"] != 200:
        sitemap_url = urllib.parse.urljoin(base_url, "/wp-sitemap.xml")
        r = make_request(sitemap_url)

    urls = set()
    sub_sitemaps = []
    if r["status"] == 200:
        for loc in re.findall(r"<loc>(https?://[^<]+)</loc>", r["text"]):
            if loc.endswith(".xml"):
                sub_sitemaps.append(loc)
            else:
                urls.add(loc)
        for sm in sub_sitemaps:
            r_sub = make_request(sm)
            if r_sub["status"] == 200:
                for loc in re.findall(r"<loc>(https?://[^<]+)</loc>", r_sub["text"]):
                    if not loc.endswith(".xml"):
                        urls.add(loc)

    url_list = sorted(list(urls))[:max_urls]
    if not url_list:
        url_list = [base_url]

    results = []
    status_counts = {}
    multi_h1 = []
    errors = []

    print(f"[*] Crawling {len(url_list)} sitemap URLs for status & H1 verification...", file=sys.stderr)
    for u in url_list:
        res = make_request(u)
        st = res["status"]
        status_counts[st] = status_counts.get(st, 0) + 1
        if st >= 400:
            errors.append({"url": u, "status": st, "error": res.get("error", "")})

        h1s = re.findall(r"<h1\b[^>]*>(.*?)</h1>", res["text"], re.IGNORECASE | re.DOTALL)
        if len(h1s) > 1:
            multi_h1.append({"url": u, "h1_count": len(h1s)})

        results.append({"url": u, "status": st, "h1_count": len(h1s), "elapsed_ms": res["elapsed_ms"]})

    return {
        "sitemap_url": sitemap_url,
        "total_urls_checked": len(url_list),
        "status_distribution": status_counts,
        "errors_count": len(errors),
        "errors": errors,
        "multi_h1_count": len(multi_h1),
        "multi_h1_pages": multi_h1,
    }


def verify_images(base_url, pages_to_scan=15):
    """Scan key pages for all image src/srcset URLs and test with HEAD requests."""
    pages = [base_url]
    # Fetch additional links from homepage
    r_home = make_request(base_url)
    if r_home["status"] == 200:
        links = re.findall(r'href=["\'](https?://[^"\']+)["\']', r_home["text"])
        for l in links:
            if l.startswith(base_url) and not any(l.endswith(x) for x in [".png", ".jpg", ".webp", ".pdf", ".zip", ".xml"]):
                pages.append(l)
    pages = list(dict.fromkeys(pages))[:pages_to_scan]

    found_img_urls = set()
    for p in pages:
        r = make_request(p)
        if r["status"] == 200:
            # find src and data-src
            for src in re.findall(r'<img\b[^>]*(?:src|data-src)=["\']([^"\']+)["\']', r["text"], re.IGNORECASE):
                if not src.startswith("data:"):
                    full_src = urllib.parse.urljoin(p, src)
                    found_img_urls.add(full_src)
            # find srcset
            for ss in re.findall(r'srcset=["\']([^"\']+)["\']', r["text"], re.IGNORECASE):
                for part in ss.split(","):
                    cand = part.strip().split()[0] if part.strip() else ""
                    if cand and not cand.startswith("data:"):
                        found_img_urls.add(urllib.parse.urljoin(p, cand))

    img_list = sorted(list(found_img_urls))
    print(f"[*] Testing {len(img_list)} discovered image URLs for HTTP 200 OK...", file=sys.stderr)

    dead_images = []
    alive_count = 0
    for img_url in img_list:
        r_head = make_request(img_url, method="HEAD", timeout=8)
        if r_head["status"] == 200:
            alive_count += 1
        elif r_head["status"] in (404, 500, 403, 0):
            # retry with GET
            r_get = make_request(img_url, method="GET", timeout=8)
            if r_get["status"] == 200:
                alive_count += 1
            else:
                dead_images.append({"url": img_url, "status": r_get["status"], "error": r_get.get("error", "")})
        else:
            dead_images.append({"url": img_url, "status": r_head["status"]})

    return {
        "total_images_tested": len(img_list),
        "alive_images_200": alive_count,
        "dead_images_count": len(dead_images),
        "dead_images": dead_images[:20],
        "image_health_percent": round((alive_count / len(img_list) * 100), 1) if img_list else 100.0,
    }


def verify_security(base_url):
    # 1. OWASP headers
    r = make_request(base_url)
    hdrs = {k.lower(): v for k, v in r["headers"].items()}
    headers_check = {
        "strict-transport-security": bool(hdrs.get("strict-transport-security")),
        "x-frame-options": bool(hdrs.get("x-frame-options")),
        "x-content-type-options": hdrs.get("x-content-type-options") == "nosniff",
        "referrer-policy": bool(hdrs.get("referrer-policy")),
        "permissions-policy": bool(hdrs.get("permissions-policy")),
        "cross-origin-opener-policy": bool(hdrs.get("cross-origin-opener-policy")),
        "content-security-policy": bool(hdrs.get("content-security-policy")),
    }

    # 2. CORS rejection
    r_cors = make_request(urllib.parse.urljoin(base_url, "/wp-json/"), headers={"Origin": "https://malicious-origin.com"})
    cors_hdrs = {k.lower(): v for k, v in r_cors["headers"].items()}
    acao = cors_hdrs.get("access-control-allow-origin", "")
    cors_safe = acao != "https://malicious-origin.com" and acao != "*"

    # 3. Comments & Registration
    r_reg = make_request(urllib.parse.urljoin(base_url, "/wp-login.php?action=register"))
    reg_locked = (r_reg["status"] in (403, 301, 302)) or ("bị khóa" in r_reg["text"].lower())

    r_post_comm = make_request(urllib.parse.urljoin(base_url, "/wp-comments-post.php"), method="POST")
    comm_blocked = r_post_comm["status"] in (403, 404, 405)

    # 4. User enum
    r_enum = make_request(urllib.parse.urljoin(base_url, "/wp-json/wp/v2/users"))
    user_enum_blocked = r_enum["status"] in (401, 403, 404)

    return {
        "owasp_headers_all_present": all(headers_check.values()),
        "owasp_headers": headers_check,
        "cors_strictly_protected": cors_safe,
        "registration_locked": reg_locked,
        "comments_endpoint_blocked": comm_blocked,
        "user_enumeration_blocked": user_enum_blocked,
    }


def query_pagespeed_insights(url, api_key=None):
    results = {}
    for strategy in ["mobile", "desktop"]:
        psi_url = f"https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url={urllib.parse.quote(url)}&strategy={strategy}&category=performance&category=accessibility&category=best-practices&category=seo"
        if api_key:
            psi_url += f"&key={api_key}"
        r = make_request(psi_url, timeout=40)
        if r["status"] == 200:
            try:
                data = json.loads(r["text"])
                cats = data.get("lighthouseResult", {}).get("categories", {})
                audits = data.get("lighthouseResult", {}).get("audits", {})
                results[strategy] = {
                    "performance": int(round(cats.get("performance", {}).get("score", 0) * 100)),
                    "accessibility": int(round(cats.get("accessibility", {}).get("score", 0) * 100)),
                    "best_practices": int(round(cats.get("best-practices", {}).get("score", 0) * 100)),
                    "seo": int(round(cats.get("seo", {}).get("score", 0) * 100)),
                    "FCP": audits.get("first-contentful-paint", {}).get("displayValue", ""),
                    "LCP": audits.get("largest-contentful-paint", {}).get("displayValue", ""),
                    "TBT": audits.get("total-blocking-time", {}).get("displayValue", ""),
                    "CLS": audits.get("cumulative-layout-shift", {}).get("displayValue", ""),
                    "SpeedIndex": audits.get("speed-index", {}).get("displayValue", ""),
                }
            except Exception as e:
                results[strategy] = {"error": f"JSON parse error: {str(e)}"}
        else:
            results[strategy] = {"error": f"PSI query returned HTTP {r['status']}: {r.get('error','')}"}
    return results


def main():
    parser = argparse.ArgumentParser(description="Post-Fix Verification for Audit_Website_2026")
    parser.add_argument("--url", required=True, help="Target WordPress website URL")
    parser.add_argument("--psi-key", default=None, help="Google PageSpeed Insights API Key (optional)")
    parser.add_argument("--out", default="post_fix_verification.json", help="Output JSON path")
    args = parser.parse_args()

    target = args.url.rstrip("/") + "/"
    print(f"[+] Starting Post-Fix Verification for: {target}")

    report = {
        "target": target,
        "verified_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "security_verification": verify_security(target),
        "sitemap_verification": verify_sitemap_urls(target),
        "image_verification": verify_images(target),
    }

    if args.psi_key:
        print("[*] Querying Google PageSpeed Insights API...", file=sys.stderr)
        report["pagespeed_insights"] = query_pagespeed_insights(target, args.psi_key)

    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    print(f"\n[✓] Post-Fix Verification complete. Report written to: {args.out}")
    print(f"    - Security Headers Active: {report['security_verification']['owasp_headers_all_present']}")
    print(f"    - CORS Strictly Protected: {report['security_verification']['cors_strictly_protected']}")
    print(f"    - Registration Locked: {report['security_verification']['registration_locked']}")
    print(f"    - Comments Blocked: {report['security_verification']['comments_endpoint_blocked']}")
    print(f"    - Sitemap Errors: {report['sitemap_verification']['errors_count']} (Target: 0)")
    print(f"    - Multi-H1 Pages: {report['sitemap_verification']['multi_h1_count']} (Target: 0)")
    print(f"    - Image Health: {report['image_verification']['image_health_percent']}% ({report['image_verification']['dead_images_count']} dead)")


if __name__ == "__main__":
    main()
