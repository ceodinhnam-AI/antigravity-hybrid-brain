---
name: thiet-ke-landing-page
description: "Thiết kế Landing Page & Website WordPress Flatsome UX Builder chuẩn chuyển đổi cao, kèm CSS/JS, hiệu ứng, plugin & script QA."
group: "Web, WordPress & Landing Page"
---

# Thiết Kế Landing Page (Flatsome UX Builder & Landing Page Kit)

<!-- JAVIS_TRIGGER_ARCHIVE_START -->
## Khi nào dùng (Triggers & Ngữ cảnh kích hoạt đầy đủ)

> Dùng Skill này khi người dùng đưa nội dung, hình ảnh hoặc link mẫu và yêu cầu thiết kế Landing Page, Trang chủ, Trang Giới thiệu, Tuyển sinh, Liên hệ, Thư viện Ảnh/Video, Hồ sơ pháp lý hoặc Website WordPress dùng Flatsome UX Builder để người không biết code vẫn tự chỉnh sửa được.
> TRIGGERS: "Thiết kế Landing Page", "thiet ke landing page", "dùng skill thiết kế", "Flatsome UX Builder", "landing page trường học", "landing page sản phẩm", "đóng gói giao diện", "tạo trang chủ Flatsome".
<!-- JAVIS_TRIGGER_ARCHIVE_END -->

- **Nguồn gốc / Kho Git Upstream:** [ceodinhnam-AI/thiet-ke-landing-page](https://github.com/ceodinhnam-AI/thiet-ke-landing-page)

## 1. Bảng Điều Phối Tài Nguyên Trong Skill

| Hạng Mục | Tệp / Thư Mục | Nội Dung Cốt Lõi |
| :--- | :--- | :--- |
| **Quy trình thiết kế chuẩn** | [`references/01-quy-trinh-thiet-ke-flatsome-uxb.md`](./references/01-quy-trinh-thiet-ke-flatsome-uxb.md) | Quy trình 6 bước từ nhận nội dung → dựng UX Builder → CSS/JS → chống mất SVG → QA Playwright. |
| **Mẫu khối UX Builder** | [`references/02-mau-cau-truc-ux-builder.md`](./references/02-mau-cau-truc-ux-builder.md) | Bộ shortcode mẫu: Hero sáng ảnh, 5 Pillars, Counter nhảy số, Form + Địa chỉ + Maps, Thư viện Ảnh/Video, Danh sách PDF. |
| **Child Theme & Add-ins** | [`themes/flatsome-child/`](./themes/flatsome-child/) | `functions.php`, `category.php`, `single.php`, `assets/css/hh-native.css` (CSS/JS, SVG guard, YouTube sync, Sidebar liên hệ). |
| **Script triển khai & QA** | [`scripts/`](./scripts/) | `deploy_uxb_template.py` (SFTP/SSH qua `.env`) và `qa_visual_audit.py` (Playwright Desktop + Mobile). |

## 2. Quy Trình Thực Thi Nhanh Khi Người Dùng Đưa Nội Dung Mới

1. **Bước 1 — Nhận nội dung & Khóa bộ nhận diện:** Xác định màu chủ đạo (Primary, Accent, Gradient), Font (`Be Vietnam Pro`), Logo & ảnh thực tế.
2. **Bước 2 — Dựng cấu trúc 100% Native Flatsome UX Builder:** Dùng `[section]`, `[row]`, `[col]`, `[ux_slider]`, `[ux_banner]`, `[text_box]`, `[ux_text]`, `[button]` để người dùng tự sửa trực tiếp trong UX Builder.
3. **Bước 3 — Kế thừa CSS/JS & Shortcode Add-ins:** Dùng `themes/flatsome-child/assets/css/hh-native.css` và các shortcode trong `functions.php` (YouTube gallery tự động, bảo vệ thẻ `<svg>` không bị TinyMCE xóa, ẩn thông báo Flatsome Admin, chuyển hướng Form sang trang Cảm ơn).
4. **Bước 4 — Kiểm toán trực quan (Playwright Verify-Loop):** Chạy `scripts/qa_visual_audit.py` kiểm tra `HTTP 200`, `broken_imgs = []`, `overflow = False` trên Desktop (`1440×900`) & Mobile (`390×844`), mở đọc ảnh bằng `read_file` trước khi bàn giao.
