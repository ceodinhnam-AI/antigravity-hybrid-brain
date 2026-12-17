# 05 - `wp-content/uploads` Media Cleanup & In-Place Compression Playbook

## 1. Bản Chất Vấn Đề Phình To Dung Lượng (5GB – 20GB)
Sau nhiều năm hoạt động, thư mục `wp-content/uploads/` của WordPress thường phình to gấp 5–10 lần dung lượng thực tế cần thiết do 4 nguyên nhân:
1. **Ảnh Gốc Khổng Lồ Chưa Tách (`original_image`)**: Từ WordPress 5.3+, khi người dùng tải lên ảnh có chiều rộng $> 2560\text{px}$, WordPress tự sinh file `-scaled.jpg` nhưng **vẫn giữ lại file ảnh gốc thô** nặng 5–20 MB (ví dụ ảnh chụp máy ảnh cơ hoặc iPhone). File gốc này lưu trong metadata `['original_image']` nhưng hầu như không bao giờ được hiển thị ra ngoài website.
2. **Kích Thước Thu Nhỏ Dư Thừa (Obsolete Thumbnails)**: Các kích thước lớn (`1536x1536`, `2048x2048`) hoặc kích thước đặc thù của plugin cũ (WooCommerce khi đã bỏ tính năng bán hàng: `shop_single`, `shop_catalog`, `woocommerce_thumbnail`).
3. **Ảnh Trùng Lặp 100% Nội Dung (Duplicate MD5 Groups)**: Nhân viên tải lên cùng một logo, poster hoặc banner nhiều lần vào các tháng khác nhau (`logo.png`, `logo-1.png`, `logo-2.png`).
4. **Ảnh Định Dạng Thô (Raw PNG/JPG > 1MB)**: Ảnh chụp màn hình định dạng PNG không có độ trong suốt hoặc JPG chất lượng 100% không nén.

---

## 2. Nguyên Tắc An Toàn Tuyệt Đối (Safety-First Protocol)

> [!CAUTION]
> **Tuyệt đối không chạy lệnh `rm -rf` mù quáng hoặc dùng plugin dọn dẹp không kiểm soát** vì có thể xóa nhầm ảnh đại diện, ảnh đính kèm bài viết dẫn đến lỗi HTTP 404 hàng loạt.

1. **Sao lưu trước khi chạm vào media**: Dump database (`.sql.gz`) và lưu lại file manifest metadata đính kèm.
2. **Biên soạn Reference Blob**: Trước khi xóa bất kỳ file nào, tập hợp toàn bộ chuỗi ký tự đang được sử dụng trong:
   - Toàn bộ nội dung bài viết/trang (`wp_posts.post_content`).
   - Toàn bộ metadata (`wp_postmeta.meta_value`).
   - Toàn bộ options và Theme Mods (`wp_options.option_value`, `site_icon`, `theme_mods_*`).
   - Nếu tên file hoặc stem (gốc tên file) xuất hiện trong Reference Blob $\rightarrow$ **CẤM XÓA**.
3. **Nén Tại Chỗ (In-Place Compression)**: Nén và ghi đè trực tiếp lên chính file cũ **giữ nguyên 100% URL đường dẫn**, không đổi tên file, không làm hỏng thứ hạng SEO hình ảnh trên Google Images.

---

## 3. Quy Trình 3 Bước Xử Lý Cuốn Chiếu

```
[Phân Tích Thống Kê & Quét MD5] (mode=scan)
              │
              ▼
[Xóa Ảnh Gốc Chưa Tách & Thumbnail Rác] (mode=prune theo Keyset Pagination)
              │
              ▼
[Nén Ảnh Tại Chỗ & Hạ Kích Thước <= 1600px] (mode=compress theo Batch nhỏ)
              │
              ▼
[Kiểm Tra Toàn Diện: 100% Ảnh Đạt HTTP 200 OK] (verify_all_images)
```

---

## 4. Chi Tiết Triển Khai Kỹ Thuật

### 4.1. Bước 1: Quét Thống Kê (`mode=scan`)
- Khởi chạy script PHP độc lập với token bảo mật:
  `GET /audit-media-tool.php?tok=SECRET_TOKEN&mode=scan`
- Script trả về:
  - Tổng dung lượng GB và số lượng file.
  - Phân bố dung lượng theo đuôi file (`png`, `jpg`, `webp`, `mp4`).
  - Số lượng file `-scaled.` và số lượng file gốc `original_image` còn lưu trên ổ cứng.
  - Danh sách các nhóm ảnh trùng mã hash MD5.

### 4.2. Bước 2: Dọn Ảnh Gốc Không Dùng & Thumbnail Rác (`mode=prune`)
- Sử dụng cơ chế phân trang **Keyset Pagination** (`after_id`, `limit=100`) để không làm quá tải CPU/RAM máy chủ và không bị lỗi Timeout HTTP 500.
- Với mỗi attachment:
  1. Kiểm tra `meta['original_image']`: Nếu file tồn tại trên đĩa và không xuất hiện trong Reference Blob $\rightarrow$ Xóa file gốc và `unset(meta['original_image'])`.
  2. Kiểm tra `meta['sizes']`: Duyệt qua các kích thước không cần thiết (`1536x`, `2048x`, `woocommerce_*`). Nếu không được tham chiếu trực tiếp trong bài viết $\rightarrow$ Xóa file thumbnail trên đĩa và cập nhật lại metadata.
- Lặp lại cho đến khi `next_after_id` trả về `null`.

### 4.3. Bước 3: Nén Ảnh Tại Chỗ Bằng GD/Imagick (`mode=compress`)
- Phân trang theo `offset` và `limit=10` (hoặc `limit=5` nếu ảnh lớn).
- Quy chuẩn nén an toàn:
  1. **Bỏ qua file nhẹ**: Bỏ qua các file $< 256\text{ KB}$ để tiết kiệm thời gian xử lý.
  2. **Hạ chiều rộng tối đa**: Nếu chiều rộng $> 1600\text{px}$, thu nhỏ tỷ lệ về đúng $1600\text{px}$ (vừa vặn 100% màn hình Desktop tiêu chuẩn).
  3. **Xử lý PNG**:
     - Kiểm tra kênh Alpha (độ trong suốt).
     - Nếu **không có trong suốt** (ảnh đục 100%): Giảm bảng màu xuống Palette 256 màu và nén mức 9 $\rightarrow$ Tiết kiệm 70–85% dung lượng mà mắt người không phân biệt được.
     - Nếu **có trong suốt**: Bật `imagesavealpha(true)` giữ trọn độ mờ của logo/icon, nén PNG cấp độ 9.
  4. **Xử lý JPG**: Bật `imageinterlace(true)` (Progressive JPEG) và nén chất lượng $82\%$ (chuẩn tối ưu của Google).
  5. **Atomic Replace**: Lưu file nén ra file tạm `.tmp_opt`. Chỉ ghi đè khi file tạm giảm được $\ge 8\%$ dung lượng và $> 1\text{ KB}$.
  6. **Cập nhật Metadata**: Cập nhật lại `width`, `height`, `filesize` trong `_wp_attachment_metadata`.

---

## 5. Tự Dọn Dẹp File Script Sau Khi Hoàn Thành
Ngay sau khi quá trình nén và kiểm tra hoàn tất, gọi endpoint:
`GET /audit-media-tool.php?tok=SECRET_TOKEN&mode=cleanup_self`
Script tự hủy khỏi máy chủ (`unlink(__FILE__)`), không để lại bất kỳ cửa ngõ rò rỉ nào.

---

## 6. Kiểm Tra Toàn Diện Sau Dọn Dẹp
Chạy script kiểm tra:
```bash
python scripts/verify_post_fix.py --url https://example.com
```
- Xác nhận số lượng ảnh HTTP 200: **100%**.
- Xác nhận số lượng ảnh HTTP 404: **0**.
- Trong Playwright: `naturalWidth > 0` trên toàn bộ thẻ `<img>`.
- Dung lượng thư mục `wp-content/uploads/` giảm từ 60% đến 80% (ví dụ: từ 5.55 GB xuống còn 1.37 GB).
