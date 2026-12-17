# Stack: Instant 3-Language i18n Engine (VI Default | EN | ZH Simplified)

- **Default Language:** Vietnamese (`vi`) rendered natively in HTML for 0ms flicker and full Vietnamese SEO indexing.
- **Instant Runtime Switching:** `assets/js/i18n.js` maps 100% of visible DOM text nodes, form placeholders, `data-org`/`data-title`/`data-desc` Depth Deck cards, Lightbox captions, Syllabus filter labels, and validation/payment alerts into English (`en`) and Simplified Chinese (`zh`).
- **Shareable URL Overrides:** Supports `?lang=vi`, `?lang=en`, `?lang=zh` + `localStorage` persistence.
- **Responsive Switcher UI:** Desktop segmented pill (`VI | EN | 中文`) in `.header-actions` + Mobile 1-tap globe dropdown (`375px` zero overflow) + 3-button bar in Mobile Drawer.
- **GSAP & Tab Sync:** Dispatches `npm:langchange` event so `ScrollTrigger.refresh()`, `#tab-indicator`, and Eyebrow scramble text immediately re-sync after every language switch.
