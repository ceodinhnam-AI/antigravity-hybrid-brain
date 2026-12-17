---
name: Landing-Page-khoa-hoc
description: "Chuyên thiết kế Landing Page khóa học từ 1 Link tài liệu: Hero Vanta.js Fog, lộ trình học phần, 3 CTA, Flaticon, GSAP, VI/EN/ZH, SEO+WebP & Mini CRM."
group: "Web, UI/UX & Marketing"
---

# Landing-Page-khoa-hoc — Skill Chuyên Thiết Kế Landing Page Khóa Học (1-Link Trigger)

Skill chuyên biệt được nhân bản và tối ưu riêng cho **khóa học / đào tạo doanh nghiệp / workshop / chương trình huấn luyện** từ lõi `Landing-Page-UI-UX-Agent-Nam-Nguyen` (v2.0).

## Cách Kích Hoạt Siêu Gọn (Chỉ Cần 1 Link Khóa Học)

Khi người dùng đưa vào **1 Link khóa học** (Google Docs, Notion, PDF, Word, hoặc URL giới thiệu khóa học) — kèm tùy chọn Link Brand Guideline & thông tin tài khoản thanh toán nếu muốn thay đổi mặc định:

→ Agent **tự động thực thi trọn bộ quy trình 10 chặng chuyên khóa học**:

1. **Bóc tách 100% Đề cương Khóa học thật (Zero Hallucination):**
   - Trích chính xác: Tên khóa học, Thời lượng (số buổi / số giờ), Đối tượng học viên (6 vai trò + 6 điểm nghẽn), 8 Kết quả đạt được, Quy trình đào tạo, Lộ trình chi tiết theo từng Buổi & Học phần, Danh sách Sản phẩm đầu ra, Hồ sơ Giảng viên, Đối tác/Hình ảnh thật và 6 Câu hỏi thường gặp (FAQ).
   - Cấm bịa học phí, khuyến mãi, cam kết doanh số hay tên khách hàng không có trong tài liệu gốc.
2. **Áp Chuẩn Nhận Diện Thương Hiệu & Typography Tự Nhiên:**
   - Mặc định dùng Brand Guideline chính thức **Nguyễn Đình Nam - AI Marketing** (`docs/BRAND_ASSETS_NAM_NGUYEN.md`: 6 Logo PNG trong suốt tự đổi Sáng/Tối, bảng màu Navy `#030B18 -> #071D35 -> #103E60` + `#1464E8` + `#43D7EC`); nếu người dùng cung cấp Link Brand Guideline khác thì tự động thay thế 100%.
   - Phông **Be Vietnam Pro** nạp đủ `400;500;600;700;800`, giữ **chữ nội dung (body text) nét thường `400`** tự nhiên dễ đọc, chỉ tiêu đề dùng `700/800`.
3. **Hero Banner Khóa Học 3 Slide Nền Tối + WebGL `Vanta.js Fog`:**
   - Slide 01: Định vị khóa học + 4 chỉ số vàng (Buổi/Giờ, Học phần, Sản phẩm, Hình thức) + ảnh lớp học thực tế.
   - Slide 02: Hệ sinh thái sản phẩm học viên mang về sau lớp học + ảnh 3D minh họa từng buổi.
   - Slide 03: Uy tín Giảng viên & Doanh nghiệp/Học viên tiêu biểu.
   - Nền tối Gradient kèm `three.min.js` r134 + `vanta.fog.min.js` đổi màu mượt theo từng slide, tối ưu Mobile `375px`.
4. **Cấu Trúc 8 Section Chuẩn Chuyển Đổi Khóa Học + 3 Banner CTA Đan Xen:**
   - `01` Chẩn đoán điểm nghẽn & Đối tượng học viên → `02` Kết quả & Quy trình học → **Banner CTA #1 (Ưu đãi đăng ký sớm)** → `03` Lộ trình học phần có bộ lọc từng buổi (GSAP `Flip`) & ảnh 3D minh họa → `04` Bộ sản phẩm đầu ra tại lớp → **Banner CTA #2 (Sở hữu trọn bộ sản phẩm)** → `05` Hồ sơ Giảng viên → `06` Thư viện ảnh lớp học thực tế + Depth Deck 3D → **Banner CTA #3 (Chọn nhanh In-house/Online/Cá nhân trượt mượt xuống Form)** → `07` FAQ khóa học → `08` Form đăng ký + SePay VietQR động.
5. **Bộ 24 Icon Đa Sắc Flaticon Cục Bộ (`assets/images/icons/`):** Gắn 1-1 cho từng nhóm Vai trò, Kết quả, Bước học, Sản phẩm đầu ra và Lợi ích đăng ký (cấm dùng emoji thay icon; có ghi nguồn `Icons by Flaticon` ở footer).
6. **GSAP v3.15.1 + 14 Hiệu Ứng Motion.dev 60fps + 3 Ngôn Ngữ (`VI` | `EN` | `中文`):**
   - Nạp local 5 file GSAP + `gsap-fx.js` (8 nhóm hiệu ứng) + từ điển 3 ngôn ngữ `i18n.js` (`MISSING=0`, hỗ trợ `?lang=en|zh`).
7. **Tối Ưu SEO Khóa Học & AI Search (GEO):**
   - Thiết kế **Ảnh đại diện khóa học `1200x630` (Feature Image)** chuẩn Facebook/Zalo/LinkedIn.
   - `<title>` (`50-60` ký tự), `<meta name="description">` (`140-160` ký tự), `canonical`, `hreflang` 3 ngôn ngữ, Open Graph & Twitter Card cho trang chủ + 3 trang chính sách.
   - Cây Heading chuẩn tuyệt đối: đúng **1 `<h1>`**, **8 `<h2>` mục chính** (`0` nhảy cấp; Slide phụ & Banner CTA dùng `<p>`).
   - **Schema JSON-LD `@graph` chuyên khóa học:** `Course` (đủ `CourseInstance` In-house/Online/Hybrid, `timeRequired`, `teaches`), `EducationalOrganization`, `Person` (Giảng viên), `FAQPage`, `ImageGallery`, `WebPage`, `BreadcrumbList` + 4 file `robots.txt`, `sitemap.xml`, `site.webmanifest`, `llms.txt`.
8. **Tối Ưu SEO Hình Ảnh Toàn Trang (`WebP` + `<picture>`):**
   - Chuyển ảnh nội dung sang **WebP** (`-40%+` dung lượng) kèm fallback `.jpg`, gắn `<link rel="preload" fetchpriority="high">` cho ảnh Hero chính (LCP), đúng `width/height` (`CLS=0`), đầy đủ `alt` + `title` và khai báo toàn bộ ảnh khóa học trong `sitemap.xml` + `ImageGallery`.
9. **Thanh Toán VietQR (SePay) + Mini CRM & Đóng Gói Deploy Vercel:**
   - Mặc định `ACB 51982139 - NGUYEN DINH NAM` (tùy biến theo thông tin thanh toán người dùng đưa vào), đóng gói sẵn `vercel-fullstack-starter/` để xuất đủ **Link Landing Page (`/`)** và **Link Mini CRM (`/admin`)**.
10. **Verify-Loop QA Gate Bắt Buộc:** Kiểm tra `node --check`, Playwright Desktop Sáng/Tối + Mobile `375px` (`0px` tràn ngang cả 3 ngôn ngữ), xác nhận tải `.webp` & `Be Vietnam Pro 400`, mở soi trực tiếp ảnh chụp bằng `read_file` và in Scorecard iFixAi Grade A.

## Tài Liệu Tham Chiếu Kèm Theo
- Quy trình 10 chặng chi tiết: `docs/WORKFLOW_COURSE_LANDING_PAGE.md`
- Brand Guideline mặc định: `docs/BRAND_ASSETS_NAM_NGUYEN.md`
- Lõi tra cứu thiết kế 194 ngành: `scripts/search.py`
## Quy Tắc Tối Ưu Nội Dung Gọn & Pop-up Xem Chi Tiết (Progressive Disclosure — Bắt Buộc)
- **Không đổ tường chữ ra mặt trang:** Mỗi thẻ (Học phần, Vai trò, Điểm nghẽn, Gói dịch vụ, Quy trình, Case Study, Hồ sơ giảng viên) chỉ hiện **Icon/Badge + Tiêu đề ngắn + tối đa 1 dòng tóm tắt + nút `Xem chi tiết →`**.
- **Hiển thị thông tin sâu bằng Pop-up Modal (`#detail-popup-modal`):** Giữ nội dung đầy đủ trong `.popup-detail-source[hidden]` để bảo toàn **100% SEO & 3 ngôn ngữ (`VI`/`EN`/`中文`)**, hỗ trợ Light/Dark tương phản cao, điều hướng `← Trước / Tiếp →`, phím `ESC`, bottom-sheet Mobile `375px` (`0px` tràn ngang) và nút CTA cuộn thẳng xuống Form `#form`.
- Chi tiết kỹ thuật & Verify-Loop 4 ảnh Pop-up: `docs/CONCISE_COPY_AND_POPUP_UX.md` (`references/concise-copy-popup-ux.md`).
