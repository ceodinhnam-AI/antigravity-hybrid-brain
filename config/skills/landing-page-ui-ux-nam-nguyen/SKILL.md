---
name: landing-page-ui-ux-nam-nguyen
description: "Thiết kế Landing Page & Mini CRM chuẩn Nam Nguyễn v2.0: Brand Guideline, Vanta.js Fog, 3 CTA, Flaticon, GSAP, VI/EN/ZH, SEO+WebP & Vercel."
group: "Web, UI/UX & Marketing"
---

# Landing Page UI-UX Agent — Nam Nguyễn (v2.0)

Bộ Skill & Agent toàn diện kết hợp lõi **UI/UX Pro Max** (`nextlevelbuilder/ui-ux-pro-max-skill`) cùng quy trình 10 chặng thực chiến của **Nguyễn Đình Nam - AI Marketing**.

## 3 Đầu Vào Kích Hoạt (3-Input Master Trigger)
Khi người dùng cung cấp:
1. **Link sản phẩm / dịch vụ / khóa học** (Google Docs, Notion, PDF, Website)
2. **Link bộ nhận diện thương hiệu (Brand Guideline)** (mặc định: `docs/BRAND_ASSETS_NAM_NGUYEN.md`)
3. **Thông tin tài khoản thanh toán** (Ngân hàng, STK, Chủ TK, tiền tố nội dung CK / SePay)

→ Thực thi trọn bộ **10 chặng** tại `docs/WORKFLOW_COURSE_LANDING_PAGE.md`:
1. Trích xuất dữ liệu thật & áp chuẩn Brand Guideline (Logo Sáng/Tối trong suốt, màu Navy `#030B18 -> #071D35 -> #103E60` + `#1464E8` + `#43D7EC`, phông **Be Vietnam Pro `400;500;600;700;800`** với **body text Regular `400`** tự nhiên).
2. Hero Banner nền tối Gradient 3 slide tích hợp WebGL **`Vanta.js Fog`** (`three.min.js` r134 + `vanta.fog.min.js`), ít chữ, 12 ảnh trực quan.
3. Hệ màu Sáng/Tối tương phản cao + **3 Banner CTA chuyển đổi đan xen giữa các Section** (Spotlight theo chuột, 3D tilt parallax, nút Shimmer nam châm, chip chọn nhanh dẫn mượt xuống Form `#form`).
4. **24 Icon đa sắc Flaticon** lưu cục bộ tại `assets/images/icons/` gắn 1-1 cho từng mục nội dung + ghi nguồn `Icons by Flaticon`.
5. **GSAP v3.15.1** (5 file vendor local) + **14 hiệu ứng Motion.dev 60fps**.
6. **Đa ngôn ngữ 3 thứ tiếng (`VI` mặc định | `EN` | `中文`)** phủ `100%` chuỗi (`MISSING=0`, hỗ trợ `?lang=en|zh`).
7. **SEO tổng thể & AI Search (GEO):** Ảnh Feature Image `1200x630`, Title/Meta chuẩn ký tự, `canonical`, `hreflang`, đúng `1 H1 -> 8 H2 -> H3 -> H4` (`0` nhảy cấp), JSON-LD `@graph` (`EducationalOrganization`, `Person`, `Course`, `WebPage`, `BreadcrumbList`, `FAQPage`, `ImageGallery`), `robots.txt`, `sitemap.xml`, `site.webmanifest`, `llms.txt`.
8. **SEO Hình ảnh toàn trang:** Chuyển ảnh nội dung sang **WebP** (`-40%+` dung lượng), thẻ `<picture>` có `.jpg` dự phòng, LCP `preload` + `fetchpriority="high"`, `width/height` khớp 100% (`CLS=0`), `alt` + `title` chuẩn và khai báo đầy đủ `<image:image>` trong `sitemap.xml`.
9. **Mini CRM + SePay VietQR & Triển khai Vercel:** Bản Local (`projects/mini-crm-sepay-starter/`) và bản Vercel Serverless (`projects/vercel-fullstack-starter/`) xuất đủ **Link Landing Page** (`/`) và **Link Mini CRM** (`/admin`).
10. **Verify-Loop QA:** Kiểm tra `node --check`, Playwright Desktop Sáng/Tối + Mobile `375px` (`0px` tràn ngang), xác nhận tải `.webp` & `Be Vietnam Pro 400`, mở đọc ảnh kiểm chứng và xuất Scorecard iFixAi Grade A.
## Quy Tắc Tối Ưu Nội Dung Gọn & Pop-up Xem Chi Tiết (Progressive Disclosure — Bắt Buộc)
- **Không đổ tường chữ ra mặt trang:** Mỗi thẻ (Học phần, Vai trò, Điểm nghẽn, Gói dịch vụ, Quy trình, Case Study, Hồ sơ giảng viên) chỉ hiện **Icon/Badge + Tiêu đề ngắn + tối đa 1 dòng tóm tắt + nút `Xem chi tiết →`**.
- **Hiển thị thông tin sâu bằng Pop-up Modal (`#detail-popup-modal`):** Giữ nội dung đầy đủ trong `.popup-detail-source[hidden]` để bảo toàn **100% SEO & 3 ngôn ngữ (`VI`/`EN`/`中文`)**, hỗ trợ Light/Dark tương phản cao, điều hướng `← Trước / Tiếp →`, phím `ESC`, bottom-sheet Mobile `375px` (`0px` tràn ngang) và nút CTA cuộn thẳng xuống Form `#form`.
- Chi tiết kỹ thuật & Verify-Loop 4 ảnh Pop-up: `docs/CONCISE_COPY_AND_POPUP_UX.md` (`references/concise-copy-popup-ux.md`).
