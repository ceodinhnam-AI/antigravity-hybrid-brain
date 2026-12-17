"""Playwright Visual QA Auditor for Desktop (1440x900) & Mobile (390x844)."""
import sys
from playwright.sync_api import sync_playwright


def audit_url(url: str, out_prefix: str = "qa_shot") -> int:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for label, vp in [("desktop", {"width": 1440, "height": 900}), ("mobile", {"width": 390, "height": 844})]:
            page = browser.new_page(viewport=vp)
            resp = page.goto(url, wait_until="load", timeout=60000)
            page.wait_for_timeout(1500)
            broken = page.evaluate("""() => Array.from(document.querySelectorAll('img')).filter(i => i.complete && i.naturalWidth === 0).map(i => i.src)""")
            overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            page.screenshot(path=f"{out_prefix}_{label}.png")
            print(f"{label.upper()} status={resp.status} broken={broken} overflow={overflow}")
            if resp.status != 200 or broken or overflow:
                browser.close()
                return 1
        browser.close()
    return 0


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "https://hongha.npm.vn/"
    raise SystemExit(audit_url(target))
