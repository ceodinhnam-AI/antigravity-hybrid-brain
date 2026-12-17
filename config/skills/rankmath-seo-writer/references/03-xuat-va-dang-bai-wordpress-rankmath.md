# Xuất Bài Sang WordPress & Điền RankMath SEO Meta

Khi người dùng chỉ yêu cầu **viết bài**, Agent xuất trực tiếp Phần 1–4 ra chat hoặc lưu file `.md`/`.html` sạch theo yêu cầu.
Khi người dùng yêu cầu **đăng bài lên WordPress** (ví dụ `example.com`), áp dụng quy trình an toàn sau:

---

## 1. Chuẩn Bị Nội Dung HTML Sạch Cho WordPress

- Loại bỏ thẻ `<h1>` khỏi phần thân nội dung (vì WordPress tự dùng Post Title làm `<h1>`).
- Giữ cấu trúc `<h2>`, `<h3>`, `<p>`, `<ul>/<li>`, `<table>` sạch sẽ, không gắn inline CSS thừa gây xung đột theme.
- Nếu website dùng **Gutenberg Block Editor**, phần FAQ có thể chuyển thành khối **FAQ by Rank Math** (`<!-- wp:rank-math/faq-block -->`) hoặc giữ dạng `<h2>Câu hỏi thường gặp</h2>` + `<h3>...</h3>` nếu dùng Classic Editor / Flatsome UX Builder.

---

## 2. 4 Trường Dữ Liệu RankMath Cần Điền Trên WordPress

Khi tạo bài viết trên WordPress (qua WP-Admin, REST API hoặc Browser Subagent), cần điền đủ 4 trường sau vào hộp **Rank Math SEO**:

| Trường giao diện RankMath | Meta Key (nếu dùng REST API / WP-CLI) | Ghi chú |
| :--- | :--- | :--- |
| **Focus Keyword** | `rank_math_focus_keyword` | Chỉ điền từ khóa chính (hoặc cách nhau dấu phẩy nếu bản Pro/Free cho phép nhiều từ). |
| **SEO Title** (Edit Snippet) | `rank_math_title` | Điền đúng SEO Title `<= 60 ký tự`. |
| **Permalink / Slug** (Edit Snippet) | `post_name` | Điền slug không dấu, nối bằng `-`. |
| **Meta Description** (Edit Snippet) | `rank_math_description` | Điền đúng mô tả `140–158 ký tự`. |

---

## 3. Quy Tắc An Toàn Khi Đẩy Lên Website Thật

1. **Mặc định lưu Nháp (`draft`):** Luôn đẩy bài dưới dạng **Bản nháp (Draft)** để người dùng duyệt lại hình ảnh, link nội bộ và bấm **Đăng (Publish)** — chỉ Publish ngay khi người dùng chỉ định rõ.
2. **Không tự chế link nội bộ hỏng:** Chỉ gắn link nội bộ thật nếu đã kiểm tra bài viết/trang đó tồn tại (`HTTP 200`), nếu chưa kiểm tra thì giữ placeholder `[Chèn link: tên trang]` để người dùng chọn trong WP Editor.
3. **Phối hợp đúng công cụ:** Có thể dùng WordPress REST API (với Application Password), WP-CLI, hoặc điều khiển trình duyệt (`browser` / `antigravity-browser-controller`) nếu cần nhập trực tiếp vào giao diện RankMath trong WP-Admin.
