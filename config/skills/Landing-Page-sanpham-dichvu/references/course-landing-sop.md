# Quy Trình Chuẩn Thiết Kế Landing Page Khóa Học Doanh Nghiệp — Nam Nguyễn Pro Max (`New Plus Media`)

> Tài liệu tham chiếu chuẩn hóa 100% quy trình, hệ thống thiết kế, bộ thư viện chuyển động (`GSAP v3.15.1` + `Motion.dev 60fps`), đa ngôn ngữ (`VI / EN / 中文`), thanh toán `SePay VietQR` và `Mini CRM` mỗi khi người dùng gửi một đường link tài liệu khóa học mới (Google Doc, PDF, Word, Notion, Website).

---

## 1. Quy Trình 6 Bước Tự Động Khi Nhận Link Khóa Học Mới (`Course Link -> Live Website`)

1. **Bước 1 — Đọc & Trích Xuất Dữ Liệu Thật (`Zero Hallucination`):**
   - Đọc nội dung khóa học từ link người dùng gửi (Google Docs, PDF, Word hoặc văn bản).
   - Trích xuất chính xác: Tên khóa học, Thời lượng (buổi/giờ), Đối tượng tham gia & điểm nghẽn, Kết quả đạt được, Lộ trình chi tiết từng buổi/học phần, Danh sách sản phẩm đầu ra, Câu hỏi thường gặp (FAQ).
   - **Cấm tuyệt đối bịa đặt:** Không tự bịa học phí khuyến mãi, cam kết doanh số ảo hay đối tác không có trong hồ sơ thật.
2. **Bước 2 — Nạp Bộ Nhận Diện, Hình Ảnh & Thông Tin Thanh Toán Chuẩn (`Brand & Payment Lock`):**
   - Thư mục tài sản sẵn có trong skill: `skills/07_nam-nguyen-course-landing-pro-max/assets/images/` (22 ảnh đã tối ưu chuẩn Web: logo New Plus Media, chân dung Giảng viên Nguyễn Đình Nam, 15 ảnh lớp học thực tế tại BIDV / PVcomBank / FPT / VNPT / VJCC-JICA / doanh nghiệp, 4 ảnh 3D A.I và ảnh VietQR ACB dự phòng).
   - Thông tin giảng viên & tổ chức mặc định (chỉ thay đổi khi người dùng yêu cầu mới):
     - **Đơn vị:** Công ty TNHH New Plus Media | **Địa chỉ:** 618 đường 3/2, Phường 14, Quận 10, TP.HCM
     - **Giảng viên:** Nguyễn Đình Nam (Founder & CEO New Plus Media - Giám đốc Marketing IBSS Việt Nam, 20+ năm kinh nghiệm, >5.000 lãnh đạo doanh nghiệp)
     - **Liên hệ:** Hotline `0913 898 286` | Email `dinhnamnet@gmail.com` | Website `https://www.npm.vn` | Profile `https://npm.vn/namnguyen`
     - **Thanh toán VietQR SePay:** Ngân hàng `ACB` (Chi nhánh Bến Thành), STK `51982139`, Chủ TK `NGUYEN DINH NAM`, mã đối soát tiền tố theo khóa học (mặc định `KDAI` + Số điện thoại không dấu cách), QR động `https://qr.sepay.vn/img?acc=51982139&bank=ACB&des=<PREFIX><PHONE>&template=compact` kèm `onerror` dự phòng về ảnh nội bộ `assets/images/vietqr-acb-nguyen-dinh-nam.png`.
   - Nếu khóa học mới có chủ đề mới: sinh thêm 3-4 ảnh minh họa 3D A.I tỷ lệ `16:9` đồng tông Xanh - Tím - Ngọc (không chứa chữ lỗi) qua `image-generator` và tối ưu `<= 1200px` JPEG progressive.
3. **Bước 3 — Khóa Hệ Thống Màu Sắc & Tương Phản Hai Chế Độ (`Light & High-Contrast Dark`):**
   - **Chế độ Sáng (Light Mode):** Xen kẽ nhịp nhàng dải Gradient Xanh dương - Tím tươi sáng với các dải nền Sáng trong trẻo (Trắng / Xanh băng / Tím nhạt). Mỗi lần chuyển sang nhóm nội dung mới là đổi sắc nền tương phản rõ rệt giữa nền và thẻ nội dung (`WCAG >= 4.5:1`).
   - **Chế độ Tối (Dark Mode):** Đan xen **Tối sâu (Deep Midnight Sapphire/Violet) <-> Sáng rực / Xanh-Tím sống động** giữa các phân khu để không bị mỏi mắt; thẻ Biểu mẫu đăng ký & VietQR luôn giữ nền trắng sạch chữ đậm để dễ quét mã.
   - **Typography & Vệ sinh giao diện:** Font `Plus Jakarta Sans` + `Inter` (hỗ trợ đầy đủ dấu tiếng Việt + `PingFang SC / Microsoft YaHei` cho tiếng Trung), bật `padding-top: 0.2em; margin-top: -0.2em;` chống cắt dấu chữ hoa gradient (`BẰNG A.I`), `0` emoji (chỉ dùng SVG nội tuyến `stroke-width="1.75"`), `tabular-nums` cho mọi con số, `0` lỗi tràn ngang ở `375px`.
4. **Bước 4 — Dựng Cấu Trúc Trang Chuẩn Chuyển Đổi Cao (Hero 3 Slide + 8 Phân Khu + 3 Trang Chính Sách):**
   - **Header cố định:** Logo, 6 liên kết neo, bộ chuyển **3 ngôn ngữ (`VI | EN | 中文`)** cho Desktop & nút 1 chạm trên Mobile, nút đổi Sáng/Tối, nút CTA chính.
   - **Hero Slide Banner 3 Slide tương tác (`#hero`):**
     - Slide 1: Tầm nhìn & thông số cốt lõi khóa học + ảnh lớp học + thẻ Giảng viên viền sáng Conic Glow.
     - Slide 2: Hệ thống sản phẩm đầu ra hữu hình + cụm hình minh họa 3D A.I.
     - Slide 3: Uy tín triển khai & đối tác tiêu biểu + ảnh sân khấu & lớp học doanh nghiệp.
     - Thanh chọn 3 banner con ở đáy kèm thanh tiến trình tự chuyển `6.5s`, nút Trước/Sau/Tạm dừng, phím mũi tên, **vuốt cảm ứng trái/phải trên di động**, `CLS = 0` trên máy tính.
   - **8 Phân khu nội dung:** Thanh đối tác có nút Dừng/Chạy (`#doi-tac`) -> Chẩn đoán điểm nghẽn & Đối tượng (`#doi-tuong`) -> Kết quả, Quy trình 4 bước & **Bộ thẻ ảnh 3D xếp lớp tương tác** (`#ket-qua`) -> Lộ trình các buổi/học phần có tab lọc + ảnh 3D từng buổi (`#chuong-trinh`) -> Danh mục sản phẩm đầu ra (`#san-pham`) -> Hồ sơ Giảng viên (`#giang-vien`) -> Thư viện 9 ảnh thực tế + Lightbox phím tắt (`#hinh-anh`) -> FAQ Accordion (`#faq`) -> Biểu mẫu đăng ký + VietQR SePay (`#form`) -> Chân trang + 3 trang chính sách độc lập (`chinh-sach-bao-mat.html`, `dieu-khoan-su-dung.html`, `chinh-sach-thanh-toan.html`).
5. **Bước 5 — Nạp Bộ Thư Viện Chuyển Động `GSAP v3.15.1` + `Motion.dev 60fps` & Đa Ngôn Ngữ `VI / EN / 中文`:**
   - Sao chép trọn bộ thư viện local từ `skills/07_nam-nguyen-course-landing-pro-max/assets/js/vendor/`:
     - `gsap.min.js`, `ScrollTrigger.min.js`, `Flip.min.js`, `ScrollToPlugin.min.js`, `DrawSVGPlugin.min.js` (chính thức v3.15.1, chạy 100% offline không phụ thuộc CDN).
   - Nạp `assets/js/gsap-fx.js` (6 hiệu ứng GSAP: `quickTo` Cursor Aura, `Timeline` Hero Choreography, `ScrollTrigger` Scrub Parallax, `DrawSVGPlugin` tự vẽ nét SVG, `Flip` lọc Lộ trình mượt, `ScrollToPlugin` cuộn lụa + Elastic Pop) kết hợp 14 hiệu ứng `Motion.dev` thuần CSS/JS (3D Depth Deck, Conic Glow, Curtain Wipe, Material Ripple, Magnetic CTA, Tilt 3D, Eyebrow Scramble...).
   - Tạo `assets/js/i18n.js` phủ 100% chuỗi tiếng Việt (mặc định) sang Tiếng Anh (`EN`) và Tiếng Trung giản thể (`中文`), hỗ trợ `localStorage` và link chia sẻ `?lang=en` / `?lang=zh`.
   - Tích hợp sẵn kết nối `Mini CRM` (`POST /api/webhook-landing`) và đối soát thanh toán `SePay` (`check_pay`), hoạt động an toàn cả chế độ xem trước (`file://`) lẫn chế độ live (`http://localhost:3838` / HTTPS).
6. **Bước 6 — Cổng Kiểm Định QA Tự Động & Mắt Thật (`Mandatory Verify-Loop`):**
   - Kiểm tra `UTF-8` 0 BOM, `0` emoji, `node --check` toàn bộ file JS và thẻ `<script>`.
   - Chạy Playwright kiểm chứng: `0` lỗi console/JS, `100%` ảnh tải sống (`naturalWidth > 0`), `GSAP v3.15.1` + 4 plugin nạp đủ, chuyển đổi mượt `VI <-> EN <-> 中文`, không tràn ngang ở Desktop `1440px` (Sáng & Tối) và Mobile `375px`.
   - Chụp ảnh màn hình và **mở đọc trực tiếp từng ảnh bằng `read_file`** trước khi bàn giao kèm **Scorecard iFixAi**.

---

## 2. Bản Đồ Tài Nguyên Đóng Gói Sẵn Trong Skill (`skills/07_nam-nguyen-course-landing-pro-max/`)

| Thành phần | Đường dẫn | Công dụng |
| :--- | :--- | :--- |
| **Sub-Skill Hướng Dẫn** | `skills/07_nam-nguyen-course-landing-pro-max/SKILL.md` | Prompt & checklist thực thi nhanh cho mọi dự án khóa học |
| **Thư viện GSAP v3.15.1** | `skills/07_nam-nguyen-course-landing-pro-max/assets/js/vendor/*.min.js` | 5 tệp chính thức: `gsap`, `ScrollTrigger`, `Flip`, `ScrollToPlugin`, `DrawSVGPlugin` |
| **Động cơ GSAP FX** | `skills/07_nam-nguyen-course-landing-pro-max/assets/js/gsap-fx.js` | 6 hiệu ứng GSAP 60fps tương thích `prefers-reduced-motion` & 3 ngôn ngữ |
| **Động cơ Đa Ngôn Ngữ** | `skills/07_nam-nguyen-course-landing-pro-max/assets/js/i18n-template.js` | Bộ máy chuyển đổi `VI / EN / 中文` 0 flicker, hỗ trợ `?lang=` |
| **Kho 22 Ảnh Chuẩn** | `skills/07_nam-nguyen-course-landing-pro-max/assets/images/` | Logo, chân dung giảng viên, VietQR ACB, 15 ảnh doanh nghiệp, 4 ảnh 3D A.I |
| **Mẫu Landing Page Chuẩn** | `skills/07_nam-nguyen-course-landing-pro-max/templates/course-landing-reference/` | Bản mẫu hoàn chỉnh `index.html` + 3 trang chính sách |
| **Mẫu Mini CRM + SePay** | `skills/07_nam-nguyen-course-landing-pro-max/templates/mini-crm-starter/` | Bộ mã nguồn sạch `Node.js` + `node:sqlite` + SePay webhook (kèm `.env.example`) |
