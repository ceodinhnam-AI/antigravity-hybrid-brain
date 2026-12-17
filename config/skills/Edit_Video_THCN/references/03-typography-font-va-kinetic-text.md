# Typography, Chuẩn Font Tiếng Việt & Chữ Động Học (Kinetic Text)

## 1. Chuẩn Hóa Font Tiếng Việt & Chống Nhảy Dấu Triệt Để

* **Yêu cầu bất biến:** Tuyệt đối không để xảy ra hiện tượng chữ có dấu bị to/nhỏ bất thường hoặc đổi sang font chữ khác (lỗi glyph fallback).
* **Bộ Font Tiêu Chuẩn (Google Fonts Tiếng Việt):**
  * **Lựa chọn 1 (Khuyên dùng):** `Plus Jakarta Sans` (Nét đậm 800 - 900 ExtraBold/Black, tỷ lệ hình học hiện đại, hiển thị dấu cực chuẩn trên mobile).
  * **Lựa chọn 2:** `Be Vietnam Pro` (Bộ font thiết kế chuyên biệt cho hệ ký tự và dấu tiếng Việt).
  * **Lựa chọn 3:** `Montserrat` (Cổ điển, nét vuông vắn mạnh mẽ).
* **Cách nhúng CSS bắt buộc trong trình dựng:**
  ```css
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800;900&family=Be+Vietnam+Pro:wght@700;800;900&display=swap');

  * {
    font-family: 'Plus Jakarta Sans', 'Be Vietnam Pro', -apple-system, sans-serif !important;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
  }
  ```

---

## 2. Phân Cấp Typography Chuẩn Big Bold Titles (The Upgraded 3-Tier Hierarchy)

Để video thu hút sự chú ý tức thì trên màn hình di động nhỏ, hệ thống font được nâng cấp lên kích thước lớn hơn:

```
┌────────────────────────────────────────────────────────────────────────┐
│  [CẤP 1: KEYWORD PILL & HOOK TITLE - SIÊU NỔI BẬT]                     │
│  Nền: Vàng Chanh (#FFE600) | Chữ: Đen Đậm (#000000)                    │
│  Cỡ chữ: 66px – 72px | Padding: 16px 44px | Border-radius: 999px (Pill)│
│  Bóng đổ 3D sâu: box-shadow: 0 14px 40px rgba(0,0,0,0.5)               │
│  Ví dụ: "GIA SƯ AI RIÊNG" / "XỬ LÝ VIỆC DOANH NGHIỆP"                  │
├────────────────────────────────────────────────────────────────────────┤
│  [CẤP 2: SUBTITLE TRÊN PILL & PHỤ ĐỀ ĐỌC CHÍNH]                        │
│  Chữ: Trắng (#FFFFFF) | Stroke mờ: 0 3px 12px rgba(0,0,0,0.9)         │
│  Cỡ chữ: 38px – 42px | Letter-spacing: 2.5px – 3px | In hoa toàn bộ   │
│  Ví dụ: "DÀNH CHO SINH VIÊN" / "KỸ NĂNG THỰC CHIẾN"                    │
├────────────────────────────────────────────────────────────────────────┤
│  [CẤP 3: HEADER B-ROLL & CARD LABELS TRONG THẺ KÍNH]                   │
│  Header cụm B-roll: 46px – 48px (Pill vàng)                            │
│  Tiêu đề trong thẻ: Trắng (#FFF, 32px - 34px)                          │
│  Mô tả trong thẻ: Vàng / Trắng mờ (22px - 24px)                        │
│  Thanh CTA Comment: 36px – 38px                                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Hiệu Ứng Chuyển Động Chữ & Hộp Box: Bay Vào & Bay Ra Động Học (Dynamic Fly-In & Fly-Out)

Mọi dòng chữ, hộp thông tin (box) và thẻ đều phải tuân thủ chu kỳ động học 3 giai đoạn mạnh mẽ, đàn hồi:

```
[PHA 1: BAY VÀO MẠNH (IN)]      [PHA 2: GIỮ ĐỌC (HOLD)]        [PHA 3: BAY RA VÚT CAO (OUT)]
  Thời lượng: 7 frames            Thời lượng: Theo câu nói        Thời lượng: 6 frames
  Bắn vút từ dưới lên             Đứng yên ổn định                Bắn vút lên trên
  Y: +110px -> 0px                Y: 0px                          Y: 0px -> -90px
  Scale Overshoot:                Scale: 1.0                      Scale: 1.00 -> 0.75
  0.60 -> 1.08 -> 1.00                                            Opacity: 1.0 -> 0.0
  Opacity: 0.0 -> 1.0             Opacity: 1.0                    Motion Blur trục Y
```

### Phương trình toán học Easing trong Remotion:
```jsx
// Tính toán tiến trình cho frame hiện tại
const inProgress = interpolate(current, [0, 7], [0, 1], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.out(Easing.cubic)
});

const outProgress = interpolate(current, [durationFrames - 6, durationFrames], [0, 1], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.in(Easing.cubic)
});

// Hợp nhất tọa độ chuyển động bay vào / bay ra đàn hồi
const translateY = inProgress < 1 ? (1 - inProgress) * 110 : -outProgress * 90;
const opacity = inProgress < 1 ? interpolate(inProgress, [0, 0.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : (1 - outProgress);
const scale = inProgress < 1
  ? interpolate(inProgress, [0, 0.7, 1], [0.60, 1.08, 1.00], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  : interpolate(outProgress, [0, 1], [1.00, 0.75], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
```

---

## 4. Hiệu Ứng Chữ Cuộn Slot-Machine (Kinetic Vertical Roll)
Khi đổi từ cụm từ cũ sang cụm từ mới mà không đổi bố cục màn hình:
1. **Dòng cũ rời đi:** $Y: 0 \rightarrow -100\%$, đồng thời áp dụng `filter: blur(0px 8px)` và `opacity: 1 -> 0`.
2. **Dòng mới xuất hiện:** $Y: +100\% \rightarrow 0$, `filter: blur(0px 8px) -> blur(0px 0px)` và `opacity: 0 -> 1`.
3. **Thời gian cuộn:** 7 - 9 frames (~0.23s - 0.30s), tạo cảm giác mượt mà và dứt khoát.
