# 02 - Anti-Spam Comments & Registration Lockdown Playbook

## 1. Bản Chất Vấn Đề
Website WordPress thường bị tấn công Spam tự động qua 2 kênh chính:
1. **Spam Bình Luận (Comment Spam)**: Các bot tự động gửi hàng nghìn bình luận rác kèm backlink cờ bạc, lừa đảo vào `/wp-comments-post.php` hoặc qua REST API `/wp/v2/comments`. Ngay cả khi theme đã tắt form hiển thị trên giao diện, bot vẫn gửi HTTP POST trực tiếp vào endpoint backend.
2. **Spam Đăng Ký Thành Viên (Fake Registration)**: Bot đăng ký hàng loạt tài khoản người dùng rác qua `/wp-login.php?action=register` hoặc `/wp-signup.php`, làm phình to database và tiềm ẩn nguy cơ leo thang đặc quyền (Privilege Escalation).

---

## 2. Quy Trình Khắc Phục Triệt Để 4 Tầng

```
[Phát Hiện Spam]
       │
       ▼
[Tầng 1: Dọn Sạch Toàn Bộ Dữ Liệu Rác Đang Tồn Tại] (Xóa sạch trong DB)
       │
       ▼
[Tầng 2: Khóa Cấu Hình Lõi WordPress (Options & Hooks)] (Đóng tính năng ở Core)
       │
       ▼
[Tầng 3: Chặn Tuyệt Đối Tại Endpoint HTTP & REST API] (403 Forbidden trên file nhận POST)
       │
       ▼
[Tầng 4: Xóa Menu Quản Trị & Bỏ Liên Kết Header] (Không còn điểm xuất hiện trên giao diện)
```

---

## 3. Chi Tiết Thực Thi Kỹ Thuật

### 3.1. Dọn Sạch Bình Luận Rác Đang Tồn Tại (SQL & REST)
Chạy câu lệnh SQL dọn sạch toàn bộ bình luận spam, pending và trash:
```sql
-- 1. Xóa metadata của bình luận spam/trash
DELETE FROM wp_commentmeta WHERE comment_id IN (
    SELECT comment_ID FROM wp_comments WHERE comment_approved IN ('spam', 'trash', '0')
);

-- 2. Xóa chính bình luận spam/trash
DELETE FROM wp_comments WHERE comment_approved IN ('spam', 'trash', '0');

-- 3. Cập nhật lại số lượng comment_count về 0 trên tất cả bài viết
UPDATE wp_posts SET comment_count = 0;
```

Nếu thực hiện qua REST API bằng Python:
```python
import base64, urllib.request, json

auth = "Basic " + base64.b64encode(b"admin:app_password").decode()
# Fetch all comments and delete each
req = urllib.request.Request("https://example.com/wp-json/wp/v2/comments?per_page=100&status=any", headers={"Authorization": auth})
# DELETE /wp-json/wp/v2/comments/<id>?force=true
```

### 3.2. Khóa Cấu Hình Lõi WordPress (`options` & `filters`)
Cập nhật trong bảng `wp_options`:
```sql
UPDATE wp_options SET option_value = 'closed' WHERE option_name = 'default_comment_status';
UPDATE wp_options SET option_value = 'closed' WHERE option_name = 'default_ping_status';
UPDATE wp_options SET option_value = '0' WHERE option_name = 'users_can_register';
```

Triển khai filter trong MU-plugin (`wp-content/mu-plugins/hardening.php`):
```php
// Tắt hoàn toàn comments & pings
add_filter( 'comments_open', '__return_false', 20, 2 );
add_filter( 'pings_open', '__return_false', 20, 2 );
add_filter( 'comments_array', '__return_empty_array', 10, 2 );
add_filter( 'feed_links_show_comments_feed', '__return_false' );
add_filter( 'xmlrpc_enabled', '__return_false' );

// Khóa vĩnh viễn quyền đăng ký
add_filter( 'pre_option_users_can_register', '__return_zero', 999 );
add_filter( 'register_url', '__return_empty_string', 999 );
add_filter( 'option_users_can_register', '__return_zero', 999 );

// Gỡ bỏ hỗ trợ bình luận trên tất cả các loại post
add_action( 'init', function () {
    foreach ( get_post_types() as $post_type ) {
        if ( post_type_supports( $post_type, 'comments' ) ) {
            remove_post_type_support( $post_type, 'comments' );
        }
        if ( post_type_supports( $post_type, 'trackbacks' ) ) {
            remove_post_type_support( $post_type, 'trackbacks' );
        }
    }
}, 100 );
```

### 3.3. Chặn Tuyệt Đối Tại Cửa Ngõ HTTP
Chặn đứng ngay lập tức tại thời điểm tiếp nhận request, không để code PHP nặng nề xử lý:

```php
// 1. Chặn wp-comments-post.php
if ( isset( $_SERVER['SCRIPT_NAME'] ) && false !== strpos( $_SERVER['SCRIPT_NAME'], 'wp-comments-post.php' ) ) {
    header( 'HTTP/1.1 403 Forbidden' );
    exit( 'Comments are permanently disabled by security policy.' );
}

// 2. Chặn wp-login.php?action=register
add_action( 'login_init', function () {
    $action = isset( $_REQUEST['action'] ) ? sanitize_text_field( wp_unslash( $_REQUEST['action'] ) ) : '';
    if ( in_array( $action, array( 'register', 'rp', 'resetpass' ), true ) && 'register' === $action ) {
        wp_die( 'Chức năng đăng ký tài khoản mới đã bị khóa bởi quản trị viên.', 'Registration Disabled', array( 'response' => 403 ) );
    }
} );

// 3. Chuyển hướng wp-signup.php và các URL đăng ký thành viên cũ
add_action( 'template_redirect', function () {
    $uri = isset( $_SERVER['REQUEST_URI'] ) ? $_SERVER['REQUEST_URI'] : '';
    if ( preg_match( '#/wp-signup\.php|iump-register|wp-register\.php#i', $uri ) ) {
        wp_safe_redirect( home_url( '/' ), 301 );
        exit;
    }
}, 1 );

// 4. Xóa hoàn toàn endpoint bình luận trong REST API
add_filter( 'rest_endpoints', function ( $endpoints ) {
    unset( $endpoints['/wp/v2/comments'] );
    unset( $endpoints['/wp/v2/comments/(?P<id>[\\d]+)'] );
    return $endpoints;
} );
```

### 3.4. Dọn Giao Diện Quản Trị & Header Theme
```php
// Gỡ menu Comments trong WP Admin
add_action( 'admin_menu', function () {
    remove_menu_page( 'edit-comments.php' );
} );

// Gỡ node Comments trên thanh Admin Bar
add_action( 'wp_before_admin_bar_render', function () {
    global $wp_admin_bar;
    if ( is_object( $wp_admin_bar ) ) {
        $wp_admin_bar->remove_menu( 'comments' );
    }
} );
```

Nếu dùng Flatsome, cập nhật theme mod để tắt nút Register trên header:
```php
$mods = get_option( 'theme_mods_flatsome-child' );
if ( is_array( $mods ) && isset( $mods['header_account_register'] ) ) {
    $mods['header_account_register'] = 0;
    update_option( 'theme_mods_flatsome-child', $mods );
}
```
