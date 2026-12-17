# 01 - OWASP Security Headers, Strict CORS & Server Hardening Playbook

## 1. Mục Tiêu & Tiêu Chuẩn Bảo Mật
Vá toàn diện các lỗ hổng bề mặt mạng của WordPress, đạt điểm tối đa trên SecurityHeaders.com (Grade A+) và Mozilla Observatory:
1. **Bắt buộc HTTPS 301**: Chuyển hướng toàn bộ traffic HTTP không mã hóa sang HTTPS.
2. **Strict-Transport-Security (HSTS)**: Ép trình duyệt luôn dùng SSL trong 1 năm (`max-age=31536000; includeSubDomains`).
3. **Strict REST API CORS**: Khóa chặt `Access-Control-Allow-Origin` chỉ cho phép chính domain và subdomain được phê duyệt; cấm tuyệt đối phản chiếu `Origin: *` hoặc phản chiếu origin độc hại kèm `Access-Control-Allow-Credentials: true`.
4. **X-Frame-Options**: Chống Clickjacking (`SAMEORIGIN`).
5. **X-Content-Type-Options**: Chống MIME-sniffing (`nosniff`).
6. **Referrer-Policy**: Bảo vệ thông tin chuyển hướng (`strict-origin-when-cross-origin`).
7. **Permissions-Policy**: Khóa quyền truy cập camera, microphone, geolocation (`camera=(), microphone=(), geolocation=()`).
8. **Cross-Origin-Opener-Policy (COOP)**: Cách ly tiến trình cửa sổ (`same-origin-allow-popups`).
9. **Content-Security-Policy (CSP)**: `upgrade-insecure-requests; frame-ancestors 'self'`.
10. **Xóa Header Tiết Lộ Thông Tin**: Gỡ bỏ `X-Powered-By`, `X-Pingback`, `Server` banner.
11. **Chặn Thực Thi File `.php` Trực Tiếp**: Cấm truy cập HTTP trực tiếp vào bất kỳ file `.php` nào trong `wp-content/themes/` và `wp-content/uploads/`.
12. **Triển Khai `security.txt` & `llms.txt`**: Chuẩn RFC 9116 cho báo cáo lỗ hổng an ninh và định danh cho AI bot.

---

## 2. Cấu Hình Máy Chủ Apache / OpenLiteSpeed / LiteSpeed (`.htaccess`)

Chèn đoạn mã sau vào đầu file `.htaccess` trong thư mục gốc (`public_html/.htaccess`):

```apache
# BEGIN Audit_Website_2026 Hardening
<IfModule mod_rewrite.c>
RewriteEngine On

# 1. Enforce HTTPS 301
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# 2. Block Author Enumeration query /?author=N
RewriteCond %{QUERY_STRING} ^author=([0-9]+) [NC]
RewriteRule ^ /? [L,R=301]

# 3. Block XML-RPC completely
RewriteRule ^xmlrpc\.php$ - [F,L]

# 4. Block Direct Execution of PHP inside wp-content/themes & wp-content/uploads
RewriteRule ^wp-content/themes/.+\.php$ - [F,L]
RewriteRule ^wp-content/uploads/.+\.php$ - [F,L]

# 5. Block Access to Sensitive / Leaked Files
RewriteRule ^(readme\.html|license\.txt|wp-config-sample\.php|\.env|\.git) - [F,L]
</IfModule>

# 6. OWASP Security Headers (Apache/LiteSpeed)
<IfModule mod_headers.c>
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains" env=HTTPS
Header always set X-Frame-Options "SAMEORIGIN"
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
Header always set Cross-Origin-Opener-Policy "same-origin-allow-popups"
Header always set Content-Security-Policy "upgrade-insecure-requests; frame-ancestors 'self'"
Header unset X-Pingback
Header unset X-Powered-By
</IfModule>
# END Audit_Website_2026 Hardening
```

---

## 3. Cấu Hình Nginx (`nginx.conf`)

Nếu website vận hành trên máy chủ Nginx thuần túy (không qua Apache / OpenLiteSpeed):

```nginx
# 1. Enforce HTTPS 301
server {
    listen 80;
    server_name example.com www.example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name example.com www.example.com;

    # 2. OWASP Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
    add_header Cross-Origin-Opener-Policy "same-origin-allow-popups" always;
    add_header Content-Security-Policy "upgrade-insecure-requests; frame-ancestors 'self'" always;

    # 3. Block XML-RPC
    location = /xmlrpc.php {
        deny all;
        access_log off;
        log_not_found off;
    }

    # 4. Block Direct PHP in uploads & themes
    location ~* /(?:uploads|files)/.*\.php$ {
        deny all;
    }
    location ~* /wp-content/themes/.*\.php$ {
        deny all;
    }

    # 5. Block Sensitive Files
    location ~* (readme\.html|license\.txt|wp-config-sample\.php|\.env|\.git) {
        deny all;
    }

    # 6. Block Author Enumeration
    if ($args ~* "^author=[0-9]+") {
        return 301 /;
    }
}
```

---

## 4. Xử Lý Strict CORS Trong WordPress REST API (`mu-plugins`)

Mặc định WordPress gửi header `Access-Control-Allow-Origin: *` hoặc phản chiếu nguyên si header `Origin` của mọi website gửi tới, kèm theo nguy cơ rò rỉ session khi có cookie xác thực.
Triển khai bộ lọc trong Must-Use Plugin:

```php
add_action( 'rest_api_init', function () {
    remove_filter( 'rest_pre_serve_request', 'rest_send_cors_headers', 10 );
    add_filter( 'rest_pre_serve_request', function ( $value ) {
        $origin  = get_http_origin();
        $allowed = array(
            'https://example.com',
            'https://www.example.com',
        );
        header_remove( 'Access-Control-Allow-Origin' );
        header_remove( 'Access-Control-Allow-Credentials' );
        if ( $origin && in_array( $origin, $allowed, true ) ) {
            header( 'Access-Control-Allow-Origin: ' . esc_url_raw( $origin ) );
            header( 'Access-Control-Allow-Methods: OPTIONS, GET, POST, PUT, PATCH, DELETE' );
            header( 'Access-Control-Allow-Credentials: true' );
            header( 'Vary: Origin', false );
        }
        return $value;
    }, 15 );
}, 15 );
```

---

## 5. Tiêu Chuẩn `/.well-known/security.txt` & `/llms.txt`

### `security.txt` (Đặt tại `public_html/.well-known/security.txt`):
```text
Contact: mailto:security@example.com
Expires: 2027-12-31T23:59:59.000Z
Preferred-Languages: vi, en
Policy: https://example.com/chinh-sach-bao-mat/
```

### `llms.txt` (Đặt tại `public_html/llms.txt`):
```text
# Domain Knowledge Base for AI Agents
Title: Website Title
URL: https://example.com/
Description: Tóm tắt thông tin dịch vụ, sản phẩm và giới thiệu chuẩn mực của doanh nghiệp.
```
