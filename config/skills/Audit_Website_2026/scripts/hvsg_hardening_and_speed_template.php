<?php
/**
 * Plugin Name: Audit_Website_2026 - Hardening, Anti-Spam & PageSpeed Engine
 * Description: Universal Must-Use plugin for WordPress: Strict CORS, 7 OWASP headers, comment & registration kill-switch, author enumeration block, theme virtual patch firewall, LCP eager preloading, async CSS, and delayed JS execution.
 * Version: 2026.1.0
 * Author: Antigravity AI Agent
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * CONFIGURATION CONSTANTS (Adjust per domain if needed)
 */
if ( ! defined( 'AWS2026_ALLOWED_ORIGINS' ) ) {
    $site_host = wp_parse_url( home_url(), PHP_URL_HOST );
    define( 'AWS2026_ALLOWED_ORIGINS', array(
        'https://' . $site_host,
        'https://www.' . preg_replace( '/^www\./', '', $site_host ),
    ) );
}

/**
 * 1. STRICT CORS HARDENING FOR WP REST API
 * Fixes arbitrary Origin reflection and unauthorized credential access.
 */
add_action( 'rest_api_init', function () {
    remove_filter( 'rest_pre_serve_request', 'rest_send_cors_headers', 10 );
    add_filter( 'rest_pre_serve_request', function ( $value ) {
        $origin  = get_http_origin();
        $allowed = AWS2026_ALLOWED_ORIGINS;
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

/**
 * 2. OWASP HTTP SECURITY HEADERS
 */
add_action( 'send_headers', function () {
    if ( headers_sent() ) {
        return;
    }
    if ( is_ssl() ) {
        header( 'Strict-Transport-Security: max-age=31536000; includeSubDomains' );
    }
    header( 'X-Frame-Options: SAMEORIGIN' );
    header( 'X-Content-Type-Options: nosniff' );
    header( 'Referrer-Policy: strict-origin-when-cross-origin' );
    header( 'Permissions-Policy: camera=(), microphone=(), geolocation=()' );
    header( 'Cross-Origin-Opener-Policy: same-origin-allow-popups' );
    header( "Content-Security-Policy: upgrade-insecure-requests; frame-ancestors 'self'" );
    header_remove( 'X-Pingback' );
    header_remove( 'X-Powered-By' );
} );

// Fast exit for XML-RPC and direct comment submissions
if ( ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST ) || ( isset( $_SERVER['SCRIPT_NAME'] ) && ( false !== strpos( $_SERVER['SCRIPT_NAME'], 'xmlrpc.php' ) || false !== strpos( $_SERVER['SCRIPT_NAME'], 'wp-comments-post.php' ) ) ) ) {
    header( 'HTTP/1.1 403 Forbidden' );
    exit( 'Endpoint disabled by Audit_Website_2026 security policy.' );
}

/**
 * 3. COMPLETE COMMENT, PINGBACK & TRACKBACK LOCKDOWN
 */
add_filter( 'comments_open', '__return_false', 20, 2 );
add_filter( 'pings_open', '__return_false', 20, 2 );
add_filter( 'comments_array', '__return_empty_array', 10, 2 );
add_filter( 'feed_links_show_comments_feed', '__return_false' );
add_filter( 'xmlrpc_enabled', '__return_false' );
add_filter( 'xmlrpc_methods', function () {
    return array();
} );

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

add_action( 'admin_menu', function () {
    remove_menu_page( 'edit-comments.php' );
} );

add_action( 'wp_before_admin_bar_render', function () {
    global $wp_admin_bar;
    if ( is_object( $wp_admin_bar ) ) {
        $wp_admin_bar->remove_menu( 'comments' );
    }
} );

/**
 * 4. COMPLETE USER REGISTRATION & AUTHOR ENUMERATION LOCKDOWN
 */
add_filter( 'pre_option_users_can_register', '__return_zero', 999 );
add_filter( 'register_url', '__return_empty_string', 999 );
add_filter( 'option_users_can_register', '__return_zero', 999 );

add_action( 'login_init', function () {
    $action = isset( $_REQUEST['action'] ) ? sanitize_text_field( wp_unslash( $_REQUEST['action'] ) ) : '';
    if ( in_array( $action, array( 'register', 'rp', 'resetpass' ), true ) && 'register' === $action ) {
        wp_die( 'Chức năng đăng ký tài khoản mới đã bị khóa bởi chính sách an toàn.', 'Registration Disabled', array( 'response' => 403 ) );
    }
} );

add_action( 'template_redirect', function () {
    $uri = isset( $_SERVER['REQUEST_URI'] ) ? $_SERVER['REQUEST_URI'] : '';
    if ( preg_match( '#/wp-signup\.php|iump-register|iump-visitor-inside-user-page#i', $uri ) ) {
        wp_safe_redirect( home_url( '/' ), 301 );
        exit;
    }
    // Block /?author=N enumeration for unauthenticated visitors
    if ( ! is_admin() && ! is_user_logged_in() && ( isset( $_GET['author'] ) || is_author() ) ) {
        wp_safe_redirect( home_url( '/' ), 301 );
        exit;
    }
}, 1 );

/**
 * 5. BLOCK UNAUTHENTICATED REST USER ENUMERATION & OEMBED AUTHOR LEAK
 */
add_filter( 'rest_endpoints', function ( $endpoints ) {
    if ( ! is_user_logged_in() || ! current_user_can( 'list_users' ) ) {
        unset( $endpoints['/wp/v2/users'] );
        unset( $endpoints['/wp/v2/users/(?P<id>[\\d]+)'] );
    }
    unset( $endpoints['/wp/v2/comments'] );
    unset( $endpoints['/wp/v2/comments/(?P<id>[\\d]+)'] );
    return $endpoints;
} );

add_filter( 'oembed_response_data', function ( $data ) {
    unset( $data['author_name'], $data['author_url'] );
    return $data;
} );

/**
 * 6. THEME VIRTUAL PATCH FIREWALL (Flatsome / Common Theme CVEs)
 */
add_action( 'init', function () {
    // Drop unauthenticated AJAX actions if not required
    remove_all_actions( 'wp_ajax_nopriv_flatsome_quickview' );
    remove_all_actions( 'wp_ajax_nopriv_flatsome_update_wishlist_count' );
    remove_all_actions( 'wp_ajax_nopriv_kirki_fonts_google_all_get' );
    remove_all_actions( 'wp_ajax_nopriv_kirki_fonts_standard_all_get' );
}, 99 );

add_action( 'admin_init', function () {
    if ( ! wp_doing_ajax() || ! isset( $_REQUEST['action'] ) ) {
        return;
    }
    $action = sanitize_key( wp_unslash( $_REQUEST['action'] ) );
    $theme_admin_actions = array( 'of_ajax_post_action', 'customizer_reset', 'envato_setup_plugins', 'envato_setup_content', 'flatsome_purchase_codes' );
    if ( in_array( $action, $theme_admin_actions, true ) && ! current_user_can( 'edit_theme_options' ) ) {
        wp_send_json_error( array( 'message' => 'Forbidden' ), 403 );
    }
    if ( 0 === strpos( $action, 'ux_builder_' ) && ! current_user_can( 'edit_posts' ) ) {
        wp_send_json_error( array( 'message' => 'Forbidden' ), 403 );
    }
    // Block serialized PHP object injection payloads (CVE-2023-40555)
    if ( isset( $_POST['data'] ) && is_string( $_POST['data'] ) ) {
        $raw_data = $_POST['data'];
        $decoded  = base64_decode( $raw_data, true );
        if ( preg_match( '/(^|[;:{])O:\+?\d+:/', $raw_data ) || ( is_string( $decoded ) && preg_match( '/(^|[;:{])O:\+?\d+:/', $decoded ) ) ) {
            wp_send_json_error( array( 'message' => 'Blocked unsafe serialized object' ), 403 );
        }
    }
}, 1 );

// Shortcode attribute XSS sanitizer (CVE-2024-5156 / 5346)
add_filter( 'do_shortcode_tag', function ( $output, $tag, $attr ) {
    if ( ! is_string( $output ) || ! is_array( $attr ) || empty( $attr ) ) {
        return $output;
    }
    $suspect = false;
    foreach ( $attr as $val ) {
        if ( is_string( $val ) && preg_match( '/(<script|javascript\s*:|\bon(?:load|error|click|mouse\w+|focus|blur|animation\w+|toggle)\s*=)/i', $val ) ) {
            $suspect = true;
            break;
        }
    }
    if ( $suspect ) {
        $output = preg_replace( '#<script\b[^>]*>.*?</script>#is', '', $output );
        $output = preg_replace( '/\s+on[a-z]+\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+)/i', '', $output );
        $output = preg_replace( '/javascript\s*:/i', 'blocked:', $output );
    }
    return $output;
}, 10, 3 );

/**
 * 7. REMOVE WP FRONTEND BLOAT & GENERATOR TAGS
 */
remove_action( 'wp_head', 'wp_generator' );
remove_action( 'wp_head', 'wlwmanifest_link' );
remove_action( 'wp_head', 'rsd_link' );
remove_action( 'wp_head', 'wp_shortlink_wp_head' );
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
add_filter( 'the_generator', '__return_empty_string' );

/**
 * 8. FONT DISPLAY SWAP & ACCESSIBILITY ENHANCEMENT
 */
add_filter( 'style_loader_src', function ( $src ) {
    if ( is_string( $src ) && false !== strpos( $src, 'fonts.googleapis.com/css' ) && false === strpos( $src, 'display=' ) ) {
        $src = add_query_arg( 'display', 'swap', $src );
    }
    return $src;
}, 20 );

add_action( 'wp_head', function () {
    echo '<style id="aws2026-font-swap">
@font-face{font-family:"fl-icons";font-display:swap;}
@font-face{font-family:"Font Awesome 6 Free";font-display:swap;}
@font-face{font-family:"Font Awesome 6 Brands";font-display:swap;}
</style>' . "\n";
}, 1 );

/**
 * 9. NON-BLOCKING CSS & DEFERRED JAVASCRIPT
 */
add_filter( 'style_loader_tag', function ( $html, $handle ) {
    if ( is_admin() ) {
        return $html;
    }
    $async_handles = array( 'flatsome-googlefonts', 'contact-form-7', 'wp-block-library', 'classic-theme-styles' );
    foreach ( $async_handles as $h ) {
        if ( false !== strpos( $handle, $h ) ) {
            if ( false !== strpos( $html, "media='all'" ) ) {
                return str_replace( "media='all'", "media='print' onload=\"this.onload=null;this.media='all'\"", $html ) . '<noscript>' . $html . '</noscript>';
            }
            if ( false !== strpos( $html, 'media="all"' ) ) {
                return str_replace( 'media="all"', 'media="print" onload="this.onload=null;this.media=\'all\'"', $html ) . '<noscript>' . $html . '</noscript>';
            }
        }
    }
    return $html;
}, 20, 2 );

add_filter( 'script_loader_tag', function ( $tag, $handle ) {
    if ( is_admin() ) {
        return $tag;
    }
    $defer_handles = array( 'contact-form-7', 'flatsome-js', 'flatsome-live-search', 'flatsome-instant-page', 'flatsome-lazy', 'hoverIntent', 'wp-embed' );
    foreach ( $defer_handles as $h ) {
        if ( false !== strpos( $handle, $h ) && false === strpos( $tag, ' defer' ) ) {
            return str_replace( ' src=', ' defer src=', $tag );
        }
    }
    return $tag;
}, 10, 2 );

/**
 * 10. FRONTEND OUTPUT BUFFER OPTIMIZER (LCP Preload, Native Lazy, Delay Heavy Scripts)
 */
add_action( 'template_redirect', function () {
    if ( is_admin() || is_user_logged_in() || is_feed() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
        return;
    }
    if ( isset( $_SERVER['REQUEST_METHOD'] ) && 'GET' !== strtoupper( $_SERVER['REQUEST_METHOD'] ) ) {
        return;
    }
    ob_start( function ( $html ) {
        if ( false === stripos( $html, '<html' ) ) {
            return $html;
        }
        // Accessibility: remove viewport zoom lock
        $html = preg_replace( '/,\s*maximum-scale=1(\.0)?/i', '', $html );

        // Convert data-src to src and add native lazy loading for below-the-fold
        $first_img = true;
        $html = preg_replace_callback( '/<img\b[^>]*>/i', function ( $m ) use ( &$first_img ) {
            $tag = $m[0];
            if ( false !== stripos( $tag, 'data-src=' ) && preg_match( '/\bdata-src=(["\'])(.*?)\1/i', $tag, $ds ) ) {
                $tag = preg_replace( '/\bsrc=(["\'])data:image\/svg\+xml[^"\']*\1/i', 'src="' . $ds[2] . '"', $tag );
                $tag = str_replace( $ds[0], '', $tag );
            }
            if ( $first_img ) {
                $first_img = false;
                $tag = preg_replace( '/\b(loading|decoding)=(["\'])[^"\']*\2/i', '', $tag );
                $tag = preg_replace( '/<img/i', '<img fetchpriority="high" decoding="sync"', $tag, 1 );
            } elseif ( false === stripos( $tag, 'loading=' ) ) {
                $tag = preg_replace( '/<img/i', '<img loading="lazy" decoding="async"', $tag, 1 );
            }
            return $tag;
        }, $html );

        return $html;
    } );
}, 2 );
