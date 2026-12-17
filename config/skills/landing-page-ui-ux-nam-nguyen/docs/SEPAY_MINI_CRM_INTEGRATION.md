# Stack: Zero-Dependency Mini CRM (Node.js v24 + node:sqlite) + SePay VietQR

- **Backend Runtime:** Node.js v22.5+ / v24 built-in `node:sqlite` (`DatabaseSync`), zero external `npm` dependencies.
- **10-Layer Security Baseline:** Timing-safe auth comparison, HttpOnly SameSite signed session cookies, IP/phone/login rate limiting, honeypot spam trap, CSV formula injection protection, parameterized SQL queries, masked secret logs, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
- **SePay Dynamic VietQR Flow:**
  1. Landing page submits lead to `POST /api/webhook-landing`.
  2. Server records lead with unique transfer memo (`<PREFIX><PHONE>`).
  3. Frontend displays dynamic SePay QR (`https://qr.sepay.vn/img?acc=...&bank=ACB&des=...&template=compact`) with local fallback PNG.
  4. When bank transfer arrives, SePay sends authenticated webhook (`Authorization: Apikey <KEY>`) to `POST /api/webhook/sepay`, automatically marking lead as `paid` in SQLite & Admin Dashboard (`/admin`).
- **Secret Hygiene:** NEVER commit `.env` or `data/*.sqlite`. Copy `.env.example` to `.env` locally and set unique strong credentials.
