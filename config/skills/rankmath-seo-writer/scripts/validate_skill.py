#!/usr/bin/env python3
"""Validate SKILL.md format, UTF-8 without BOM, description length, and reference links."""

import os
import re
import sys

MAX_DESC_LEN = 145


def main() -> int:
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    skill_md = os.path.join(root, "SKILL.md")
    if not os.path.isfile(skill_md):
        print(f"ERROR: Missing {skill_md}")
        return 1

    raw = open(skill_md, "rb").read()
    if raw.startswith(b"\xef\xbb\xbf"):
        print("ERROR: SKILL.md must be UTF-8 without BOM")
        return 1

    text = raw.decode("utf-8")
    match = re.match(r"^---\r?\n(.*?)\r?\n---", text, re.S)
    if not match:
        print("ERROR: Missing YAML frontmatter in SKILL.md")
        return 1

    frontmatter = match.group(1)
    desc_match = re.search(r'^description:\s*"(.*)"\s*$', frontmatter, re.M)
    if not desc_match:
        print('ERROR: description must be quoted: description: "..."')
        return 1

    desc = desc_match.group(1)
    if len(desc) > MAX_DESC_LEN:
        print(f"ERROR: description length {len(desc)} > {MAX_DESC_LEN}")
        return 1

    refs = re.findall(r"\(\./(references/[^)]+)\)", text)
    if not refs:
        print("WARNING: No ./references/ links found in SKILL.md")
    for rel in refs:
        target = os.path.join(root, rel)
        if not os.path.isfile(target):
            print(f"ERROR: Missing referenced file: {target}")
            return 1

    print(f"OK: SKILL.md valid (description={len(desc)}/{MAX_DESC_LEN} chars, refs={len(refs)})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
