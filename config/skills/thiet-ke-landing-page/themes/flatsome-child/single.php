<?php
/**
 * Custom Single Post Template for Truong THCS & THPT Hong Ha
 * Newsroom 2-column layout with Sticky Right Sidebar (Categories, Related Posts, Latest News).
 */
get_header();

while ( have_posts() ) : the_post();
  $post_id    = get_the_ID();
  $cats       = get_the_category( $post_id );
  $primary    = ! empty( $cats ) ? $cats[0] : null;
  $cat_id     = $primary ? (int) $primary->term_id : 0;
  $cat_name   = $primary ? $primary->name : 'Tin tức';
  $cat_link   = $primary ? get_category_link( $cat_id ) : home_url( '/' );
  $hero_bg    = wp_get_attachment_image_url( 5949, 'full' );
  $fallback   = wp_get_attachment_image_url( 5947, 'medium' );

  $plain_words = str_word_count( wp_strip_all_tags( get_the_content() ) );
  $read_mins   = max( 1, (int) ceil( $plain_words / 180 ) );

  $all_cats = get_categories( [
      'hide_empty' => true,
      'orderby'    => 'count',
      'order'      => 'DESC',
  ] );
  $post_cat_ids = wp_list_pluck( $cats, 'term_id' );
  usort( $all_cats, function( $a, $b ) use ( $cat_id, $post_cat_ids ) {
      $a_pri = ( (int) $a->term_id === $cat_id ) ? 0 : ( in_array( $a->term_id, $post_cat_ids, true ) ? 1 : 2 );
      $b_pri = ( (int) $b->term_id === $cat_id ) ? 0 : ( in_array( $b->term_id, $post_cat_ids, true ) ? 1 : 2 );
      if ( $a_pri !== $b_pri ) return $a_pri - $b_pri;
      return (int) $b->count - (int) $a->count;
  } );

  $related_posts = get_posts( [
      'post_type'      => 'post',
      'post_status'    => 'publish',
      'posts_per_page' => 6,
      'post__not_in'   => [ $post_id ],
      'cat'            => $cat_id ?: '',
      'orderby'        => 'date',
      'order'          => 'DESC',
  ] );

  $exclude_ids = array_merge( [ $post_id ], wp_list_pluck( $related_posts, 'ID' ) );
  $latest_posts = get_posts( [
      'post_type'      => 'post',
      'post_status'    => 'publish',
      'posts_per_page' => 5,
      'post__not_in'   => $exclude_ids,
      'orderby'        => 'date',
      'order'          => 'DESC',
  ] );
?>

<main id="main" class="hh-single-main">
  <section class="hh-single-hero" <?php if ( $hero_bg ) : ?>style="background-image: linear-gradient(135deg, rgba(54, 30, 6, 0.88) 0%, rgba(107, 59, 11, 0.84) 55%, rgba(138, 26, 48, 0.82) 100%), url('<?php echo esc_url( $hero_bg ); ?>');"<?php endif; ?>>
    <div class="hh-cat-container">
      <div class="hh-contact-breadcrumb" style="justify-content:flex-start;margin-bottom:14px;">
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>">Trang chủ</a>
        <span>/</span>
        <a href="<?php echo esc_url( $cat_link ); ?>"><?php echo esc_html( $cat_name ); ?></a>
        <span>/</span>
        <span>Chi tiết bài viết</span>
      </div>
      <a href="<?php echo esc_url( $cat_link ); ?>" class="hh-single-cat-pill"><?php echo esc_html( $cat_name ); ?></a>
      <h1 class="hh-single-title"><?php the_title(); ?></h1>
      <div class="hh-single-meta">
        <span>Ngày đăng: <strong><?php echo esc_html( get_the_date( 'd/m/Y' ) ); ?></strong></span>
        <span class="hh-meta-dot">•</span>
        <span>Nguồn: <strong>Trường THCS – THPT Hồng Hà</strong></span>
        <span class="hh-meta-dot">•</span>
        <span>Thời gian đọc: <strong><?php echo esc_html( $read_mins ); ?> phút</strong></span>
      </div>
    </div>
  </section>

  <section class="hh-single-body">
    <div class="hh-cat-container">
      <div class="hh-single-layout">
        <!-- Cột trái: Nội dung chi tiết bài viết -->
        <div class="hh-single-primary">
          <article class="hh-single-article">
            <div class="hh-single-content entry-content">
              <?php the_content(); ?>
            </div>

            <div class="hh-single-footer-meta">
              <div class="hh-single-cats-wrap">
                <span>Chuyên mục:</span>
                <?php foreach ( $cats as $c ) : ?>
                  <a href="<?php echo esc_url( get_category_link( $c->term_id ) ); ?>"><?php echo esc_html( $c->name ); ?></a>
                <?php endforeach; ?>
              </div>
              <a href="<?php echo esc_url( $cat_link ); ?>" class="hh-single-back-link">← Quay lại <?php echo esc_html( $cat_name ); ?></a>
            </div>
          </article>

          <?php
          $prev_post = get_previous_post( true );
          $next_post = get_next_post( true );
          if ( $prev_post || $next_post ) : ?>
            <nav class="hh-single-nav" aria-label="Điều hướng bài viết">
              <div class="hh-single-nav-item is-prev">
                <?php if ( $prev_post ) : ?>
                  <span>← Bài trước</span>
                  <a href="<?php echo esc_url( get_permalink( $prev_post->ID ) ); ?>"><?php echo esc_html( get_the_title( $prev_post->ID ) ); ?></a>
                <?php endif; ?>
              </div>
              <div class="hh-single-nav-item is-next">
                <?php if ( $next_post ) : ?>
                  <span>Bài tiếp theo →</span>
                  <a href="<?php echo esc_url( get_permalink( $next_post->ID ) ); ?>"><?php echo esc_html( get_the_title( $next_post->ID ) ); ?></a>
                <?php endif; ?>
              </div>
            </nav>
          <?php endif; ?>
        </div>

        <!-- Cột phải: Sidebar Chuyên mục & Bài viết liên quan -->
        <aside class="hh-single-sidebar" aria-label="Chuyên mục và bài viết liên quan">
          <div class="hh-sb-widget">
            <div class="hh-sb-head">
              <h3>Chuyên mục khác</h3>
            </div>
            <ul class="hh-sb-cats">
              <?php foreach ( $all_cats as $c ) :
                $is_cur = ( (int) $c->term_id === $cat_id );
              ?>
                <li>
                  <a href="<?php echo esc_url( get_category_link( $c->term_id ) ); ?>" class="<?php echo $is_cur ? 'is-active' : ''; ?>">
                    <span class="hh-sb-cat-name"><?php echo esc_html( $c->name ); ?></span>
                    <span class="hh-sb-cat-cnt"><?php echo (int) $c->count; ?></span>
                  </a>
                </li>
              <?php endforeach; ?>
            </ul>
          </div>

          <?php if ( ! empty( $related_posts ) ) : ?>
            <div class="hh-sb-widget">
              <div class="hh-sb-head">
                <h3>Bài viết liên quan</h3>
              </div>
              <div class="hh-sb-posts">
                <?php foreach ( $related_posts as $rp ) :
                  $r_thumb = get_the_post_thumbnail_url( $rp->ID, 'medium' ) ?: $fallback;
                ?>
                  <a href="<?php echo esc_url( get_permalink( $rp->ID ) ); ?>" class="hh-sb-post">
                    <div class="hh-sb-post-thumb">
                      <img src="<?php echo esc_url( $r_thumb ); ?>" alt="<?php echo esc_attr( get_the_title( $rp->ID ) ); ?>" loading="lazy" />
                    </div>
                    <div class="hh-sb-post-info">
                      <h4><?php echo esc_html( get_the_title( $rp->ID ) ); ?></h4>
                      <span><?php echo esc_html( get_the_date( 'd/m/Y', $rp->ID ) ); ?></span>
                    </div>
                  </a>
                <?php endforeach; ?>
              </div>
            </div>
          <?php endif; ?>

          <?php if ( ! empty( $latest_posts ) ) : ?>
            <div class="hh-sb-widget">
              <div class="hh-sb-head">
                <h3>Tin nổi bật khác</h3>
              </div>
              <div class="hh-sb-posts">
                <?php foreach ( $latest_posts as $lp ) :
                  $l_thumb = get_the_post_thumbnail_url( $lp->ID, 'medium' ) ?: $fallback;
                  $l_cats  = get_the_category( $lp->ID );
                  $l_cname = ! empty( $l_cats ) ? $l_cats[0]->name : 'Tin tức';
                ?>
                  <a href="<?php echo esc_url( get_permalink( $lp->ID ) ); ?>" class="hh-sb-post">
                    <div class="hh-sb-post-thumb">
                      <img src="<?php echo esc_url( $l_thumb ); ?>" alt="<?php echo esc_attr( get_the_title( $lp->ID ) ); ?>" loading="lazy" />
                    </div>
                    <div class="hh-sb-post-info">
                      <h4><?php echo esc_html( get_the_title( $lp->ID ) ); ?></h4>
                      <span><?php echo esc_html( $l_cname ); ?> · <?php echo esc_html( get_the_date( 'd/m/Y', $lp->ID ) ); ?></span>
                    </div>
                  </a>
                <?php endforeach; ?>
              </div>
            </div>
          <?php endif; ?>

          <div class="hh-sb-cta">
            <span class="hh-sb-cta-badge">Tuyển sinh 2026 – 2027</span>
            <h4>Tư vấn ghi danh lớp 6–12</h4>
            <p>Hai buổi, Bán trú &amp; Nội trú chuẩn mực tại TP.HCM. Hotline: <strong>1800 577763</strong></p>
            <a href="https://hongha.npm.vn/lien-he/" class="hh-sb-cta-btn">Đăng ký tư vấn →</a>
          </div>
        </aside>
      </div>
    </div>
  </section>
</main>

<?php
endwhile;
get_footer();
