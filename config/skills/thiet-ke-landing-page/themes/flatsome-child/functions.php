<?php
/**
 * Flatsome Child Theme — Trường THCS & THPT Bán trú - Nội trú Hồng Hà
 * 100% Native Flatsome UX Builder (không dùng CPT/shortcode tùy chỉnh).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Nạp Google Fonts (Be Vietnam Pro) & CSS bổ trợ nhẹ cho Flatsome.
 */
add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style(
		'hh-google-fonts',
		'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap',
		[],
		null
	);

	$css_file = get_stylesheet_directory() . '/assets/css/hh-native.css';
	if ( file_exists( $css_file ) ) {
		wp_enqueue_style(
			'hh-native',
			get_stylesheet_directory_uri() . '/assets/css/hh-native.css',
			[ 'hh-google-fonts' ],
			(string) filemtime( $css_file )
		);
	}
}, 30 );

/**
 * Hiển thị tên trường cạnh Logo trong Header Flatsome.
 */
add_filter( 'flatsome_logo_title', function () {
	return 'Trường THCS – THPT Hồng Hà';
} );

add_action( 'flatsome_after_logo', function () {
	echo '<span class="hh-brand-text"><strong>HỒNG HÀ</strong><small>Trường THCS – THPT</small></span>';
} );

/**
 * Đăng ký Widget Area chuẩn WordPress cho mục RSS Sở Giáo dục (đặt cuối trang chủ).
 */
add_action( 'widgets_init', function () {
	register_sidebar( [
		'name'          => 'Tin tức Sở Giáo dục (RSS)',
		'id'            => 'hh-rss-sogd',
		'description'   => 'Hiển thị tin tức RSS từ Sở Giáo dục và Đào tạo TP.HCM ở cuối trang chủ.',
		'before_widget' => '<div id="%1$s" class="widget hh-rss-widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h3 class="hh-rss-title">',
		'after_title'   => '</h3>',
	] );
} );

/**
 * Hiệu ứng counter nhảy số mượt cho phần Con số nổi bật.
 */
add_action( 'wp_footer', function () {
	?>
<script>
(function(){
  var els = document.querySelectorAll('.hh-counter[data-target]');
  if (!els.length) return;
  function animateEl(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    var start = parseInt(el.dataset.start || '0', 10);
    var target = parseInt(el.dataset.target, 10);
    var prefix = el.dataset.prefix || '';
    var suffix = el.dataset.suffix || '';
    var fmtVi = el.dataset.format === 'vi';
    var dur = 1600;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min((now - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(start + (target - start) * eased);
      var txt = fmtVi ? val.toLocaleString('vi-VN') : String(val);
      el.textContent = prefix + txt + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          animateEl(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.25 });
    els.forEach(function(el) { io.observe(el); });
  } else {
    els.forEach(animateEl);
  }
})();
</script>
	<?php
}, 99 );

/**
 * Ẩn Menu Flatsome và toàn bộ thông báo liên quan đến Flatsome trong WP-Admin.
 */
/**
 * Tự động lấy danh sách Video mới nhất từ kênh YouTube qua RSS XML (cache 1 giờ).
 */
function hh_get_latest_youtube_videos( $channel_id = 'UCBbRbhT3Six2ApHvueez4og', $limit = 4 ) {
	$cache_key = 'hh_yt_latest_' . sanitize_key( $channel_id ) . '_' . (int) $limit;
	$cached    = get_transient( $cache_key );
	if ( is_array( $cached ) && ! empty( $cached ) ) {
		return $cached;
	}

	$videos = [];
	$resp   = wp_remote_get(
		'https://www.youtube.com/feeds/videos.xml?channel_id=' . rawurlencode( $channel_id ),
		[ 'timeout' => 8, 'user-agent' => 'WordPress/HongHaSchool' ]
	);

	if ( ! is_wp_error( $resp ) && 200 === wp_remote_retrieve_response_code( $resp ) ) {
		$body = wp_remote_retrieve_body( $resp );
		if ( $body && function_exists( 'simplexml_load_string' ) ) {
			libxml_use_internal_errors( true );
			$xml = simplexml_load_string( $body );
			if ( $xml ) {
				$ns = $xml->getNamespaces( true );
				foreach ( $xml->entry as $entry ) {
					$yt  = isset( $ns['yt'] ) ? $entry->children( $ns['yt'] ) : null;
					$vid = $yt && isset( $yt->videoId ) ? trim( (string) $yt->videoId ) : '';
					if ( ! $vid ) {
						continue;
					}
					$pub_raw = isset( $entry->published ) ? (string) $entry->published : '';
					$pub_fmt = $pub_raw ? date_i18n( 'd/m/Y', strtotime( $pub_raw ) ) : '';
					$videos[] = [
						'id'    => $vid,
						'title' => trim( (string) $entry->title ),
						'date'  => $pub_fmt,
					];
					if ( count( $videos ) >= (int) $limit ) {
						break;
					}
				}
			}
			libxml_clear_errors();
		}
	}

	if ( empty( $videos ) ) {
		$videos = [
			[ 'id' => '8SvC9smJaJ4', 'title' => 'Đêm hội trăng rằm – Mái nhà nội trú ấm áp yêu thương', 'date' => '25/09/2026' ],
			[ 'id' => 'vwcnCXhUa0o', 'title' => 'Tiếng hát ngày khai trường trong sáng như trời thu...', 'date' => '05/09/2026' ],
			[ 'id' => '_Mok98jljoU', 'title' => 'Tự hào tiếng hát Hồng Hà tỏa sáng trên sân khấu Khai giảng 2026 - 2027', 'date' => '05/09/2026' ],
			[ 'id' => 'VoKuc0cqwrw', 'title' => 'Hội thi nhảy dân vũ và Flashmob – Lớp 11A11: Những người đoàn kết', 'date' => '21/05/2026' ],
		];
	} else {
		set_transient( $cache_key, $videos, HOUR_IN_SECONDS );
	}

	return array_slice( $videos, 0, (int) $limit );
}

add_shortcode( 'hh_youtube_spotlight', function ( $atts ) {
	$a = shortcode_atts( [
		'channel_id' => 'UCBbRbhT3Six2ApHvueez4og',
		'count'      => 4,
	], $atts );

	$videos = hh_get_latest_youtube_videos( $a['channel_id'], (int) $a['count'] );
	if ( empty( $videos ) ) {
		return '';
	}
	$first = $videos[0];
	ob_start();
	?>
	<div class="row row-custom align-equal hh-video-row">
		<div class="col medium-7 small-12 large-7">
			<div class="col-inner">
				<div class="hh-video-player-card">
					<div class="hh-video-aspect">
						<iframe id="hh-main-video-frame" src="https://www.youtube.com/embed/<?php echo esc_attr( $first['id'] ); ?>?rel=0" title="<?php echo esc_attr( $first['title'] ); ?>" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
					</div>
					<div class="hh-video-now-playing">
						<span class="hh-video-now-badge">Đang phát</span>
						<h3 id="hh-main-video-title" class="hh-video-now-title"><?php echo esc_html( $first['title'] ); ?></h3>
					</div>
				</div>
			</div>
		</div>
		<div class="col medium-5 small-12 large-5">
			<div class="col-inner">
				<div class="hh-video-playlist">
					<?php foreach ( $videos as $idx => $v ) : ?>
					<button type="button" class="hh-video-item<?php echo 0 === $idx ? ' is-active' : ''; ?>" data-vid="<?php echo esc_attr( $v['id'] ); ?>" data-title="<?php echo esc_attr( $v['title'] ); ?>">
						<div class="hh-video-thumb">
							<img src="https://i.ytimg.com/vi/<?php echo esc_attr( $v['id'] ); ?>/hqdefault.jpg" alt="<?php echo esc_attr( $v['title'] ); ?>" loading="lazy" />
							<span class="hh-video-play-dot"><svg viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg></span>
						</div>
						<div class="hh-video-meta">
							<strong><?php echo esc_html( $v['title'] ); ?></strong>
							<span>Kênh YouTube Hồng Hà<?php echo $v['date'] ? ' · ' . esc_html( $v['date'] ) : ''; ?></span>
						</div>
					</button>
					<?php endforeach; ?>
				</div>
			</div>
		</div>
	</div>
	<?php
	return ob_get_clean();
} );

add_action( 'wp_footer', function () {
	?>
<aside class="hh-floating-sidebar" aria-label="Công cụ liên hệ nhanh Trường Hồng Hà">
  <a class="hh-fs-btn hh-fs-phone" href="tel:0902793727" aria-label="Gọi điện thoại 0902 793 727">
    <span class="hh-fs-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
    <span class="hh-fs-text"><strong>Điện thoại</strong><small>0902 793 727</small></span>
  </a>
  <a class="hh-fs-btn hh-fs-messenger" href="https://www.facebook.com/truongthpthongha" target="_blank" rel="noopener noreferrer" aria-label="Tư vấn qua Messenger Facebook Trường Hồng Hà">
    <span class="hh-fs-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></span>
    <span class="hh-fs-text"><strong>Tư vấn</strong><small>Messenger</small></span>
  </a>
  <a class="hh-fs-btn hh-fs-form" href="https://hongha.npm.vn/lien-he/" aria-label="Form đăng ký liên hệ">
    <span class="hh-fs-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></span>
    <span class="hh-fs-text"><strong>Form đăng ký</strong><small>Trang liên hệ</small></span>
  </a>
</aside>
	<?php
}, 97 );

add_action( 'wp_footer', function () {
	?>
<script>
(function(){
  var frame = document.getElementById('hh-main-video-frame');
  var titleEl = document.getElementById('hh-main-video-title');
  if (frame && titleEl) {
    document.querySelectorAll('.hh-video-item[data-vid]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var vid = btn.getAttribute('data-vid');
        var title = btn.getAttribute('data-title');
        frame.src = 'https://www.youtube.com/embed/' + vid + '?rel=0&autoplay=1';
        titleEl.textContent = title;
        document.querySelectorAll('.hh-video-item').forEach(function(b){ b.classList.remove('is-active'); });
        btn.classList.add('is-active');
      });
    });
  }
})();
</script>
	<?php
}, 98 );

add_action( 'admin_menu', function () {
	remove_menu_page( 'flatsome-panel' );
	remove_submenu_page( 'flatsome-panel', 'flatsome-panel' );
	remove_submenu_page( 'flatsome-panel', 'flatsome-panel-support' );
	remove_submenu_page( 'flatsome-panel', 'flatsome-panel-changelog' );
	remove_submenu_page( 'flatsome-panel', 'optionsframework' );
}, 999 );

add_action( 'admin_bar_menu', function ( $wp_admin_bar ) {
	$wp_admin_bar->remove_node( 'flatsome_panel' );
	$wp_admin_bar->remove_node( 'flatsome-activate' );
	$wp_admin_bar->remove_node( 'optionsframework' );
}, 999 );

add_filter( 'tgmpa_load', '__return_false', 999 );

add_action( 'admin_init', function () {
	remove_action( 'admin_notices', 'flatsome_maintenance_admin_notice' );
	global $wp_filter;
	if ( ! empty( $wp_filter['admin_notices']->callbacks ) ) {
		foreach ( $wp_filter['admin_notices']->callbacks as $prio => $hooks ) {
			foreach ( $hooks as $id => $cb ) {
				if ( stripos( $id, 'flatsome' ) !== false || stripos( $id, 'tgmpa' ) !== false ) {
					remove_action( 'admin_notices', $cb['function'], $prio );
				}
			}
		}
	}
}, 999 );

add_action( 'admin_head', function () {
	echo '<style>
		#toplevel_page_flatsome-panel,
		#wp-admin-bar-flatsome_panel,
		#wp-admin-bar-flatsome-activate,
		#setting-error-tgmpa,
		.flatsome-notice,
		.notice[data-dismissible*="flatsome"] {
			display: none !important;
		}
	</style>';
}, 999 );

add_action( 'admin_footer', function () {
	echo '<script>
	(function(){
		document.querySelectorAll(".notice, .updated, .update-nag, .error").forEach(function(el){
			var t = (el.textContent || "") + " " + (el.innerHTML || "");
			if (/flatsome|manage your licenses|theme registration|nextend social login|recommends the following plugins/i.test(t)) {
				el.style.display = "none";
			}
		});
	})();
	</script>';
}, 999 );

/* Preserve inline SVG icons when editing in UX Builder / Classic Editor */
add_filter( 'wp_kses_allowed_html', function ( $tags, $context ) {
	if ( $context === 'post' ) {
		$svg_attrs = [
			'class' => true, 'aria-hidden' => true, 'role' => true, 'xmlns' => true,
			'width' => true, 'height' => true, 'viewbox' => true, 'fill' => true,
			'stroke' => true, 'stroke-width' => true, 'stroke-linecap' => true, 'stroke-linejoin' => true,
		];
		$tags['svg']      = $svg_attrs;
		$tags['g']        = [ 'fill' => true, 'stroke' => true, 'transform' => true ];
		$tags['path']     = [ 'd' => true, 'fill' => true, 'stroke' => true, 'stroke-width' => true ];
		$tags['circle']   = [ 'cx' => true, 'cy' => true, 'r' => true, 'fill' => true, 'stroke' => true ];
		$tags['rect']     = [ 'x' => true, 'y' => true, 'width' => true, 'height' => true, 'rx' => true, 'ry' => true, 'fill' => true, 'stroke' => true ];
		$tags['line']     = [ 'x1' => true, 'y1' => true, 'x2' => true, 'y2' => true, 'stroke' => true ];
		$tags['polyline'] = [ 'points' => true, 'fill' => true, 'stroke' => true ];
		$tags['polygon']  = [ 'points' => true, 'fill' => true, 'stroke' => true ];
	}
	return $tags;
}, 20, 2 );

add_filter( 'tiny_mce_before_init', function ( $init ) {
	$ext = 'svg[*],g[*],path[*],circle[*],rect[*],line[*],polyline[*],polygon[*]';
	$init['extended_valid_elements'] = ! empty( $init['extended_valid_elements'] )
		? $init['extended_valid_elements'] . ',' . $ext
		: $ext;
	return $init;
} );
