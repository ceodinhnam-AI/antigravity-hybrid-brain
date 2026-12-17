---
name: Edit_Video_THCN
description: "Dựng video ngắn THCN chuẩn Template 02: speed 1.2x, Snap Punch Zoom 150%-200% (2 in - 0.8s hold - 2 out), 70% B-roll video tắt tiếng (muted), nhạc nền không lời sinh động ducking -22dB, Big Bold Titles, font tiếng Việt chuẩn, Dynamic Fly-In/Out & SFX."
group: "Video & Sáng Tạo Đa Phương Tiện"
---

# Skill Edit_Video_THCN: Quy Trình Dựng Video Ngắn Chuẩn Template 02 (Thương Hiệu Cá Nhân)

<!-- JAVIS_TRIGGER_ARCHIVE_START -->
## Khi nào dùng (Triggers & Quy Tắc Tự Động Chọn Skill)

> **NGUYÊN TẮC TỰ ĐỘNG CHỌN SKILL (AUTO-SELECTION RULE):** Bất cứ khi nào người dùng cung cấp một Video thô (file `.mp4`, `.mov`, talking head người nói, video bài giảng, chia sẻ chuyên gia, review sản phẩm...) và yêu cầu edit/dựng video hoàn thiện (hoặc gọi `/Edit_Video_THCN`), AI **BẮT BUỘC TỰ ĐỘNG KÍCH HOẠT VÀ SỬ DỤNG NGAY SKILL NÀY** (`Edit_Video_THCN`) theo phong cách chuẩn **Video Template 02** (Modern Tech-SaaS Creator / Video Thương Hiệu Cá Nhân THCN đỉnh cao).
> TRIGGERS: "Edit_Video_THCN", "edit video thcn", "edit video thương hiệu cá nhân", "dựng video thương hiệu cá nhân", "Edit-Video_Tiktok", "edit video tiktok", "edit video reels", "dựng video tiktok", "dựng video reels", "edit video thô", "dựng kịch bản video", "template 02", "phong cách video template 02", "video giải thích dọc", "b-roll 70%", "b-roll 60%", "tăng tốc audio 1.2", "tiêu đề text lớn", "kinetic text", "chữ bay vào bay ra", "sfx cho chữ", "zoom 150%", "zoom 200%", "snap punch zoom".
<!-- JAVIS_TRIGGER_ARCHIVE_END -->

---

## 📌 7 QUY CHUẨN CỐT LÕI TỪ NGƯỜI DÙNG (CORE RULES)

1. **Chuẩn hóa Font tiếng Việt (Chống lỗi dấu 100%):** Tuyệt đối không để xảy ra hiện tượng nhảy font, vỡ glyph hoặc lệch dấu tiếng Việt. Bắt buộc nhúng Google Fonts Unicode hỗ trợ tiếng Việt toàn diện (*Plus Jakarta Sans*, *Be Vietnam Pro*), cấu hình `text-rendering: optimizeLegibility`.
2. **Tăng tốc giọng nói & hình ảnh lên 1.2x & Cú Snap Punch Zoom 150% – 200% Cực Mạnh:**
   * Giọng nói (Audio) tăng tốc lên **1.2x** bằng FFmpeg filter `atempo=1.2` (giữ nguyên cao độ / pitch-preserved), loại bỏ khoảng lặng chết, giúp nhịp video dồn dập, gãy gọn, giữ retention người xem cực cao.
   * Video người nói (Talking Head) cũng được scale tốc độ tương ứng **1.2x** (`setpts=PTS/1.2`) để khớp hoàn hảo từng cử động môi (lip-sync).
   * **Quy chuẩn Snap Punch Zoom 150% – 200% (Whiplash Camera Motion):**
     * **Chiều phóng vào (In-attack):** Rút gọn xuống đúng **2 khung hình (2 frames @ 30fps)** qua hàm `Easing.out(Easing.cubic)`.
     * **Khung cận giữ (Peak Hold):** Giữ khoảng **0.8 giây (~24 frames @ 30fps)** để cú nhấn thị giác nhìn cực kỳ rõ nét, người xem bắt trọn biểu cảm gương mặt và thông điệp đắt giá.
     * **Chiều trả khung (Out-recovery):** Rút gọn xuống đúng **2 khung hình (2 frames @ 30fps)** trả khung về tỷ lệ nền gần như tức thì (`Easing.in(Easing.cubic)`).
     * **Độ phóng đại:** Phóng cực mạnh từ **150% đến 200% (`1.50x – 2.00x`)** nhắm thẳng vào gương mặt/đôi mắt (`transformOrigin: '50% 36%'`) hoặc chi tiết phần mềm / hình ảnh B-roll.
3. **B-roll minh họa chiếm ~70% thời lượng, 100% là VIDEO CHUYỂN ĐỘNG & BẮT BUỘC XÓA SẠCH TIẾNG NỀN (100% Muted):**
   * Tỷ lệ B-roll chuyển động chiếm **~70% tổng thời lượng video** (Talking Head chỉ giữ ~30% ở hook mở đầu, các điểm chuyển ý then chốt và CTA cuối).
   * **Bắt buộc dùng Video Footage / Screen Recording chuyển động**, tuyệt đối không dùng ảnh tĩnh đơn điệu. Kết hợp nền cuộn mờ Z-Depth Blur và Mockup thiết bị (macOS Window, iPhone Dynamic Island).
   * **Xóa 100% tiếng nền / tạp âm B-roll:** Toàn bộ video B-roll chỉ làm nhiệm vụ thị giác minh họa. Bắt buộc strip audio (`ffmpeg -an`) hoặc đặt thuộc tính `muted` trong code Remotion (`<OffthreadVideo muted />`). Tuyệt đối không để tạp âm môi trường, tiếng ồn văn phòng hay giọng nói thừa của video B-roll lọt vào bản mix.
4. **Tiêu đề Text Kích Thước Lớn Nổi Bật (Big Bold Typography):**
   * Tiêu đề Hook / Keyword Pill: **`66px – 72px`** (Pill vàng chanh `#FFE600`, bo tròn 999px, padding rộng `16px 44px`, chữ in hoa đen đậm nét, bóng đổ 3D sâu).
   * Subtitle trên Pill: **`38px – 40px`** (Chữ trắng in hoa, letter-spacing 2.5 – 3px).
   * Header cụm B-roll: **`46px – 48px`**; Headline chính B-roll: **`60px – 64px`**.
   * Thẻ tính năng & pop-up tương tác: **`34px – 38px`** (rõ nét trên màn hình điện thoại).
5. **Nhạc nền KHÔNG LỜI sinh động (Pure Instrumental) & Auto-Ducking -22dB:**
   * **Bắt buộc chọn nhạc KHÔNG LỜI 100% (Pure Instrumental):** Thể loại tươi sáng, sinh động, hiện đại (Corporate Upbeat / Modern Tech / Tech Lo-fi Upbeat, tempo 115 – 128 BPM) mang nhịp điệu kích thích năng lượng và giữ chân người xem.
   * **CẤM TUYỆT ĐỐI nhạc có lời hát (vocal)** hoặc nhạc trích lẫn giọng nói thừa của các template cũ.
   * **Auto-Ducking chuẩn phát sóng:** Âm lượng BGM tự động hạ sâu xuống **-20dB đến -24dB** (volume 0.10 – 0.13) khi có giọng người nói để giọng thoại luôn nổi bật rõ ràng, và tự động nâng nhẹ khi ngắt câu.
6. **Thư viện âm thanh SFX đồng bộ từng khung hình (Sound Design):**
   * Mỗi lần chữ, tiêu đề, keyword pill hoặc thẻ tính năng xuất hiện, bắt buộc kích hoạt SFX (*tap.wav*, *bell-ding.wav*, *pop*).
   * Mỗi lần chuyển cảnh sang video B-roll mới hoặc thay đổi layout, bắt buộc đệm SFX chuyển cảnh (*deep-woosh.wav*, *sweep.wav*).
7. **Hệ thống chuyển động Bay Vào & Bay Ra động học (Dynamic Fly-In / Fly-Out System):**
   * **Văn bản & Tiêu đề / Pill:**
     * *Pha Bay Vào (Fly In - 7 frames):* Bắn vút từ dưới lên 110px kết hợp độ nảy đàn hồi (Overshoot Bounce `0.60 ➔ 1.08 ➔ 1.00`).
     * *Pha Bay Ra (Fly Out - 6 frames cuối):* Vút lên trên 90px thu nhỏ nhanh (`1.00 ➔ 0.75`), mờ dần dứt khoát.
   * **Thẻ tính năng & Card:** Bay chéo so le từ 2 bên (cột trái bay từ lề trái vào, cột phải bay từ lề phải vào) kết hợp micro pulse khi active.
   * **Khung Mockup Cửa Sổ & Smartphone:** Trượt vút từ dưới lên khi vào cảnh, bay vút lên khi kết thúc phân cảnh B-roll.
   * **Pop-up Nút Bấm CTA:** Bắn vút từ đáy màn hình lên kèm nhịp tim Heartbeat Pulse Zoom (`1.00 ➔ 1.05 ➔ 1.00`).

---

## 🗂️ BẢNG ĐIỀU PHỐI TÀI LIỆU CHUYÊN SÂU (`references/`)

| Hạng Mục Thực Thi | Tệp Tham Chiếu Chi Tiết | Nội Dung Cốt Lõi |
| :--- | :--- | :--- |
| **1. Tiếp Nhận & Nhắn Tin** | [`references/01-quy-trinh-nhan-tin-va-tiep-nhan.md`](./references/01-quy-trinh-nhan-tin-va-tiep-nhan.md) | Cách thẩm định đầu vào (video thô vs kịch bản), mẫu tin nhắn xác nhận, chốt timeline phân cảnh. |
| **2. B-roll 70% Video & Layout** | [`references/02-quy-chuan-hinh-anh-va-broll-60.md`](./references/02-quy-chuan-hinh-anh-va-broll-60.md) | Công thức 70% B-roll Video : 30% Talking Head, Mockup macOS/iPhone, nền Z-Depth Blur. |
| **3. Font & Big Kinetic Text** | [`references/03-typography-font-va-kinetic-text.md`](./references/03-typography-font-va-kinetic-text.md) | Font tiếng Việt chuẩn Unicode, bảng thông số Big Bold Titles (66px-72px), toán học Easing In/Out. |
| **4. Thiết Kế Âm Thanh & BGM** | [`references/04-sound-design-va-sfx-library.md`](./references/04-sound-design-va-sfx-library.md) | Xóa sạch tiếng nền B-roll, nhạc nền không lời sinh động (Corporate/Tech Upbeat), Ducking -22dB & bản đồ cue SFX. |
| **5. Mã Nguồn Remotion 1.2x** | [`references/05-remotion-code-template.md`](./references/05-remotion-code-template.md) | Project Remotion React hoàn chỉnh tích hợp tốc độ 1.2x, 70% video B-roll, Big Text và SFX. |
| **6. Case Study Thực Chiến** | [`references/06-case-study-ai-sinh-vien-1.2x.md`](./references/06-case-study-ai-sinh-vien-1.2x.md) | Đầy đủ kịch bản, phân cảnh, lệnh FFmpeg xử lý 1.2x và bài học kinh nghiệm từ video AI Sinh Viên. |

---

## 🚀 CHECKLIST 6 BƯỚC THỰC THI CHO AI AGENT KHI NHẬN VIỆC

```
[BƯỚC 1: TIẾP NHẬN & PHÂN LOẠI] ➔ [BƯỚC 2: TĂNG TỐC 1.2x & KHÓA THOẠI] ➔ [BƯỚC 3: DÀN B-ROLL VIDEO 70%]
         │                                                                             │
         ▼                                                                             ▼
[BƯỚC 6: XUẤT BẢN & BÀN GIAO] 🠔 [BƯỚC 5: THIẾT KẾ ÂM THANH SFX] 🠔 [BƯỚC 4: BIG KINETIC TEXT & FONT]
```

### Bước 1 — Tiếp Nhận & Phân Loại Đầu Vào
* **Nếu người dùng gửi Video Thô:** Trích xuất audio gốc, bóc tách timeline, tính toán thời lượng sau khi tăng tốc 1.2x ($T_{\text{mới}} = T_{\text{gốc}} / 1.2$). Kiểm tra tỷ lệ khung hình (chuẩn dọc 9:16 - 1080×1920 @ 30fps).
* **Nếu người dùng gửi Kịch bản:** Lập bảng cue phân cảnh (Storycard), phân bổ mốc thời gian ước tính, đánh dấu các đoạn phủ B-roll video (đạt đúng 70% thời lượng).

### Bước 2 — Tăng Tốc 1.2x & Khóa Nhịp Giọng Nói (A-Roll Lock)
* Trích xuất và tăng tốc giọng nói (pitch-preserved):
  ```powershell
  ffmpeg -y -i "input-voice.m4a" -filter:a "atempo=1.2" -c:a aac -b:a 192k "voice-1.2x.m4a"
  ```
* Tăng tốc video Talking Head tương ứng để đồng bộ lip-sync:
  ```powershell
  ffmpeg -y -i "input-talkinghead.mp4" -filter:v "setpts=PTS/1.2" -an -c:v libx264 -preset veryfast -crf 18 "talkinghead-1.2x.mp4"
  ```
* Xác định các điểm cần **Punch-in Zoom (110% – 115%)** tại các câu chuyển ý để che vết jump-cut và tăng nhịp điệu thị giác.

### Bước 3 — Dàn Dựng B-roll Video Chuyển Động & Xóa Sạch Tiếng Nền B-roll
* Lắp ghép các đoạn video footage thực tế (thao tác phần mềm, sinh viên học tập, bàn phím văn phòng, phỏng vấn tuyển dụng).
* **Quy chuẩn Xóa tiếng nền B-roll (100% Muted):**
  * Tách bỏ hoàn toàn âm thanh của file B-roll thô trước khi đưa vào project:
    ```powershell
    ffmpeg -y -i "raw-broll.mp4" -an -c:v copy "clean-broll.mp4"
    ```
  * Hoặc trong code Remotion, bắt buộc khai báo rõ thuộc tính `muted`:
    ```jsx
    <OffthreadVideo src={staticFile('broll/study-stock.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    ```
* Phân bổ tỷ lệ chuẩn:
  * **00.0s – 03.5s (3.5s):** Talking Head Hook mở màn.
  * **03.5s – 19.5s (16.0s - B-roll 1):** Mockup macOS Window chạy video + Lưới 4 thẻ tính năng.
  * **19.5s – 23.5s (4.0s):** Talking Head Chuyển hướng (Zoom 1.12x).
  * **23.5s – 39.5s (16.0s - B-roll 2):** Nền Dark Studio + Video văn phòng + Lưới 4 thẻ kỹ năng.
  * **39.5s – 43.5s (4.0s):** Talking Head Cảnh báo tư duy (Thanh prompt gạch đỏ Strikethrough).
  * **43.5s – 58.8s (15.3s - B-roll 3):** Smartphone iPhone Mockup chạy video + Lưới 4 thẻ ứng tuyển.
  * **58.8s – 67.6s (8.8s):** Talking Head Khóa học & CTA TikTok comment.
  *(Tổng B-roll: 47.3s / 67.6s = **70.0%** thời lượng).*

### Bước 4 — Dựng Tiêu Đề Text Lớn & Kiểm Tra Font Tiếng Việt
* Nhúng trực tiếp Google Fonts `Plus Jakarta Sans` & `Be Vietnam Pro`.
* Áp dụng bộ kích thước tiêu đề lớn (Big Bold Titles):
  * Keyword Pill: font `66px - 72px`, padding `16px 44px`, bo tròn 999px màu vàng `#FFE600`.
  * Sub-title: font `38px - 40px`, chữ trắng in hoa, bóng đổ đen.
  * Header B-roll: font `46px - 48px`; Headline B-roll: font `60px - 64px`.
* Áp dụng hiệu ứng động học Kinetic: Bay vào 7 frames (`cubic-out`), bay ra 6 frames (`cubic-in`).

### Bước 5 — Thiết Kế Âm Thanh Đa Tầng & Chèn Nhạc Nền Không Lời Sinh Động
* **Nhạc nền không lời sinh động (Pure Instrumental BGM):**
  * Lấy từ kho nhạc chuẩn: `skills/ai-video-studio/assets/music/` (ví dụ: `corporate_upbeat.mp3`, `tech_upbeat.mp3`...).
  * Cắt ghép/loop vừa đúng thời lượng video, thêm fade-out 3s cuối (`afade=t=out:st={duration-3}:d=3`).
  * Tuyệt đối không dùng nhạc có lời hát hoặc nhạc dính giọng đọc nền.
  * Cài đặt Auto-Ducking: Âm lượng BGM giảm xuống **-20dB đến -24dB** (volume 0.10 – 0.13) khi có giọng nói, giữ giọng nói thầy/cô ở mức âm lượng chính (volume 0.95 – 1.0).
* **SFX đồng bộ từng khung hình:**
  * Đặt 1 SFX (*tap.wav / pop / bell-ding.wav*) tại mỗi frame chữ hoặc thẻ xuất hiện / bật sáng viền vàng.
  * Đặt 1 Transition SFX (*deep-woosh.wav / sweep.wav*) tại mỗi điểm chuyển cảnh sang video B-roll mới.
* **Kiểm định âm lượng tổng thể:** Dùng filter `volumedetect` kiểm tra đạt chuẩn: Mean `-23 dB` đến `-24 dB`, Max Peak `-1.0 dB` đến `-0.5 dB`, không clipping (0 dB = 0 samples).

### Bước 6 — Kiểm Toán Nghiệm Thu & Xuất Bản Video
* Render bằng Remotion CLI:
  ```powershell
  remotion render sinh-vien.jsx AISinhVien "output.mp4" --concurrency=4 --image-format=jpeg --x264-preset=veryfast --crf=18 --audio-bitrate=192k
  ```
* Dùng `ffprobe` và chụp frames kiểm tra (Inspection Gate):
  * Độ phân giải đúng `1080 × 1920` (9:16), 30fps.
  * 100% không lỗi dấu tiếng Việt.
  * Tiêu đề to rõ, B-roll video mượt mà, âm thanh SFX khớp từng khung hình.

---

## ⚡ LƯU Ý KỸ THUẬT TRÁNH LỖI RENDER (ANTI-HANG & PERFORMANCE RULES)

1. **Bắt Buộc Kéo Dài / Loop Video B-Roll (`ffmpeg -stream_loop`):**
   * Trong Remotion, khi dùng `<OffthreadVideo>` cho B-roll trong một `<Sequence>`, độ dài của file video B-roll **bắt buộc phải dài hơn thời lượng Sequence**.
   * Nếu file B-roll ngắn hơn (ví dụ video 8.76s nhưng sequence dài 17.5s), Remotion sẽ yêu cầu Chromium trích xuất frame vượt quá thời lượng video, dẫn đến lỗi `delayRender() proxy timeout (28000ms)` và làm hỏng toàn bộ quá trình render.
   * *Giải pháp chuẩn:* Luôn kiểm tra và chạy `ffmpeg -y -stream_loop N -i "raw-broll.mp4" -c copy "loop-broll.mp4"` để kéo dài thời lượng B-roll lên 60s - 90s trước khi đưa vào code.
2. **Tối Ưu Hóa Bộ Lọc Làm Mờ Nền (`blur(8px - 10px)`):**
   * Tránh dùng CSS `filter: blur(>20px)` trên toàn màn hình video Full HD 1080x1920 lúc render bằng phần mềm (Software Chromium) vì thuật toán làm mờ 2D ngốn CPU cực lớn, làm tăng thời gian render lên 40 - 50 phút.
   * Nên dùng `blur(8px - 10px)` kết hợp với lớp phủ tối `rgba(18, 18, 20, 0.55)` để vừa đạt độ sâu trường ảnh (depth-of-field) sang trọng vừa render mượt mà, nhanh gấp nhiều lần.
