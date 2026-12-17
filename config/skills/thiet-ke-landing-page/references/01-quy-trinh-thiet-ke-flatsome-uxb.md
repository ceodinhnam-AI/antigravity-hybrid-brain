# Quy Trình Thiết Kế Landing Page & Website Flatsome UX Builder

## Bước 1 — Tiếp nhận nội dung & Khóa nhận diện thương hiệu
1. Thu thập nội dung văn bản, hình ảnh thực tế, logo, bảng màu chủ đạo và font chữ (`Be Vietnam Pro`).
2. Chuẩn hóa Logo (tỷ lệ sắc nét, PNG nền sạch) và tạo Favicon `512×512` PNG cho `site_icon`.
3. Thiết lập biến màu trong `themes/flatsome-child/assets/css/hh-native.css` (`:root`).

## Bước 2 — Dựng bố cục bằng 100% Native Flatsome UX Builder
1. Sử dụng chuẩn shortcode Flatsome (`[section]`, `[row]`, `[col]`, `[ux_slider]`, `[ux_banner]`, `[text_box]`, `[ux_text]`, `[button]`, `[wpforms]`) để người dùng không biết code vẫn mở UX Builder sửa trực tiếp.
2. **Hero Banner sáng rõ:** Dùng `bg_overlay="rgba(0, 0, 0, 0.04)"` + `.hh-hero-clear` với khung kính mờ đặt ở góc trái (`width="46"`) và văn bản ngắn gọn 1 dòng mô tả + 2 nút CTA để không che khuôn mặt/chủ thể trên ảnh.
3. **Các khối chuyển đổi:** Thanh 5 giá trị nổi bật (`.hh-5pillars-bar`), Con số nhảy tự động (`.hh-stats-card-row`), Lộ trình 6 thẻ (`.hh-6cards`), Slider đánh giá/chương trình, Form đăng ký 2 cột kèm Địa chỉ & Bản đồ Google Maps, Thư viện Ảnh có bộ lọc + Lightbox, Thư viện Video YouTube đồng bộ tự động.

## Bước 3 — Cài đặt Add-ins, Plugins & Bảo vệ chống mất Icon
1. Kích hoạt `Classic Editor` và `WPForms` (cấu hình gửi về Email quản trị và chuyển hướng về `/cam-on/`).
2. Nhúng `themes/flatsome-child/functions.php` để:
   - Giữ thẻ `<svg>` an toàn khi chỉnh sửa trong UX Builder / Classic Editor (`wp_kses_allowed_html` & `tiny_mce_before_init`).
   - Tự động lấy video mới nhất từ kênh YouTube (`[hh_youtube_gallery]`, `[hh_youtube_spotlight]`).
   - Hiển thị Sidebar liên hệ nổi (Hotline / Messenger / Form).
   - Ẩn menu & thông báo quảng cáo Flatsome trong WP-Admin.

## Bước 4 — Tối ưu chuyên mục Tin tức & Hồ sơ pháp lý PDF
1. Sử dụng `category.php` và `single.php` trong `themes/flatsome-child/`.
2. Chuyên mục thông thường hiển thị dạng Tin tức (1 bài nổi bật + lưới 3 cột).
3. Chuyên mục `ho-so-phap-ly` tự động hiển thị dạng **Danh sách văn bản** (`.hh-legal-list`) kèm nút xem/tải PDF trực tiếp và nhúng trình đọc PDF trong trang chi tiết.

## Bước 5 — Kiểm toán & Nghiệm thu trực quan (Playwright Verify-Loop)
1. Chạy `scripts/qa_visual_audit.py` kiểm tra `HTTP 200`, `broken_imgs = []`, `overflow = False` trên Desktop (`1440×900`) và Mobile (`390×844`).
2. Chụp ảnh màn hình từng phân khu và mở đọc trực tiếp ảnh bằng `read_file` trước khi bàn giao.
