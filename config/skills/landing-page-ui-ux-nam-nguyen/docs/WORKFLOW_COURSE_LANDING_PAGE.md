# Quy Trình 10 Chặng Thiết Kế Landing Page + Mini CRM + SEO + Deploy Vercel (Chuẩn Nam Nguyễn v2.0)

> Tài liệu chuẩn vận hành cho Skill `ui-ux-design-pro-max` (Module 07) và Repo Agent `Landing Page UI-UX Agent - Nam Nguyen`.

## Đầu Vào Chuẩn Từ Người Dùng (3 Thành Phần)

Khi người dùng gửi yêu cầu thiết kế Landing Page mới kèm 3 đầu vào:
1. **Link sản phẩm / dịch vụ / khóa học** (Google Docs, Notion, PDF, Website).
2. **Link bộ nhận diện thương hiệu (Brand Guideline)** (Notion / PDF / Web — nếu không gửi thì áp dụng mặc định `references/03-brand-guideline-nguyen-dinh-nam-ai-marketing.md`).
3. **Thông tin tài khoản thanh toán** (Tên ngân hàng, STK, Chủ tài khoản, tiền tố nội dung chuyển khoản / SePay).

---

## Dây Chuyền Thực Thi 10 Chặng Khép Kín

### Chặng 1 — Thu Thập Dữ Liệu Thật & Brand Guideline (Zero Hallucination)
- Đọc nguyên văn nội dung từ link sản phẩm/dịch vụ/khóa học; tuyệt đối không bịa giá, ưu đãi, số liệu hay tên đối tác.
- Trích xuất trọn bộ Brand Guideline: tải logo gốc nền trong suốt (`logo-horizontal-light.png`, `logo-horizontal-dark.png`, `logo-symbol-dark.png`, `logo-stacked-*.png`), lấy đúng mã màu HEX thương hiệu, phông chữ (**Be Vietnam Pro `400; 500; 600; 700; 800`**), câu định vị, địa chỉ, hotline, email, Website & Facebook chính thức.
- Khóa **Body Text Regular `400`** tự nhiên cho toàn bộ đoạn văn, phụ đề, mô tả thẻ và footer — chỉ dùng `700/800` cho tiêu đề tạo phân cấp rõ ràng.

### Chặng 2 — Thiết Kế Hero Banner Nền Tối + WebGL `Vanta.js Fog` (3 Slide)
- Nền tối Gradient theo bảng màu Brand Guideline (`#030B18 -> #071D35 -> #103E60` kết hợp điểm nhấn `#1464E8` / `#43D7EC` / `#7C3AED`).
- Tích hợp thư viện cục bộ `assets/js/vendor/three.min.js` (r134) + `assets/js/vendor/vanta.fog.min.js` đổi màu mượt theo 3 slide.
- Rút gọn chữ cô đọng, tăng mật độ ảnh trực quan (`12` ảnh thực tế/3D trên 3 slide), hỗ trợ tự chạy `6.5s`, phím mũi tên và vuốt tay trên Mobile `375px`.

### Chặng 3 — Hệ Thống Màu Tương Phản 2 Chế Độ & 3 Banner CTA Đan Xen
- Chế độ **Sáng**: Gradient Xanh dương - Tím xen kẽ dải nền sáng thoáng.
- Chế độ **Tối**: Xen kẽ nền Tối sâu và dải Sáng/Xanh-Tím nổi bật; thẻ Form & VietQR luôn nền trắng.
- Chèn **3 Banner CTA chuyển đổi cao** đan xen giữa các nhóm nội dung (sau Kết quả, sau Sản phẩm đầu ra, sau Thư viện hình ảnh), mỗi banner có ảnh thật/3D nổi bật, hiệu ứng Spotlight theo chuột, nghiêng 3D Parallax, nút Shimmer nam châm và chip chọn nhanh hình thức/gói dẫn mượt xuống Form `#form` (tự chọn giá trị & nhấp nháy khung Form).

### Chặng 4 — Bổ Sung Bộ Icon Đa Sắc Flaticon (`flaticon.com/free-icons/web`)
- Tuyển chọn bộ Icon đồng bộ phong cách phẳng/đa sắc từ Flaticon, tải lưu cục bộ vào `assets/images/icons/` (không hotlink ngoài).
- Gắn 1-1 đúng ngữ nghĩa vào các nhóm thẻ (Vai trò, Kết quả, Bước quy trình, Sản phẩm đầu ra, Lợi ích cạnh Form), kèm dòng ghi nguồn `Icons by Flaticon` ở chân trang.

### Chặng 5 — Hiệu Ứng GSAP v3.15.1 & Motion.dev 60fps
- Đóng gói cục bộ 5 tệp GSAP (`gsap.min.js`, `ScrollTrigger.min.js`, `Flip.min.js`, `ScrollToPlugin.min.js`, `DrawSVGPlugin.min.js`) và kịch bản `assets/js/gsap-fx.js`.
- Tích hợp 14 hiệu ứng Motion.dev (Depth Deck 3D, Conic Glow, Curtain Wipe, Material Ripple, Magnetic CTA, Tilt 3D, Lightbox 9 ảnh). Lưu ý tắt tạm `scroll-behavior: smooth` trong lúc GSAP `ScrollToPlugin` chạy để không bao giờ bị dừng giữa chừng.

### Chặng 6 — Đa Ngôn Ngữ 3 Thứ Tiếng (`VI` | `EN` | `中文`)
- Tách từ điển ra `assets/js/i18n.js`, kiểm định `MISSING=0` cho 100% chuỗi DOM, `title`, `placeholder`, Lightbox, Depth Deck, bộ lọc và thông báo Form/VietQR.
- Thanh chuyển `VI | EN | 中文` trên Desktop + nút `🌐` 1 chạm trên Mobile + hỗ trợ URL `?lang=en` và `?lang=zh`.

### Chặng 7 — Tối Ưu SEO Tổng Thể, Feature Image `1200x630`, Thẻ `H` & GEO
- Thiết kế ảnh đại diện chuẩn chia sẻ **`1200x630`** (`og-feature-*.jpg`) đúng Brand Guideline + chân dung + số liệu chính.
- Chuẩn hóa `<title>` (`50-60` ký tự), `<meta name="description">` (`140-160` ký tự), `robots`, `canonical`, `hreflang` (`vi`, `en`, `zh-Hans`, `x-default`), Open Graph (`og:*`), Twitter Card (`summary_large_image`) cho trang chủ & 3 trang chính sách.
- Rà soát cây thẻ tiêu đề: đúng **1 `<h1>`**, các **`<h2>` chủ đề chính** mạch lạc, **0 nhảy cấp heading** (Slide phụ & CTA banner dùng `<p>`).
- Gắn Schema JSON-LD `@graph` (`EducationalOrganization`, `Person`, `Course`, `WebPage`, `BreadcrumbList`, `FAQPage`, `ImageGallery`) + 4 file `robots.txt`, `sitemap.xml`, `site.webmanifest`, `llms.txt`.

### Chặng 8 — Tối Ưu SEO Hình Ảnh Toàn Trang (`WebP` + `<picture>` + LCP + CLS=0)
- Chuyển toàn bộ ảnh nội dung `.jpg` sang `.webp` (tiết kiệm ~40%+ dung lượng), bọc thẻ `<picture><source type="image/webp">` kèm `.jpg` fallback; đảm bảo CSS `picture { display: contents; }` và GSAP ScrollTrigger dùng `.closest()`.
- Gắn `<link rel="preload" as="image" type="image/webp" fetchpriority="high">` + `fetchpriority="high" decoding="sync"` cho ảnh Hero chính (LCP); ảnh dưới màn hình dùng `loading="lazy" decoding="async"`.
- Chuẩn hóa 100% `width`/`height` đúng tỷ lệ thật (`0` lệch tỷ lệ, `0` thiếu W/H), đầy đủ `alt` + `title`, khai báo toàn bộ ảnh vào `sitemap.xml` (`<image:image>`) và `ImageGallery` JSON-LD.

### Chặng 9 — Mini CRM + SePay VietQR & Đóng Gói Deploy Lên Vercel
- Bản chạy tại máy: `Node.js` + `node:sqlite` (`projects/mini-crm-sepay-starter/`).
- Bản triển khai cloud **Vercel Serverless** (`projects/vercel-fullstack-starter/`): `public/` (Landing Page + `admin.html`) + `api/index.js` + `lib/store.js` (thuần JS 0 thư viện ngoài, tương thích mọi Node runtime & sẵn sàng nối Upstash Redis / Vercel Storage) + `vercel.json`.
- Sau khi triển khai lên Vercel, xác nhận `HTTP 200` và bàn giao đủ:
  - **Link Landing Page:** `https://<ten-du-an>.vercel.app/`
  - **Link Mini CRM:** `https://<ten-du-an>.vercel.app/admin`

### Chặng 10 — Kiểm Thử Tự Động & Mắt Thật (Verify-Loop QA Gate)
- Chạy `node --check`, `verify_repo.py` (`0 secrets leaked`), kiểm tra Playwright Desktop `1440px` (Sáng & Tối) + Mobile `375px` (`VI/EN/ZH`, `scrollWidth <= 375`), xác nhận `currentSrc` đang tải `.webp` và `Be Vietnam Pro 400` đã nạp, mở soi trực tiếp ảnh chụp bằng `read_file` và in Scorecard iFixAi Grade A.
