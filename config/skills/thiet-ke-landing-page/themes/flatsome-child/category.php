<?php
/**
 * Custom Category Archive Template for Truong THCS & THPT Hong Ha
 * Renders a modern, executive newsroom layout for Su kien truong & all categories.
 */
get_header();

$term       = get_queried_object();
$cat_name   = single_cat_title( '', false );
$cat_desc   = category_description();
$cat_count  = isset( $term->count ) ? (int) $term->count : 0;
$paged      = max( 1, (int) get_query_var( 'paged' ) );
$cat_hero_id = isset( $term->term_id ) ? (int) get_term_meta( $term->term_id, 'hh_cat_hero_id', true ) : 0;
$hero_bg    = wp_get_attachment_image_url( $cat_hero_id ?: 5949, 'full' );
$fallback   = wp_get_attachment_image_url( 5947, 'large' );

$filter_cats = get_categories( [
    'hide_empty' => true,
    'orderby'    => 'count',
    'order'      => 'DESC',
] );
$cur_term_id = isset( $term->term_id ) ? (int) $term->term_id : 0;
usort( $filter_cats, function( $a, $b ) use ( $cur_term_id ) {
    $a_cur = ( (int) $a->term_id === $cur_term_id ) ? 0 : 1;
    $b_cur = ( (int) $b->term_id === $cur_term_id ) ? 0 : 1;
    if ( $a_cur !== $b_cur ) return $a_cur - $b_cur;
    return (int) $b->count - (int) $a->count;
} );
$filter_cats = array_slice( $filter_cats, 0, 10 );
?>

<main id="main" class="hh-cat-main">
  <section class="hh-cat-hero" <?php if ( $hero_bg ) : ?>style="background-image: linear-gradient(135deg, rgba(54, 30, 6, 0.84) 0%, rgba(138, 26, 48, 0.78) 100%), url('<?php echo esc_url( $hero_bg ); ?>');"<?php endif; ?>>
    <div class="hh-cat-container">
      <span class="hh-cat-eyebrow">Chuyên mục nhà trường</span>
      <h1 class="hh-cat-title"><?php echo esc_html( $cat_name ); ?></h1>
      <?php if ( $cat_desc ) : ?>
        <div class="hh-cat-desc"><?php echo wp_kses_post( $cat_desc ); ?></div>
      <?php else : ?>
        <p class="hh-cat-desc">Cập nhật tin tức, hoạt động giáo dục và những dấu ấn nổi bật tại Trường THCS &amp; THPT Bán trú – Nội trú Hồng Hà.</p>
      <?php endif; ?>
      <div class="hh-cat-meta-row">
        <div class="hh-contact-breadcrumb">
          <a href="<?php echo esc_url( home_url( '/' ) ); ?>">Trang chủ</a>
          <span>/</span>
          <span><?php echo esc_html( $cat_name ); ?></span>
        </div>
        <span class="hh-cat-count-pill"><?php echo esc_html( $cat_count ); ?> bài viết</span>
      </div>
    </div>
  </section>

  <section class="hh-cat-filter-bar">
    <div class="hh-cat-container">
      <div class="hh-cat-pills">
        <?php foreach ( $filter_cats as $fc ) :
          $is_active = ( isset( $term->term_id ) && (int) $term->term_id === (int) $fc->term_id );
        ?>
          <a href="<?php echo esc_url( get_category_link( $fc->term_id ) ); ?>" class="hh-cat-pill <?php echo $is_active ? 'is-active' : ''; ?>">
            <?php echo esc_html( $fc->name ); ?>
            <span><?php echo (int) $fc->count; ?></span>
          </a>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <section class="hh-cat-body">
    <div class="hh-cat-container">
      <?php if ( have_posts() ) :
        if ( isset( $term->slug ) && $term->slug === 'ho-so-phap-ly' ) :
          $doc_idx = ( $paged - 1 ) * (int) get_query_var( 'posts_per_page', 10 );
          echo '<div class="hh-legal-list">';
          while ( have_posts() ) : the_post();
            $doc_idx++;
            $thumb_url = get_the_post_thumbnail_url( get_the_ID(), 'medium' );
            if ( ! $thumb_url ) {
                $thumb_url = $fallback;
            }
            $excerpt_txt = get_the_excerpt();
            if ( ! $excerpt_txt ) {
                $excerpt_txt = wp_trim_words( wp_strip_all_tags( get_the_content() ), 26, '...' );
            }
            $pdfs_raw = get_post_meta( get_the_ID(), '_hh_legal_pdfs', true );
            $pdfs     = $pdfs_raw ? json_decode( $pdfs_raw, true ) : [];
            if ( ! is_array( $pdfs ) ) $pdfs = [];
          ?>
            <article class="hh-legal-row">
              <div class="hh-legal-num"><?php echo sprintf( '%02d', $doc_idx ); ?></div>
              <a href="<?php the_permalink(); ?>" class="hh-legal-thumb">
                <img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
              </a>
              <div class="hh-legal-info">
                <div class="hh-legal-meta">
                  <span class="hh-legal-tag">Hồ sơ pháp lý</span>
                  <span class="hh-legal-date"><?php echo esc_html( get_the_date( 'd/m/Y' ) ); ?></span>
                </div>
                <h2 class="hh-legal-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                <p class="hh-legal-desc"><?php echo esc_html( wp_trim_words( $excerpt_txt, 26, '...' ) ); ?></p>
              </div>
              <div class="hh-legal-actions">
                <?php foreach ( $pdfs as $pdf ) :
                  if ( empty( $pdf['url'] ) ) continue;
                  $lbl = ! empty( $pdf['label'] ) ? $pdf['label'] : 'Xem văn bản PDF';
                ?>
                  <a href="<?php echo esc_url( $pdf['url'] ); ?>" target="_blank" rel="noopener" class="hh-legal-pdf-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15v-2h2a1 1 0 1 1 0 2H9z"/></svg>
                    <span><?php echo esc_html( $lbl ); ?></span>
                  </a>
                <?php endforeach; ?>
                <a href="<?php the_permalink(); ?>" class="hh-legal-detail-btn">Xem chi tiết →</a>
              </div>
            </article>
          <?php endwhile;
          echo '</div>';
        else :
        $index = 0;
        $grid_started = false;
        while ( have_posts() ) : the_post();
          $index++;
          $thumb_url = get_the_post_thumbnail_url( get_the_ID(), 'large' );
          if ( ! $thumb_url ) {
              $thumb_url = $fallback;
          }
          $post_cats = get_the_category();
          $badge_name = ! empty( $post_cats ) ? $post_cats[0]->name : $cat_name;
          $excerpt_txt = get_the_excerpt();
          if ( ! $excerpt_txt ) {
              $excerpt_txt = wp_trim_words( wp_strip_all_tags( get_the_content() ), 28, '...' );
          }

          if ( $paged === 1 && $index === 1 ) : ?>
            <article class="hh-cat-featured">
              <a href="<?php the_permalink(); ?>" class="hh-cat-featured-img">
                <img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="eager" />
                <span class="hh-cat-badge">Mới nhất · <?php echo esc_html( $badge_name ); ?></span>
              </a>
              <div class="hh-cat-featured-content">
                <span class="hh-cat-date"><?php echo esc_html( get_the_date( 'd/m/Y' ) ); ?></span>
                <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                <p><?php echo esc_html( wp_trim_words( $excerpt_txt, 38, '...' ) ); ?></p>
                <a href="<?php the_permalink(); ?>" class="hh-cat-btn">Đọc chi tiết →</a>
              </div>
            </article>
          <?php else :
            if ( ! $grid_started ) {
                $grid_started = true;
                echo '<div class="hh-cat-grid">';
            }
          ?>
            <article class="hh-cat-card">
              <a href="<?php the_permalink(); ?>" class="hh-cat-card-img">
                <img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
                <span class="hh-cat-badge"><?php echo esc_html( $badge_name ); ?></span>
              </a>
              <div class="hh-cat-card-body">
                <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                <p><?php echo esc_html( wp_trim_words( $excerpt_txt, 22, '...' ) ); ?></p>
                <div class="hh-cat-card-foot">
                  <span><?php echo esc_html( get_the_date( 'd/m/Y' ) ); ?></span>
                  <a href="<?php the_permalink(); ?>">Xem thêm →</a>
                </div>
              </div>
            </article>
          <?php endif;
        endwhile;
        if ( $grid_started ) {
            echo '</div>';
        }
        endif;
      ?>

        <div class="hh-cat-pagination">
          <?php
          echo paginate_links( [
              'prev_text' => '← Trước',
              'next_text' => 'Sau →',
              'type'      => 'list',
          ] );
          ?>
        </div>
      <?php else : ?>
        <div class="hh-cat-empty">
          <h3>Chưa có bài viết trong chuyên mục này</h3>
          <p>Vui lòng quay lại sau hoặc chọn chuyên mục khác ở thanh phía trên.</p>
        </div>
      <?php endif; ?>
    </div>
  </section>
</main>

<?php get_footer(); ?>
