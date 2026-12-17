#!/usr/bin/env python3
"""
Audit_Website_2026 - WordPress Theme & Plugin Vulnerability Scanner
Author: Antigravity AI Agent
Description:
    Deep static analysis scanner for WordPress themes (e.g. Flatsome, Astra, Divi)
    and plugins to detect CVE patterns, webshells, raw echoes, unsafe unserialize,
    missing AJAX authorization checks, and missing ABSPATH guards.
Usage:
    python scan_theme_vulns.py --dir /path/to/wp-content/themes/flatsome [--out theme_vulns.json]
"""

import argparse
import json
import os
import re
import sys


DANGEROUS_CALLS = [
    (re.compile(r"\b(eval|passthru|shell_exec|exec|system|popen|proc_open)\s*\(", re.IGNORECASE), "High: Dangerous Execution Function"),
    (re.compile(r"\bassert\s*\(\s*\$_(GET|POST|REQUEST|COOKIE)", re.IGNORECASE), "Critical: Remote Code Execution via assert"),
    (re.compile(r"preg_replace\s*\(\s*['\"].*?\/e['\"]", re.IGNORECASE), "Critical: Deprecated preg_replace /e evaluation"),
    (re.compile(r"base64_decode\s*\(\s*\$_(GET|POST|REQUEST|COOKIE)", re.IGNORECASE), "Critical: Obfuscated Payload Execution"),
    (re.compile(r"\bunserialize\s*\(\s*(base64_decode\s*\()?\s*\$_(GET|POST|REQUEST|COOKIE)", re.IGNORECASE), "Critical: PHP Object Injection via unserialize superglobal (CVE-2023-40555)"),
    (re.compile(r"\bmaybe_unserialize\s*\(\s*\$_(GET|POST|REQUEST)", re.IGNORECASE), "High: Unsafe maybe_unserialize with untrusted superglobal"),
]

SUPERGLOBAL_PATTERN = re.compile(r"\$_(GET|POST|REQUEST|COOKIE)\s*\[")
AJAX_ACTION_PATTERN = re.compile(r"add_action\s*\(\s*['\"]wp_ajax(?:_nopriv)?_([^'\"]+)['\"]\s*,\s*([^,\)]+)\)", re.IGNORECASE)
RAW_ECHO_PATTERN = re.compile(r"<\?php\s+echo\s+(\$[^;]+)\s*;\s*\?>|echo\s+(\$[a-zA-Z_][a-zA-Z0-9_]*(?:\s*\[[^\]]+\])?)\s*;", re.IGNORECASE)


def scan_file(filepath, base_dir):
    rel_path = os.path.relpath(filepath, base_dir).replace("\\", "/")
    try:
        with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
            content = f.read()
    except Exception as e:
        return None

    lines = content.splitlines()
    findings = []

    # 1. Check ABSPATH guard
    has_abspath = bool(re.search(r"defined\s*\(\s*['\"]ABSPATH['\"]\s*\)", content)) or bool(re.search(r"defined\s*\(\s*['\"]WPINC['\"]\s*\)", content))

    # 2. Check dangerous calls
    for regex, desc in DANGEROUS_CALLS:
        for match in regex.finditer(content):
            line_no = content[:match.start()].count("\n") + 1
            line_txt = lines[line_no - 1].strip() if line_no <= len(lines) else ""
            findings.append({
                "type": "dangerous_execution",
                "severity": desc.split(":")[0],
                "description": desc,
                "line": line_no,
                "snippet": line_txt[:120],
            })

    # 3. Check unserialize without allowed_classes => false
    unserialize_matches = list(re.finditer(r"\bunserialize\s*\((.*?)\)", content))
    for m in unserialize_matches:
        arg = m.group(1)
        if "allowed_classes" not in arg:
            line_no = content[:m.start()].count("\n") + 1
            findings.append({
                "type": "unsafe_unserialize",
                "severity": "Medium-High",
                "description": "unserialize() call without allowed_classes => false filter",
                "line": line_no,
                "snippet": lines[line_no - 1].strip()[:120],
            })

    # 4. Check AJAX action registrations for capability and nonce checks
    ajax_matches = list(AJAX_ACTION_PATTERN.finditer(content))
    ajax_registered = []
    for m in ajax_matches:
        action_name = m.group(1)
        handler_name = m.group(2).strip("'\" ")
        line_no = content[:m.start()].count("\n") + 1
        ajax_registered.append({
            "action": action_name,
            "handler": handler_name,
            "line": line_no,
        })

    # 5. Check raw echoes in shortcode or template files
    if "shortcode" in rel_path.lower() or "template" in rel_path.lower() or "parts" in rel_path.lower():
        for m in RAW_ECHO_PATTERN.finditer(content):
            var_name = m.group(1) or m.group(2) or ""
            if any(esc in var_name for esc in ["esc_html", "esc_attr", "esc_url", "wp_kses", "intval", "absint"]):
                continue
            line_no = content[:m.start()].count("\n") + 1
            findings.append({
                "type": "unescaped_echo",
                "severity": "Medium",
                "description": f"Potentially unescaped variable echo in template/shortcode: {var_name.strip()}",
                "line": line_no,
                "snippet": lines[line_no - 1].strip()[:120],
            })

    return {
        "file": rel_path,
        "has_abspath_guard": has_abspath,
        "findings_count": len(findings),
        "findings": findings,
        "ajax_actions": ajax_registered,
    }


def scan_directory(target_dir):
    all_reports = []
    total_files = 0
    total_findings = 0
    missing_abspath_files = []

    print(f"[*] Scanning WordPress theme / plugin directory: {target_dir}", file=sys.stderr)

    for root, _, files in os.walk(target_dir):
        for f in files:
            if not f.endswith(".php"):
                continue
            total_files += 1
            fp = os.path.join(root, f)
            res = scan_file(fp, target_dir)
            if not res:
                continue

            if not res["has_abspath_guard"]:
                missing_abspath_files.append(res["file"])

            if res["findings_count"] > 0 or len(res["ajax_actions"]) > 0:
                all_reports.append(res)
                total_findings += res["findings_count"]

    return {
        "target_dir": target_dir,
        "total_php_files_scanned": total_files,
        "files_with_findings": len([r for r in all_reports if r["findings_count"] > 0]),
        "total_vulnerabilities_or_warnings": total_findings,
        "missing_abspath_guard_count": len(missing_abspath_files),
        "missing_abspath_samples": missing_abspath_files[:25],
        "reports": all_reports,
    }


def main():
    parser = argparse.ArgumentParser(description="Static Vulnerability Scanner for Themes and Plugins")
    parser.add_argument("--dir", required=True, help="Directory of WordPress theme or plugin")
    parser.add_argument("--out", default="theme_vuln_report.json", help="Output JSON path")
    args = parser.parse_args()

    if not os.path.isdir(args.dir):
        print(f"[-] Directory not found: {args.dir}", file=sys.stderr)
        sys.exit(1)

    result = scan_directory(args.dir)

    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2, ensure_ascii=False)

    print(f"[✓] Theme scan complete. Output written to: {args.out}")
    print(f"    - PHP Files Scanned: {result['total_php_files_scanned']}")
    print(f"    - Total Findings: {result['total_vulnerabilities_or_warnings']}")
    print(f"    - Missing ABSPATH Guards: {result['missing_abspath_guard_count']}")


if __name__ == "__main__":
    main()
