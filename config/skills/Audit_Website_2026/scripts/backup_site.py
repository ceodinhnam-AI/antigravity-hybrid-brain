#!/usr/bin/env python3
"""
Audit_Website_2026 - WordPress REST & Content Backup Tool
Author: Antigravity AI Agent
Description:
    Creates a pre-remediation backup of WordPress contents via REST API
    and provides helpers for database dump retrieval.
Usage:
    python backup_site.py --url https://example.com --user admin --app-pass "xxxx xxxx xxxx xxxx" --out-dir ./backups
"""

import argparse
import base64
import json
import os
import ssl
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime


def make_request(url, auth_header=None, timeout=15):
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE

    req_headers = {
        "User-Agent": "AuditWebsite2026-Backup/1.0",
        "Accept": "application/json",
    }
    if auth_header:
        req_headers["Authorization"] = auth_header

    req = urllib.request.Request(url, headers=req_headers)
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=timeout) as resp:
            data = resp.read()
            return {
                "ok": True,
                "status": resp.getcode(),
                "data": json.loads(data.decode("utf-8", errors="ignore")),
                "headers": dict(resp.headers),
            }
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="ignore") if hasattr(e, "read") else ""
        return {"ok": False, "status": e.code, "error": str(e), "body": body}
    except Exception as e:
        return {"ok": False, "status": 0, "error": str(e)}


def fetch_all_paginated(base_url, endpoint, auth_header, max_pages=50):
    all_items = []
    page = 1
    per_page = 100
    while page <= max_pages:
        sep = "&" if "?" in endpoint else "?"
        url = urllib.parse.urljoin(base_url, f"{endpoint}{sep}per_page={per_page}&page={page}&status=any")
        res = make_request(url, auth_header)
        if not res["ok"]:
            # If status 400 (out of bounds) or 401/403, stop
            break
        items = res["data"]
        if not isinstance(items, list) or len(items) == 0:
            break
        all_items.extend(items)
        total_pages = int(res["headers"].get("X-WP-TotalPages", res["headers"].get("x-wp-totalpages", 1)))
        if page >= total_pages:
            break
        page += 1
        time.sleep(0.1)
    return all_items


def main():
    parser = argparse.ArgumentParser(description="Backup WordPress Content via REST API")
    parser.add_argument("--url", required=True, help="Target WordPress Site URL")
    parser.add_argument("--user", default=None, help="WordPress Username")
    parser.add_argument("--app-pass", default=None, help="Application Password")
    parser.add_argument("--out-dir", default="./backups", help="Directory to save backups")
    args = parser.parse_args()

    target = args.url.rstrip("/")
    auth_header = None
    if args.user and args.app_pass:
        clean_pass = args.app_pass.replace(" ", "")
        token = base64.b64encode(f"{args.user}:{clean_pass}".encode("utf-8")).decode("utf-8")
        auth_header = f"Basic {token}"

    ts = datetime.utcnow().strftime("%Y%m%d_%H%M%S")
    save_path = os.path.join(args.out_dir, f"backup_{ts}")
    os.makedirs(save_path, exist_ok=True)

    print(f"[*] Starting pre-fix backup for: {target}")
    print(f"[*] Destination: {save_path}")

    # Endpoints to snapshot
    endpoints = {
        "pages": "/wp-json/wp/v2/pages",
        "posts": "/wp-json/wp/v2/posts",
        "comments": "/wp-json/wp/v2/comments",
        "users": "/wp-json/wp/v2/users",
        "categories": "/wp-json/wp/v2/categories",
        "tags": "/wp-json/wp/v2/tags",
        "blocks": "/wp-json/wp/v2/blocks",
        "settings": "/wp-json/wp/v2/settings",
    }

    manifest = {"target": target, "timestamp": ts, "snapshots": {}}

    for name, ep in endpoints.items():
        print(f"  -> Backing up {name} ({ep})...", file=sys.stderr)
        items = fetch_all_paginated(target, ep, auth_header)
        out_file = os.path.join(save_path, f"{name}.json")
        with open(out_file, "w", encoding="utf-8") as f:
            json.dump(items, f, indent=2, ensure_ascii=False)
        manifest["snapshots"][name] = {"count": len(items) if isinstance(items, list) else 1, "file": out_file}

    manifest_file = os.path.join(save_path, "manifest.json")
    with open(manifest_file, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print(f"[✓] REST Snapshot complete. Saved {len(manifest['snapshots'])} modules to {save_path}")
    print("\n[!] IMPORTANT: Complete Database Dump & Hosting Backup Guide:")
    print("    1. DirectAdmin: Navigate to 'Create/Restore Backups' -> Select 'Database' -> Click 'Create Backup'. Download the resulting .tar.gz or .sql.gz.")
    print("    2. cPanel: Navigate to 'Backup Wizard' or 'phpMyAdmin' -> Select Database -> Export -> Quick (SQL.GZ).")
    print("    3. SSH / WP-CLI: Run `wp db export pre_fix_backup.sql.gz --add-drop-table`.")


if __name__ == "__main__":
    main()
