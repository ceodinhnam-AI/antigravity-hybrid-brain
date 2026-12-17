<?php
/**
 * Audit_Website_2026 - Automated Media Cleanup & Compression Engine
 * Description: Standalone keyset-paginated tool for WordPress media optimization.
 * Features:
 *   - mode=scan: Disk breakdown, MD5 duplicate analysis, unscaled original detection.
 *   - mode=prune: Safe removal of unreferenced original_image and heavy obsolete thumbnails.
 *   - mode=compress: In-place downsampling (max 1600px) and lossless/visual recompression.
 *   - mode=cleanup_self: Self-deletion upon completion.
 */

@set_time_limit( 180 );
header( 'Content-Type: application/json; charset=utf-8' );

// Require authorization token
$secret_token = '%%SECRET_TOKEN%%';
$provided_tok = isset( $_REQUEST['tok'] ) ? (string) $_REQUEST['tok'] : '';

if ( empty( $secret_token ) || ! hash_equals( $secret_token, $provided_tok ) ) {
    http_response_code( 403 );
    exit( json_encode( array( 'error' => 'Forbidden: Invalid or missing token.' ) ) );
}

// Bootstrap WordPress
if ( file_exists( __DIR__ . '/wp-load.php' ) ) {
    require __DIR__ . '/wp-load.php';
} elseif ( file_exists( dirname( __DIR__ ) . '/wp-load.php' ) ) {
    require dirname( __DIR__ ) . '/wp-load.php';
} else {
    http_response_code( 500 );
    exit( json_encode( array( 'error' => 'wp-load.php not found.' ) ) );
}

global $wpdb;
$mode = isset( $_GET['mode'] ) ? sanitize_key( $_GET['mode'] ) : 'scan';
$up   = wp_upload_dir();
$base = rtrim( $up['basedir'], '/\\' );

if ( 'cleanup_self' === $mode ) {
    $ok = @unlink( __FILE__ );
    exit( json_encode( array( 'deleted_self' => $ok || ! file_exists( __FILE__ ) ) ) );
}

function aws2026_disk_stats( $dir ) {
    $bytes = 0; $cnt = 0; $gt1m = 0; $scaled = 0; $big_thumbs = 0; $exts = array();
    if ( ! is_dir( $dir ) ) {
        return array( 'error' => 'Upload directory does not exist' );
    }
    $it = new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $dir, FilesystemIterator::SKIP_DOTS ) );
    foreach ( $it as $f ) {
        if ( ! $f->isFile() ) continue;
        $sz = $f->getSize();
        $fn = $f->getFilename();
        $bytes += $sz;
        $cnt++;
        if ( $sz >= 1048576 ) $gt1m++;
        if ( false !== strpos( $fn, '-scaled.' ) ) $scaled++;
        if ( preg_match( '/-(1536x\d+|2048x\d+|600x\d+|510x\d+)\./i', $fn ) ) $big_thumbs++;
        $ext = strtolower( pathinfo( $fn, PATHINFO_EXTENSION ) );
        $exts[ $ext ] = ( $exts[ $ext ] ?? 0 ) + $sz;
    }
    arsort( $exts );
    foreach ( $exts as $k => $v ) $exts[ $k ] = round( $v / 1048576, 2 );
    return array(
        'total_gb' => round( $bytes / 1073741824, 3 ),
        'total_mb' => round( $bytes / 1048576, 1 ),
        'files_count' => $cnt,
        'files_ge_1mb' => $gt1m,
        'scaled_files_count' => $scaled,
        'heavy_intermediate_count' => $big_thumbs,
        'extensions_mb' => $exts,
    );
}

function aws2026_all_refs_blob() {
    global $wpdb;
    $parts = $wpdb->get_col( "SELECT post_content FROM {$wpdb->posts} WHERE post_type <> 'attachment' AND post_content <> ''" );
    $metas = $wpdb->get_col( "SELECT meta_value FROM {$wpdb->postmeta} WHERE meta_key NOT IN ('_wp_attached_file','_wp_attachment_metadata','_edit_lock') AND meta_value LIKE '%/%'" );
    $opts  = $wpdb->get_col( "SELECT option_value FROM {$wpdb->options} WHERE option_value LIKE '%uploads/%' OR option_name LIKE 'theme_mods_%' OR option_name = 'site_icon'" );
    return implode( "\n", array_merge( (array) $parts, (array) $metas, (array) $opts ) );
}

if ( 'scan' === $mode ) {
    $ids = $wpdb->get_col( "SELECT ID FROM {$wpdb->posts} WHERE post_type = 'attachment' ORDER BY ID ASC" );
    $hashes = array();
    $orig_unscaled = 0; $orig_unscaled_bytes = 0;
    foreach ( $ids as $aid ) {
        $f = get_attached_file( $aid );
        if ( $f && file_exists( $f ) && filesize( $f ) > 10240 ) {
            $h = md5_file( $f );
            $hashes[ $h ][] = array( 'id' => (int) $aid, 'rel' => str_replace( $base . '/', '', $f ), 'sz' => filesize( $f ) );
        }
        $meta = wp_get_attachment_metadata( $aid );
        if ( ! empty( $meta['original_image'] ) && $f ) {
            $orig_path = trailingslashit( dirname( $f ) ) . $meta['original_image'];
            if ( file_exists( $orig_path ) ) {
                $orig_unscaled++;
                $orig_unscaled_bytes += filesize( $orig_path );
            }
        }
    }
    $dups = array_values( array_filter( $hashes, function ( $g ) { return count( $g ) > 1; } ) );
    exit( json_encode( array(
        'imagick' => class_exists( 'Imagick' ),
        'gd' => function_exists( 'imagecreatefrompng' ),
        'gd_webp' => function_exists( 'imagewebp' ),
        'disk' => aws2026_disk_stats( $base ),
        'attachments_count' => count( $ids ),
        'duplicate_md5_groups' => count( $dups ),
        'unscaled_originals_count' => $orig_unscaled,
        'unscaled_originals_mb' => round( $orig_unscaled_bytes / 1048576, 1 ),
    ) ) );
}

if ( 'prune' === $mode ) {
    $after_id = isset( $_GET['after_id'] ) ? max( 0, (int) $_GET['after_id'] ) : 0;
    $limit    = isset( $_GET['limit'] ) ? min( 150, max( 1, (int) $_GET['limit'] ) ) : 100;
    $blob = aws2026_all_refs_blob();
    $thumb_ids = array_flip( $wpdb->get_col( "SELECT DISTINCT meta_value FROM {$wpdb->postmeta} WHERE meta_key = '_thumbnail_id' AND meta_value > 0" ) );
    $ids = $wpdb->get_col( $wpdb->prepare( "SELECT ID FROM {$wpdb->posts} WHERE post_type = 'attachment' AND ID > %d ORDER BY ID ASC LIMIT %d", $after_id, $limit ) );
    $saved_bytes = 0; $orig_deleted = 0; $thumbs_deleted = 0; $last_id = $after_id;

    foreach ( $ids as $aid ) {
        $aid = (int) $aid;
        $last_id = $aid;
        $f    = get_attached_file( $aid );
        $meta = wp_get_attachment_metadata( $aid );
        if ( is_array( $meta ) && $f ) {
            $dir = trailingslashit( dirname( $f ) );
            $changed = false;
            // Prune unscaled original if present and not directly referenced
            if ( ! empty( $meta['original_image'] ) ) {
                $op = $dir . $meta['original_image'];
                if ( file_exists( $op ) && false === strpos( $blob, $meta['original_image'] ) ) {
                    $saved_bytes += filesize( $op );
                    if ( @unlink( $op ) ) {
                        unset( $meta['original_image'] );
                        $orig_deleted++;
                        $changed = true;
                    }
                }
            }
            // Prune obsolete intermediate sizes
            if ( ! empty( $meta['sizes'] ) && is_array( $meta['sizes'] ) ) {
                $obsolete = array( '1536x1536', '2048x2048', 'woocommerce_thumbnail', 'woocommerce_single', 'woocommerce_gallery_thumbnail', 'shop_catalog', 'shop_single', 'shop_thumbnail' );
                foreach ( $obsolete as $sk ) {
                    if ( ! empty( $meta['sizes'][ $sk ]['file'] ) ) {
                        $sf = $meta['sizes'][ $sk ]['file'];
                        $sp = $dir . $sf;
                        if ( file_exists( $sp ) && false === strpos( $blob, $sf ) ) {
                            $saved_bytes += filesize( $sp );
                            if ( @unlink( $sp ) ) {
                                unset( $meta['sizes'][ $sk ] );
                                $thumbs_deleted++;
                                $changed = true;
                            }
                        }
                    }
                }
            }
            if ( $changed ) {
                wp_update_attachment_metadata( $aid, $meta );
            }
        }
    }
    exit( json_encode( array(
        'processed' => count( $ids ),
        'next_after_id' => ( count( $ids ) >= $limit ) ? $last_id : null,
        'orig_unscaled_deleted' => $orig_deleted,
        'obsolete_thumbs_deleted' => $thumbs_deleted,
        'saved_mb' => round( $saved_bytes / 1048576, 2 ),
    ) ) );
}

if ( 'compress' === $mode ) {
    $offset = isset( $_GET['offset'] ) ? max( 0, (int) $_GET['offset'] ) : 0;
    $limit  = isset( $_GET['limit'] ) ? min( 20, max( 1, (int) $_GET['limit'] ) ) : 10;
    $ids    = $wpdb->get_col( $wpdb->prepare( "SELECT ID FROM {$wpdb->posts} WHERE post_type = 'attachment' ORDER BY ID ASC LIMIT %d OFFSET %d", $limit, $offset ) );
    $total  = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->posts} WHERE post_type = 'attachment'" );
    $saved  = 0; $opt_files = 0; $errors = array();

    $opt_one = function ( $path, $max_w = 1600 ) use ( &$saved, &$opt_files, &$errors ) {
        if ( ! file_exists( $path ) ) return false;
        $orig_sz = filesize( $path );
        if ( $orig_sz < 262144 ) return false; // skip < 256 KB
        $ext = strtolower( pathinfo( $path, PATHINFO_EXTENSION ) );
        if ( ! in_array( $ext, array( 'png', 'jpg', 'jpeg' ), true ) ) return false;
        $tmp = $path . '.tmp_opt';
        try {
            $info = @getimagesize( $path );
            if ( ! $info ) return false;
            $src = ( 'png' === $ext ) ? @imagecreatefrompng( $path ) : @imagecreatefromjpeg( $path );
            if ( ! $src ) return false;
            $w = imagesx( $src ); $h = imagesy( $src );
            if ( $w > $max_w ) {
                $nh = (int) round( $h * ( $max_w / $w ) );
                $dst = imagecreatetruecolor( $max_w, $nh );
                imagealphablending( $dst, false );
                imagesavealpha( $dst, true );
                imagecopyresampled( $dst, $src, 0, 0, 0, 0, $max_w, $nh, $w, $h );
                imagedestroy( $src );
                $src = $dst;
            }
            if ( 'png' === $ext ) {
                $cw = imagesx( $src ); $ch = imagesy( $src );
                $has_tr = false;
                foreach ( array( array(0,0), array($cw-1,0), array(0,$ch-1), array($cw-1,$ch-1), array((int)($cw/2),0) ) as $pt ) {
                    if ( ( ( imagecolorat( $src, $pt[0], $pt[1] ) >> 24 ) & 0x7F ) > 0 ) { $has_tr = true; break; }
                }
                if ( ! $has_tr ) {
                    imagetruecolortopalette( $src, true, 256 );
                } else {
                    imagesavealpha( $src, true );
                }
                imagepng( $src, $tmp, 9 );
            } else {
                imageinterlace( $src, true );
                imagejpeg( $src, $tmp, 82 );
            }
            imagedestroy( $src );
            if ( file_exists( $tmp ) && filesize( $tmp ) > 1024 && filesize( $tmp ) < $orig_sz * 0.92 ) {
                $diff = $orig_sz - filesize( $tmp );
                @rename( $tmp, $path );
                $saved += $diff;
                $opt_files++;
                return true;
            }
            @unlink( $tmp );
        } catch ( Exception $e ) {
            @unlink( $tmp );
            $errors[] = basename( $path ) . ': ' . $e->getMessage();
        }
        return false;
    };

    foreach ( $ids as $aid ) {
        $f = get_attached_file( $aid );
        $meta = wp_get_attachment_metadata( $aid );
        $chg = false;
        if ( $f && $opt_one( $f, 1600 ) && is_array( $meta ) ) {
            $sz = @getimagesize( $f );
            if ( $sz ) { $meta['width'] = $sz[0]; $meta['height'] = $sz[1]; }
            $meta['filesize'] = filesize( $f );
            $chg = true;
        }
        if ( is_array( $meta ) && ! empty( $meta['sizes'] ) && $f ) {
            $dir = trailingslashit( dirname( $f ) );
            foreach ( $meta['sizes'] as $sk => $sv ) {
                if ( empty( $sv['file'] ) ) continue;
                $sp = $dir . $sv['file'];
                if ( $opt_one( $sp, 1600 ) ) {
                    $sz = @getimagesize( $sp );
                    if ( $sz ) { $meta['sizes'][ $sk ]['width'] = $sz[0]; $meta['sizes'][ $sk ]['height'] = $sz[1]; }
                    $meta['sizes'][ $sk ]['filesize'] = filesize( $sp );
                    $chg = true;
                }
            }
        }
        if ( $chg ) wp_update_attachment_metadata( $aid, $meta );
    }

    exit( json_encode( array(
        'offset' => $offset,
        'processed' => count( $ids ),
        'total' => $total,
        'next_offset' => ( $offset + count( $ids ) < $total ) ? ( $offset + count( $ids ) ) : null,
        'optimized_files' => $opt_files,
        'saved_mb' => round( $saved / 1048576, 2 ),
        'errors' => $errors,
    ) ) );
}
