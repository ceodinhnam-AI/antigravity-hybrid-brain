# 03 - PageSpeed 90–100 Master Optimization Playbook (Mobile & Desktop)

## 1. Mục Tiêu Hiệu Năng Chuẩn Google Core Web Vitals 2026

| Chỉ Số | Đơn Vị Đo | Ngưỡng Tốt (Xanh) | Mục Tiêu Kỹ Thuật Audit_Website_2026 |
| :--- | :--- | :--- | :--- |
| **Performance Score** | Điểm (0–100) | $\ge 90$ | **Mobile: 90–95 / Desktop: 98–100** |
| **LCP (Largest Contentful Paint)** | Giây (s) | $\le 2.5\text{s}$ | **0.9\text{s} – 1.8\text{s}** |
| **FCP (First Contentful Paint)** | Giây (s) | $\le 1.8\text{s}$ | **0.6\text{s} – 0.9\text{s}** |
| **TBT (Total Blocking Time)** | Mili-giây (ms) | $\le 200\text{ms}$ | **0\text{ms} – 30\text{ms}** |
| **CLS (Cumulative Layout Shift)**| Điểm | $\le 0.1$ | **0.000 (Tuyệt đối không giật layout)** |
| **Accessibility Score** | Điểm (0–100) | $\ge 90$ | **90–100** |
| **Best Practices Score** | Điểm (0–100) | $\ge 90$ | **100** |
| **SEO Score** | Điểm (0–100) | $\ge 90$ | **100** |

---

## 2. Chiến Lược Đột Phá LCP (Largest Contentful Paint)

Phần tử LCP trên 95% website WordPress là **Hero Banner** hoặc **Slide đầu tiên** của trang chủ. Để đạt LCP < 1.8s trên mạng di động 4G giả lập:

### 2.1. Tối Ưu Định Dạng & Dung Lượng Ảnh Hero
- Chuyển đổi ảnh Hero sang **WebP** hoặc **AVIF**.
- Kích thước tối đa: Chiều rộng 1100–1200px (Desktop), 768px (Mobile).
- Dung lượng ảnh nén: $\le 60\text{ KB}$ (so với file PNG/JPG gốc thường nặng 1–5 MB).

### 2.2. Eager Preloading Trong `<head>`
Khai báo nạp trước ảnh LCP ngay trong thẻ `<head>` với mức ưu tiên cao nhất (`fetchpriority="high"`):
```html
<link rel="preload" as="image" fetchpriority="high"
      href="https://example.com/wp-content/uploads/hero.webp"
      imagesrcset="https://example.com/wp-content/uploads/hero.webp 1100w,
                   https://example.com/wp-content/uploads/hero-768x307.webp 768w"
      imagesizes="(max-width: 1020px) 100vw, 1020px"
      type="image/webp">
```

### 2.3. Hủy Lazy Loading Cho Riêng Ảnh Hero
Ảnh Hero nằm trong màn hình đầu tiên (Above The Fold) **bắt buộc không được lazy-load**. Nếu dùng theme Flatsome hoặc plugin cache:
- Xóa class `lazy-load` trên ảnh Hero.
- Chuyển `data-src` sang `src` thật ngay trong HTML.
- Thêm thuộc tính `fetchpriority="high"` và `decoding="sync"`.
- Các ảnh còn lại bên dưới chân trang (Below The Fold) đặt `loading="lazy"` và `decoding="async"`.

---

## 3. Chiến Lược Đạt TBT = 0ms (Delayed Script Runner)

Total Blocking Time cao là nguyên nhân số 1 khiến điểm Mobile bị đỏ (30–60 điểm). Lí do: Trình duyệt phải phân tích và thực thi hàng chục file JS nặng (jQuery, Facebook SDK, FontAwesome, Slider, Contact Form 7) trong lúc tải trang.

### 3.1. Phân Loại Script
1. **Script Đồng Bộ (Giữ Nguyên)**: Cấu hình inline (`window.wpcf7`, `flatsomeVars`, JSON-LD).
2. **Script Tải Hoãn (Defer)**: Các script UI nhẹ hỗ trợ bố cục.
3. **Script Trì Hoãn Tương Tác (Delay Execution)**: Toàn bộ script nặng được đổi sang `type="text/hvsg-delay"` và chỉ chạy khi người dùng bắt đầu chạm/cuộn/click hoặc sau 8.5 giây idle.

### 3.2. Mã Runner Tối Ưu Bằng JavaScript Thuần
```html
<script id="hvsg-delay-loader">
(function(){
  var executed = false;
  function triggerLoad(){
    if (executed) return;
    executed = true;
    var queue = Array.prototype.slice.call(document.querySelectorAll("script[type='text/hvsg-delay']"));
    function runNext(){
      if (!queue.length) return;
      var el = queue.shift();
      var s = document.createElement("script");
      var src = el.getAttribute("data-hvsg-src");
      if (el.id) s.id = el.id;
      if (el.crossOrigin) s.crossOrigin = el.crossOrigin;
      if (src) {
        s.src = src;
        s.async = false;
        s.onload = s.onerror = runNext;
        document.body.appendChild(s);
      } else {
        s.textContent = el.textContent;
        document.body.appendChild(s);
        runNext();
      }
    }
    runNext();
  }
  ["pointerdown","touchstart","mousemove","scroll","keydown"].forEach(function(ev){
    window.addEventListener(ev, triggerLoad, {once: true, passive: true});
  });
  setTimeout(triggerLoad, 8500);
})();
</script>
```

---

## 4. Chiến Lược Triệt Tiêu Render-Blocking CSS

1. **Non-blocking Stylesheet Tag**:
   Đổi các thẻ `<link rel="stylesheet">` của Google Fonts, Contact Form 7, Dashicons thành:
   ```html
   <link rel="stylesheet" href="..." media="print" onload="this.onload=null;this.media='all'">
   <noscript><link rel="stylesheet" href="..."></noscript>
   ```
2. **Font Display Swap**:
   Chống chớp giật chữ vô hình (FOIT) bằng cách ép `font-display: swap` cho Google Fonts (`&display=swap`) và tất cả icon font (FontAwesome, fl-icons):
   ```css
   @font-face {
     font-family: "fl-icons";
     font-display: swap;
     src: url(...) format("woff2");
   }
   ```

---

## 5. Triệt Tiêu CLS (Cumulative Layout Shift = 0)

1. Mọi thẻ `<img>` và `<svg>` phải có thuộc tính `width` và `height` rõ ràng.
2. Tránh chèn script tự động tính lại chiều cao (layout thrashing) như script đếm số (`count-up.js`) chạy ngay khi DOM ready.
3. Cố định kích thước các khối quảng cáo, nút gọi hotline nổi và khung chat trước khi nạp dữ liệu.

---

## 6. Khắc Phục Accessibility & Trải Nghiệm Mobile

1. **Khóa Zoom Viewport**: Xóa bỏ `maximum-scale=1` hoặc `user-scalable=no` trong thẻ meta viewport để người dùng khiếm thị có thể phóng to.
2. **Accessible Names**: Bổ sung `aria-label="Gọi Hotline..."`, `aria-label="Nhắn tin Zalo..."` cho tất cả các nút icon không có chữ.
3. **Độ Tương Phản Màu (WCAG 2.2 AA)**:
   - Chữ màu xám nhạt (`#777`, `#999`) trên nền trắng phải đổi sang xám đậm (`#4b5563` hoặc `#111827`).
   - Nút hotline / thanh toán phải có tỷ lệ tương phản $\ge 4.5:1$.
4. **Tránh Đè Phím Cảm Ứng Mobile**: Thu nhỏ icon nút liên hệ nổi trên điện thoại (`transform: scale(0.82)`), bố trí Hotline bên trái (`left: 4px`), Zalo/Messenger bên phải (`right: 6px`) để không bị che khuất nội dung.
