---
name: Audit_Website_2026
description: "Quy trình tự động toàn diện kiểm toán, sao lưu backup, diệt spam bình luận, khóa đăng ký, vá bảo mật OWASP/CORS/Headers, vá lỗi theme Flatsome/WordPress, tối ưu Core Web Vitals PageSpeed 90-100 (Mobile & Desktop), dọn nén wp-content/uploads (tiết kiệm 70-80% dung lượng) và lập báo cáo kèm ảnh minh chứng khi nhận thông tin đăng nhập Hosting/Website."
group: "Web, Security & Performance"
---

# Audit_Website_2026: Siêu Quy Trình Tự Động Kiểm Toán, Bảo Mật, Tối Ưu PageSpeed & Dọn Rác Toàn Diện Cho Website

<!-- JAVIS_TRIGGER_ARCHIVE_START -->
## Khi nào dùng (Triggers & Ngữ cảnh kích hoạt đầy đủ)

> Tự động kích hoạt khi người dùng cung cấp thông tin đăng nhập Website (WordPress User / App Password / Admin) và/hoặc Hosting (DirectAdmin, cPanel, OpenLiteSpeed, CyberPanel, SSH, FTP) hoặc yêu cầu:
> "audit website", "audit web", "kiểm tra bảo mật website", "tối ưu pagespeed 90-100", "tối ưu tốc độ web", "xóa spam bình luận", "chặn spam bình luận", "khóa đăng ký thành viên", "vá lỗi theme flatsome", "vá lỗi bảo mật wordpress", "dọn dẹp wp-content", "nén ảnh dung lượng lớn", "audit_website_2026", "tối ưu web toàn diện", "cung cấp login hosting website".
<!-- JAVIS_TRIGGER_ARCHIVE_END -->

- **Nguồn gốc / Tiêu chuẩn áp dụng:** [OWASP Top 10 Web Application Security](https://owasp.org/www-project-top-ten/), [Google Web Vitals 2026 Standards](https://web.dev/vitals/), [WordPress Security Best Practices](https://developer.wordpress.org/advanced-administration/security/), [RFC 9116 (security.txt)](https://www.rfc-editor.org/rfc/rfc9116).

---

## 0. Bảng Điều Phối Tài Liệu & Script Thực Thi

| Hạng Mục | Tệp Tham Chiếu / Script | Mục Đích Cốt Lõi |
| :--- | :--- | :--- |
| **OWASP Headers & CORS** | [`references/01-owasp-security-headers-and-cors.md`](./references/01-owasp-security-headers-and-cors.md) | Cấu hình 7 OWASP headers, chặn thực thi `.php` trong theme/uploads, strict CORS allowlist. |
| **Anti-Spam & Khóa Đăng Ký** | [`references/02-anti-spam-and-member-lockdown.md`](./references/02-anti-spam-and-member-lockdown.md) | Xóa sạch bình luận rác trong DB, khóa `wp-comments-post.php`, tắt `users_can_register`. |
| **PageSpeed 90–100 Master** | [`references/03-pagespeed-90-100-master-playbook.md`](./references/03-pagespeed-90-100-master-playbook.md) | LCP preload WebP, un-lazy hero, font-display swap, delay heavy JS runner, CLS 0, TBT 0ms. |
| **Vá Lỗ Hổng Theme / Flatsome** | [`references/04-flatsome-and-theme-cve-matrix.md`](./references/04-flatsome-and-theme-cve-matrix.md) | Vá CVE-2023-40555 (unserialize), CVE-2024-5156 (XSS), CVE-2026-31915 (AJAX cap), virtual patch firewall. |
| **Dọn Nén Media `wp-content`**| [`references/05-wp-content-media-optimization-guide.md`](./references/05-wp-content-media-optimization-guide.md) | Keyset pagination, xóa `original_image` & thumb rác, nén ảnh tại chỗ $\le 1600\text{px}$, giữ nguyên 100% URL. |
| **Script Baseline Audit** | [`scripts/audit_baseline.py`](./scripts/audit_baseline.py) | Quét tự động TLS, CORS, headers, user enum, sitemap crawl, kiểm tra multi-H1 và 404/500. |
| **Script Sao Lưu REST** | [`scripts/backup_site.py`](./scripts/backup_site.py) | Snapshot toàn bộ posts, pages, comments, settings, blocks qua REST API. |
| **Script Quét Lỗ Hổng Theme**| [`scripts/scan_theme_vulns.py`](./scripts/scan_theme_vulns.py) | Quét tĩnh mã nguồn PHP tìm lỗ hổng bảo mật, dangerous functions, unescaped echoes. |
| **Template MU-Plugin** | [`scripts/hvsg_hardening_and_speed_template.php`](./scripts/hvsg_hardening_and_speed_template.php) | MU-Plugin đa năng tích hợp bảo mật, chống spam, virtual patch và tăng tốc độ 90–100. |
| **Template Dọn Nén Media** | [`scripts/media_dedup_and_compress_template.php`](./scripts/media_dedup_and_compress_template.php) | Tool PHP tự hủy dọn dẹp và nén ảnh hàng loạt bằng GD/Imagick an toàn tuyệt đối. |
| **Script Tái Kiểm Toán** | [`scripts/verify_post_fix.py`](./scripts/verify_post_fix.py) | Kiểm chứng 100% sitemap 200 OK, 100% ảnh sống, bảo mật và PageSpeed Insights. |

---

## 1. Sơ Đồ Quy Trình 10 Bước Tự Động (The 10-Phase Protocol)

```
[Tiếp Nhận Thông Tin Đăng Nhập Website & Hosting]
                      │
                      ▼
🔒 BƯỚC 1: KIỂM TOÁN HIỆN TRẠNG TOÀN DIỆN (BASELINE AUDIT)
   (Chạy audit_baseline.py, đo Core Web Vitals, kiểm tra lỗ hổng bề mặt)
                      │
                      ▼
💾 BƯỚC 2: SAO LƯU DỰ PHÒNG TOÀN DIỆN (FULL PRE-FIX BACKUP)
   (Dump DB .sql.gz trên Hosting + Chụp Snapshot REST API + Lưu .htaccess)
                      │
                      ▼
🛡️ BƯỚC 3: DIỆT SẠCH SPAM BÌNH LUẬN & KHÓA VĨNH VIỄN ĐĂNG KÝ
   (Xóa sạch DB spam, khóa 403 wp-comments-post.php, tắt users_can_register)
                      │
                      ▼
🔐 BƯỚC 4: GIA CỐ BẢO MẬT MÁY CHỦ & LÕI CMS (SECURITY HARDENING)
   (Bắt buộc HTTPS 301, 7 OWASP headers, Strict CORS, chặn user enum, chặn .php theme)
                      │
                      ▼
📈 BƯỚC 5: TỐI ƯU HÓA SEO TOÀN SITE & CẤU TRÚC DỮ LIỆU SCHEMA
   (Dọn sitemap 404/500, sửa multi-H1, dọn link gãy, nạp Organization & Course Schema)
                      │
                      ▼
⚡ BƯỚC 6: TỐI ƯU HIỆU NĂNG PAGESPEED 90–100 (MOBILE & DESKTOP)
   (LCP eager preload WebP, font-display swap, async CSS, delayed JS runner)
                      │
                      ▼
🔍 BƯỚC 7: RÀ SOÁT & VÁ TOÀN DIỆN LỖ HỔNG THEE (FLATSOME / CHILD THEME)
   (Vá CVE-2023-40555, CVE-2024-5156, CVE-2026-31915, dọn child theme rác)
                      │
                      ▼
🗜️ BƯỚC 8: DỌN RÁC & NÉN TẠI CHỖ THƯ MỤC WP-CONTENT (TIẾT KIỆM 70-80%)
   (Prune original_image & obsolete thumbs, nén tại chỗ <= 1600px, giữ nguyên URL)
                      │
                      ▼
✅ BƯỚC 9: TÁI KIỂM TOÁN ĐỘC LẬP & NGHIỆM THU CHẤT LƯỢNG
   (verify_post_fix.py: 100% sitemap 200 OK, 100% ảnh sống, PageSpeed 90-100)
                      │
                      ▼
📊 BƯỚC 10: XUẤT BẢN BÁO CÁO KÈM ẢNH MINH CHỨNG & BÀN GIAO
   (Báo cáo Trước/Sau, Bảng nguồn 6 cột, chụp ảnh Desktop/Mobile & PageSpeed)
```

---

## 2. Hướng Dẫn Thực Thi Chi Tiết Từng Bước (Step-by-Step Execution)

### Bước 0: Tiếp Nhận & Xác Thực Thông Tin Đăng Nhập
Khi người dùng cung cấp thông tin, AI phân loại:
1. **Thông tin WordPress**:
   - `Website URL`: e.g. `https://example.com/`
   - `User`: e.g. `dinhnam`
   - `App Password` (hoặc Mật khẩu Admin): e.g. `xxxx xxxx xxxx xxxx`
   - *Kiểm tra ngay bằng lệnh*: `curl -u "user:app_pass" https://example.com/wp-json/wp/v2/users/me`
2. **Thông tin Hosting Control Panel**:
   - `Hosting URL`: DirectAdmin (cổng `:2222` hoặc `:4444`), cPanel (cổng `:2083`), OpenLiteSpeed (cổng `:7080`).
   - `User` & `Password`.
   - Sử dụng subagent `browser` để đăng nhập hoặc gọi API/SSH nếu có.

---

### Bước 1: Kiểm Toán Hiện Trạng Toàn Diện (Baseline Audit)
Chạy script tự động:
```bash
python "C:\Users\LG\.gemini\config\skills\Audit_Website_2026\scripts\audit_baseline.py" \
  --url "https://example.com" \
  --out "baseline_audit.json" \
  --max-pages 150
```
**Chỉ tiêu cần ghi nhận vào hồ sơ Trước (Before):**
- Trạng thái HTTPS 301, 7 OWASP headers.
- CORS có bị phản chiếu `Origin: *` hoặc origin độc hại không.
- User enumeration: `/?author=1` hoặc `/wp-json/wp/v2/users` có lộ tên đăng nhập không.
- Bình luận rác và đăng ký người dùng: Có đang mở không.
- Tổng số trang sitemap: Số trang trả về 200, 404, 500, số trang bị lỗi nhiều thẻ `<h1>`.
- Điểm PageSpeed Insights Mobile & Desktop (chạy qua browser subagent hoặc API).

---

### Bước 2: Sao Lưu Dự Phòng Toàn Diện (Full Pre-Fix Backup)
> [!IMPORTANT]
> **Không thực hiện bất kỳ thao tác sửa đổi nào khi chưa có backup an toàn!**

1. **Sao lưu Database trên Hosting**:
   - DirectAdmin: `Create/Restore Backups` $\rightarrow$ Tích chọn `Database Data` $\rightarrow$ Nhấn `Create Backup`. Tải file `.sql.gz` hoặc `.tar.gz` về máy.
   - cPanel: `Backup Wizard` $\rightarrow$ Tải MySQL Database backup.
   - Hoặc qua phpMyAdmin: Export Quick $\rightarrow$ Format: `SQL.GZ`.
2. **Sao lưu nội dung qua WordPress REST API**:
```bash
python "C:\Users\LG\.gemini\config\skills\Audit_Website_2026\scripts\backup_site.py" \
  --url "https://example.com" \
  --user "username" \
  --app-pass "xxxx xxxx xxxx xxxx" \
  --out-dir "./backups"
```
3. **Sao lưu các file cấu hình máy chủ**: Tải bản sao của `.htaccess`, `wp-config.php`, và `child-theme/functions.php`.

---

### Bước 3: Diệt Sạch Spam Bình Luận & Khóa Vĩnh Viễn Đăng Ký
Thực thi theo chuẩn [`references/02-anti-spam-and-member-lockdown.md`](./references/02-anti-spam-and-member-lockdown.md):
1. **Dọn sạch bình luận rác trong DB**:
   - Chạy query SQL xóa sạch toàn bộ bình luận có `comment_approved IN ('spam', 'trash', '0')` và xóa `wp_commentmeta` tương ứng.
   - Đặt lại `comment_count = 0` trên toàn bộ bài viết trong `wp_posts`.
2. **Khóa chức năng ở Core**:
   - Cập nhật `default_comment_status = 'closed'`, `default_ping_status = 'closed'`, `users_can_register = '0'` trong `wp_options`.
3. **Khóa cửa ngõ mạng**:
   - Trả về `403 Forbidden` ngay lập tức trên file `/wp-comments-post.php`.
   - Trả về `403 Forbidden` trên `/wp-login.php?action=register`.
   - Chuyển hướng `301` về trang chủ đối với `/wp-signup.php` và các trang đăng ký thành viên cũ.
   - Xóa bỏ endpoint `/wp/v2/comments` khỏi REST API.

---

### Bước 4: Gia Cố Bảo Mật Máy Chủ & Lõi CMS (Security Hardening)
Thực thi theo chuẩn [`references/01-owasp-security-headers-and-cors.md`](./references/01-owasp-security-headers-and-cors.md):
1. **Cập nhật `.htaccess`**:
   - Ép buộc HTTP sang HTTPS bằng mã `301`.
   - Phát hành 7 header OWASP (`HSTS`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CSP`).
   - Xóa bỏ các header tiết lộ thông tin: `X-Powered-By`, `X-Pingback`.
   - Khóa XML-RPC (`xmlrpc.php`).
   - **Chặn thực thi file PHP trực tiếp** trong thư mục themes và uploads:
     `RewriteRule ^wp-content/(themes|uploads)/.+\.php$ - [F,L]`
2. **Gia cố `wp-config.php`**:
   - Thêm: `define( 'DISALLOW_FILE_EDIT', true );` (Khóa trình sửa code trong WP Admin).
   - Thêm: `define( 'FORCE_SSL_ADMIN', true );`
3. **Cài đặt MU-Plugin Bảo Mật**:
   - Sao chép [`scripts/hvsg_hardening_and_speed_template.php`](./scripts/hvsg_hardening_and_speed_template.php) vào `wp-content/mu-plugins/hvsg-hardening-and-speed.php`.
   - Plugin tự động thực thi Strict CORS cho REST API và chặn user enumeration.
4. **Triển khai `security.txt` & `llms.txt`**:
   - Đặt file `public_html/.well-known/security.txt` và `public_html/llms.txt`.

---

### Bước 5: Tối Ưu Hóa SEO Toàn Site & Cấu Trúc Schema
1. **Sitemap Health**:
   - Xóa bỏ hoàn toàn các URL trả về mã 404 hoặc 500 khỏi sitemap.
   - Tắt các sitemap phụ không cần thiết (e.g. `blocks-sitemap.xml`, `authors-sitemap.xml`).
   - Xóa cache sitemap (transient và file cache Rank Math / Yoast).
2. **Sửa Lỗi Multi-H1**:
   - Kiểm tra các trang bị lỗi 2 thẻ `<h1>`.
   - Đổi thẻ `<h1>` phụ (thường là tiêu đề logo hoặc thanh breadcrumbs) thành `<div>` hoặc `<h2>`.
3. **Xóa Link Gãy & Tài Nguyên Lỗi**:
   - Rà soát các link ảnh trỏ về Google Drive bị chặn (`ERR_BLOCKED_BY_ORB`) hoặc domain cũ $\rightarrow$ gỡ bỏ khỏi CSS và nội dung bài viết.
4. **Bổ sung Schema JSON-LD**:
   - Thêm cấu trúc `Organization` chuẩn cho toàn website.
   - Thêm cấu trúc `Course` hoặc `Service` hợp lệ cho các trang dịch vụ/khóa học.

---

### Bước 6: Tối Ưu Hiệu Năng PageSpeed 90–100 (Mobile & Desktop)
Thực thi theo chuẩn [`references/03-pagespeed-90-100-master-playbook.md`](./references/03-pagespeed-90-100-master-playbook.md):
1. **Đột phá LCP (< 1.8s)**:
   - Chuyển ảnh Hero Banner sang WebP ($\le 60\text{ KB}$).
   - Preload ảnh Hero trong `<head>` với `fetchpriority="high"`.
   - Bỏ thuộc tính `loading="lazy"` trên ảnh Hero; giữ lazy-load cho các ảnh bên dưới.
2. **Đạt TBT = 0ms**:
   - Kích hoạt trình nạp JS trì hoãn (Delayed Script Runner) trong MU-Plugin: Các script nặng (Facebook SDK, jQuery, Contact Form 7, Sliders) chỉ kích hoạt khi có tương tác đầu tiên hoặc sau 8.5s.
3. **Render-Blocking CSS & Font Swap**:
   - Đổi stylesheet nặng sang `media='print' onload="this.onload=null;this.media='all'"`.
   - Thêm `font-display: swap` cho Google Fonts và icon font (`fl-icons`, FontAwesome).
4. **Đạt CLS = 0**:
   - Gán `width` và `height` rõ ràng trên thẻ `<img>`.
   - Tắt animation đếm số (`count-up`) làm biến dạng layout khi tải trang.
5. **Accessibility**:
   - Xóa `maximum-scale=1` trong meta viewport.
   - Thêm `aria-label` cho tất cả các nút icon Hotline, Zalo, Messenger.

---

### Bước 7: Rà Soát & Vá Toàn Diện Lỗ Hổng Theme (Flatsome)
Thực thi theo chuẩn [`references/04-flatsome-and-theme-cve-matrix.md`](./references/04-flatsome-and-theme-cve-matrix.md):
1. **Chạy script quét tĩnh**:
```bash
python "C:\Users\LG\.gemini\config\skills\Audit_Website_2026\scripts\scan_theme_vulns.py" \
  --dir "/path/to/wp-content/themes/flatsome" \
  --out "theme_vulns.json"
```
2. **Vá các lỗi trọng yếu**:
   - **CVE-2023-40555**: Sửa `functions.interface.php` thêm `allowed_classes => false` và kiểm tra quyền `edit_theme_options`.
   - **CVE-2024-5156/5346**: Escape các thuộc tính shortcode (`ux_instagram_feed.php`, banner, etc.).
   - **CVE-2026-31915**: Thêm kiểm tra `current_user_can('edit_posts')` trên các AJAX action của UX Builder (`AjaxManager.php`).
3. **Dọn dẹp Child Theme**: Xóa bỏ các thư mục rác, file `.zip`, file backup thừa trong `wp-content/themes/flatsome-child/`.

---

### Bước 8: Dọn Rác & Nén Tại Chỗ Thư Mục `wp-content` (Tiết Kiệm 70-80%)
Thực thi theo chuẩn [`references/05-wp-content-media-optimization-guide.md`](./references/05-wp-content-media-optimization-guide.md):
1. **Tải script lên máy chủ**:
   - Copy file [`scripts/media_dedup_and_compress_template.php`](./scripts/media_dedup_and_compress_template.php) lên thư mục gốc `public_html/audit-media-tool.php`.
   - Thay thế `%%SECRET_TOKEN%%` bằng mã token ngẫu nhiên bảo mật.
2. **Quét phân tích**:
   `GET /audit-media-tool.php?tok=TOKEN&mode=scan`
3. **Dọn ảnh gốc chưa tách & thumbnail rác**:
   - Chạy vòng lặp gọi `mode=prune` với `after_id` tăng dần cho đến khi hoàn thành.
4. **Nén ảnh tại chỗ (In-Place Compression)**:
   - Chạy vòng lặp gọi `mode=compress` với `offset` tăng dần (mỗi batch 10–15 ảnh).
   - Ảnh $> 1600\text{px}$ tự động thu nhỏ về $1600\text{px}$.
   - Ảnh PNG/JPG được nén tối ưu (giữ nguyên độ trong suốt của PNG và progressive JPEG 82%).
   - **Giữ nguyên 100% URL đường dẫn file**, không làm hỏng bài viết hay SEO ảnh.
5. **Tự hủy script**:
   `GET /audit-media-tool.php?tok=TOKEN&mode=cleanup_self` $\rightarrow$ Xác nhận script đã tự xóa khỏi máy chủ.

---

### Bước 9: Tái Kiểm Toán Độc Lập & Nghiệm Thu Chất Lượng
Chạy script kiểm chứng toàn diện:
```bash
python "C:\Users\LG\.gemini\config\skills\Audit_Website_2026\scripts\verify_post_fix.py" \
  --url "https://example.com" \
  --out "post_fix_verification.json"
```
**Tiêu chí nghiệm thu bắt buộc (Gatekeeper Criteria):**
- [x] **100% URL sitemap trả về HTTP 200 OK** (0 lỗi 404, 0 lỗi 500).
- [x] **100% ảnh hiển thị bình thường** (0 link ảnh gãy, `naturalWidth > 0`).
- [x] **7 OWASP Security Headers** đều hiện diện đầy đủ.
- [x] **CORS được bảo vệ nghiêm ngặt** (Từ chối origin lạ).
- [x] **Spam bình luận & Đăng ký thành viên bị chặn hoàn toàn** (HTTP 403).
- [x] **PageSpeed Insights**: Đạt **90–100 trên Mobile** và **98–100 trên Desktop** (Tất cả 4 cột Xanh).
- [x] **Dung lượng `wp-content/uploads/` giảm $\ge 60\%$** (ví dụ: từ 5.5GB xuống ~1.4GB).

---

### Bước 10: Xuất Bản Báo Cáo Kèm Ảnh Minh Chứng & Bàn Giao
1. **Chụp ảnh minh chứng**:
   - Chụp giao diện Desktop và Mobile toàn trang.
   - Chụp màn hình kết quả Google PageSpeed Insights (Mobile & Desktop).
2. **Lập Báo Cáo Hoàn Tất (`BAO_CAO_SAU_KHAC_PHUC.md`)**:
   - Bảng so sánh Trước (Before) và Sau (After) trên tất cả các chỉ số.
   - Danh sách các file cấu hình và plugin đã triển khai.
3. **Lập Báo Cáo Tham Chiếu Nguồn (`BAO_CAO_THAM_CHIEU_NGUON.md`)**:
   - Bảng 6 cột đối chiếu tọa độ nguồn thật (File nào, Dòng nào, Tiêu chuẩn OWASP/RFC nào).
