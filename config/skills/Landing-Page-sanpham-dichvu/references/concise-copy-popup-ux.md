# Quy Tắc Tối Ưu Nội Dung Gọn & Pop-up Hiển Thị Chi Tiết (`Progressive Disclosure UX`)

> **Bắt buộc áp dụng** cho mọi Landing Page (Khóa học, Sản phẩm, Dịch vụ, Doanh nghiệp) dựng bằng bộ 3 Skill của **Nguyễn Đình Nam - AI Marketing**.

## 1. Nguyên Tắc Rút Gọn Văn Bản Mặt Trang (Zero Text-Wall)
- **Không đổ tường chữ trực tiếp ra giao diện:** Tránh liệt kê 4–8 gạch đầu dòng dài hay 2 cột tiểu sử dày đặc ngay trên mặt trang khiến người đọc bị ngợp, đặc biệt trên điện thoại.
- **Công thức hiển thị gọn cho từng Thẻ (Card):**
  - `Icon Flaticon / Badge` + **Tiêu đề ngắn gọn** + **tối đa 1 dòng tóm tắt (`<= 15–20 từ`)** + nút **`Xem chi tiết →`** (hoặc bấm trực tiếp toàn thẻ).
  - Các đoạn `section-lead` và mô tả Banner CTA chỉ giữ **1 câu súc tích** đánh thẳng vào lợi ích.
- **Áp dụng Progressive Disclosure (Hiển thị theo lớp) cho các khối giàu thông tin:**
  - **Khóa học:** 06 Điểm nghẽn (dạng chip tóm tắt + Pop-up đầy đủ), 06 Nhóm vai trò, Quy trình 04 bước, Thông tin tổ chức & chuẩn bị, **13 Học phần (ẩn danh sách 4 gạch đầu dòng vào Pop-up)**, 12 Sản phẩm đầu ra (nhấn mở ngay học phần tương ứng), Hồ sơ giảng viên 2 cột, Lưu ý minh bạch.
  - **Sản phẩm & Dịch vụ kinh doanh:** Vẫn bảo toàn **đủ 8 mục SEO & 7 vị trí từ khóa chính `[Từ khóa chính]⁽¹⁾..⁽⁷⁾`** trên mặt trang, đồng thời đưa phần diễn giải sâu (chi tiết hạng mục FAB Matrix, phạm vi từng gói Starter/Pro/Enterprise, checklist từng bước Quy trình, Case Study đầy đủ, điều khoản bảo hành & NDA) vào **Pop-up xem chi tiết** để trang vừa chuẩn SEO vừa thoáng mắt, dễ quét nhanh.

## 2. Chuẩn Kỹ Thuật Của Universal Detail Pop-up Modal (`#detail-popup-modal`)
1. **Bảo toàn 100% SEO & Đa Ngôn Ngữ (`VI` / `EN` / `中文`):**
   - Đặt nội dung chi tiết thật trong vùng `.popup-detail-source[hidden]` ngay bên trong section/card tương ứng.
   - Bộ máy `i18n.js` tự động dịch cả các node trong `.popup-detail-source`; khi mở Pop-up, JS lấy nguyên nội dung đã dịch (`src.innerHTML`) đưa vào thân Modal → **0 từ thiếu bản dịch (`MISSING=0`)** và **không mất từ khóa SEO**.
2. **Trải Nghiệm Tương Tác & WCAG 2.2 AA:**
   - Hiệu ứng mở/đóng mượt (`backdrop-filter: blur(10px)` + scale/fade), khóa cuộn nền (`body.is-modal-open`).
   - Hỗ trợ nút **`← Trước` / `Tiếp →`** (và phím mũi tên trái/phải) cho nhóm thẻ liên tiếp (13 Học phần, 6 Vai trò, Gói dịch vụ, Case Study); tự ẩn khu vực điều hướng (`.detail-modal-nav[hidden] { display: none !important; }`) với Pop-up đơn.
   - Đóng linh hoạt bằng nút `×`, bấm ra nền mờ, hoặc phím `ESC`; khôi phục tiêu điểm về nút vừa bấm.
   - Có sẵn nút CTA **`Đăng ký tư vấn ngay →`** ở chân Pop-up: tự đóng Modal và cuộn mượt thẳng xuống Form đăng ký `#form`.
3. **Chuẩn Tương Phản Light/Dark & Mobile `375px`:**
   - Mọi phần tử được nhân bản từ khối nền tối (như `.bottleneck-item`, `.bio-panel`, `.process-step`) vào trong `.detail-modal-body` bắt buộc gán màu nền/chữ tường minh theo biến `--color-surface-subtle` và `--color-foreground` để **tuyệt đối không xảy ra lỗi chữ trắng trên nền trắng** ở Light Mode.
   - Trên màn hình `<= 680px`, Pop-up tự chuyển dạng bottom-sheet cuộn mượt bên trong, `0px` tràn ngang (`scrollWidth <= 375`).

## 3. Checklist Verify-Loop Bắt Buộc Trước Khi Bàn Giao
- Chụp và mở đọc ảnh thật bằng `read_file` tối thiểu 4 trạng thái Pop-up:
  1. **Desktop Light** (Pop-up Học phần / Gói dịch vụ có nút `Trước/Tiếp`).
  2. **Desktop Dark** (Pop-up Hồ sơ / Chi tiết 2 cột — không dính nút `Trước/Tiếp` thừa).
  3. **Ngôn ngữ phụ (`EN` hoặc `中文`)** (Pop-up Điểm nghẽn / Chi tiết dịch đúng 100% và chữ tương phản rõ nét).
  4. **Mobile `375px`** (Cả khi đóng lẫn khi mở Pop-up đạt `0px` tràn ngang).
