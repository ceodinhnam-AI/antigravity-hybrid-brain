# Thiết kế Landing Page

Bộ **Skill + Child Theme + Plugins/Add-ins + CSS/JS + Script QA** hoàn chỉnh dùng để thiết kế nhanh Landing Page và Website WordPress trên nền **Flatsome UX Builder**, tối ưu để người dùng không chuyên kỹ thuật vẫn tự chỉnh sửa được nội dung, hình ảnh và bố cục sau bàn giao.

## Cấu trúc thư mục

```text
thiet-ke-landing-page/
├── SKILL.md                                     # Khai báo Skill chuẩn Antigravity
├── README.md                                    # Tài liệu tổng quan kho GitHub
├── .env.example                                 # Mẫu biến môi trường triển khai SSH/SFTP
├── .gitignore
├── references/
│   ├── 01-quy-trinh-thiet-ke-flatsome-uxb.md    # SOP 6 bước thiết kế & triển khai
│   └── 02-mau-cau-truc-ux-builder.md           # Kho mẫu khối UX Builder tái sử dụng
├── themes/
│   └── flatsome-child/
│       ├── functions.php                        # Shortcodes, SVG guard, YouTube auto-sync, Sidebar liên hệ, Admin clean
│       ├── category.php                         # Giao diện Chuyên mục Tin tức + Danh sách Hồ sơ pháp lý PDF
│       ├── single.php                           # Giao diện Chi tiết bài viết + Sidebar chuyên mục liên quan
│       └── assets/css/hh-native.css             # Hệ thống CSS hiệu ứng, responsive, palette, hover glow
└── scripts/
    ├── deploy_uxb_template.py                   # Script đẩy theme/CSS & cập nhật trang qua SSH/SFTP
    └── qa_visual_audit.py                       # Script kiểm thử tự động Playwright (Desktop + Mobile)
```

## Tính năng đóng gói sẵn

- **100% Native Flatsome UX Builder:** Toàn bộ trang chủ, landing page tuyển sinh, giới thiệu, thư ngỏ, cảm ơn, liên hệ đều chỉnh sửa trực tiếp bằng UX Builder.
- **Bảo vệ SVG & Màu chữ (`functions.php` + `hh-native.css`):** Tự động cho phép `<svg>` trong `wp_kses_allowed_html` và `tiny_mce_before_init`, tránh lỗi mất icon hoặc chữ bị đen khi lưu bằng UX Builder.
- **Hiệu ứng & JS tích hợp:** Counter nhảy số tự động, Slider khóa học/cảm nhận, Lightbox thư viện ảnh có bộ lọc danh mục, Trình phát YouTube tự động lấy video mới nhất từ kênh, Sidebar liên hệ nổi (Hotline / Messenger / Form).
- **Chuyên mục Tin tức & Hồ sơ pháp lý PDF:** Tự động hiển thị dạng lưới tin tức hoặc dạng danh sách văn bản đính kèm nút xem/tải PDF và nhúng trình đọc PDF.
- **Kiểm thử trực quan tự động:** Playwright kiểm tra `HTTP 200`, ảnh lỗi, tràn khung Desktop/Mobile và xuất ảnh chụp màn hình nghiệm thu.
