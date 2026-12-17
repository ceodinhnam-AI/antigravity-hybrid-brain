# Kho Mẫu Cấu Trúc Flatsome UX Builder

## 1. Hero Banner sáng ảnh, ít chữ (`.hh-hero-clear`)
```text
[ux_slider hide_nav="false" nav_style="simple" auto_slide="true" timer="5500"]
[ux_banner height="560px" height__sm="420px" bg="MEDIA_ID" bg_size="cover" bg_overlay="rgba(0, 0, 0, 0.04)" bg_pos="50% 42%" class="hh-hero-clear"]
[text_box width="46" width__sm="92" width__md="64" position_x="5" position_x__sm="50" position_y="20" position_y__sm="0" text_align="left"]
<p style="color:#F6D889;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:6px;">NHÃN NỔI BẬT</p>
<h1 style="color:#ffffff;font-size:36px;line-height:1.15;margin-bottom:8px;">Tiêu đề chính ngắn gọn</h1>
<p style="color:#FAF0DE;font-size:14.5px;line-height:1.5;margin-bottom:14px;">Mô tả súc tích 1 dòng.</p>
[button text="Đăng ký ngay" color="alert" size="small" radius="10" link="#form-dang-ky"]
[button text="Xem chương trình" color="white" style="outline" size="small" radius="10" link="#chuong-trinh"]
[/text_box]
[/ux_banner]
[/ux_slider]
```

## 2. Khối Form 2 cột (Form trái + Địa chỉ & Google Maps phải)
```text
[row width="custom" v_align="stretch" class="hh-ts-form-row"]
[col span="7" span__sm="12" padding="28px 28px 28px 28px" bg_color="#FFFDF8" class="hh-card-box"]
[ux_text]
<h3 style="font-size:24px;color:#422307;margin-bottom:6px;">Đăng Ký Nhận Tư Vấn 1:1</h3>
[/ux_text]
[wpforms id="FORM_ID"]
[/col]
[col span="5" span__sm="12" padding="28px 28px 28px 28px" bg_color="#FFFDF8" class="hh-card-box"]
[ux_text]
<!-- Địa chỉ, Hotline, Email, Giờ làm việc + iframe Google Maps -->
[/ux_text]
[/col]
[/row]
```

## 3. Thư viện Video YouTube đồng bộ tự động
```text
[section bg_color="#FAF0DE" padding="56px"]
[row width="custom"]
[col span="12"]
[ux_text]
[hh_youtube_gallery channel_id="YOUTUBE_CHANNEL_ID" count="6"]
[/ux_text]
[/col]
[/row]
[/section]
```
