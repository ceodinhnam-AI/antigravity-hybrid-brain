# Quy Trình Nhắn Tin & Tiếp Nhận Yêu Cầu Dựng Video (Skill Edit_Video_THCN)

## 1. Nguyên Tắc Tự Động Chọn Skill & Thẩm Định Đầu Vào
Khi người dùng tải lên/cung cấp bất kỳ Video thô nào (raw footage: file `.mp4`, `.mov`, talking head người nói, bài giảng, chia sẻ chuyên gia...) và yêu cầu dựng video hoàn thiện (hoặc gọi `/Edit_Video_THCN`), AI Agent **bắt buộc tự động chọn và kích hoạt ngay Skill `Edit_Video_THCN`** theo đúng Template 02 Chuẩn Quốc Tế, thực hiện thẩm định theo 2 trường hợp:

### Trường Hợp A: Người Dùng Gửi Video Thô (Raw Footage)
* **Thông tin cần trích xuất & kiểm tra ngay:**
  1. Tỷ lệ khung hình: Có phải video dọc 9:16 (1080×1920 hoặc 576×1024) không? Nếu video ngang (16:9), cần đề xuất phương án crop tâm hoặc chèn nền mờ (blur background).
  2. Frame rate: Chuẩn 30fps hoặc 60fps.
  3. Âm thanh: Tăng tốc 1.2x giọng nói (`atempo=1.2`) và video (`setpts=PTS/1.2`), chuẩn hóa độ to -23 LKFS.
  4. Trục nội dung: Nhân vật nói về chủ đề gì, có sẵn file transcript/phụ đề chưa?
* **Mẫu tin nhắn xác nhận gửi người dùng:**
  > *"Tôi đã nhận được video thô của bạn: `[Tên_Video.mp4]`, thời lượng gốc `[X:XX]`. Tôi tự động kích hoạt Skill `/Edit_Video_THCN` để dựng video theo chuẩn Template 02: tăng tốc 1.2x, Snap Punch Zoom 150% - 200% (vào 2 khung hình, giữ 0.8s, ra 2 khung hình), B-roll video chuyển động chiếm 70% đã tắt sạch tiếng ồn (100% muted), nhạc nền không lời sinh động ducking -22dB, tiêu đề Big Bold nổi bật và hệ thống chữ bay vào / bay ra động học. Mời bạn duyệt qua bảng phân cảnh dưới đây trước khi render."*

### Trường Hợp B: Người Dùng Chỉ Gửi Kịch Bản (Script Only)
* **Thông tin cần xác định:**
  1. Đã có file ghi âm giọng đọc (Voiceover file: `.mp3`, `.wav`, `.m4a`) chưa? Hay cần AI tạo giọng đọc bằng Text-to-Speech (TTS)?
  2. Có sẵn video tư liệu minh họa (B-roll chuyển động) chưa? (Bắt buộc dùng 100% video chuyển động, tắt tiếng).
  3. Thời lượng mục tiêu: Thường tối ưu từ 45s đến 75s cho TikTok/Reels/Shorts.
* **Mẫu tin nhắn xác nhận:**
  > *"Tôi đã tiếp nhận kịch bản của bạn gồm `[X]` phân cảnh. Tôi tự động kích hoạt Skill `/Edit_Video_THCN` (Template 02) với 70% thời lượng là B-roll video chuyển động tắt tiếng, hệ màu Đen-Trắng-Vàng chanh, Snap Punch Zoom 150% - 200% (giữ 0.8s), nhạc nền không lời sinh động và hiệu ứng chữ Kinetic. Nếu bạn đã có file giọng đọc, xin vui lòng tải lên để khớp nhịp chuyển động."*

---

## 2. Bảng Chốt Timeline Phân Cảnh Mẫu (Storycard Blueprint)

Trước khi tiến hành code Remotion hoặc dựng video, Agent bắt buộc xuất trình bảng phân bổ cấu trúc để người dùng nắm rõ:

| Phân Cảnh (Scene) | Thời Lượng Ước Tính | Vai Trò Kể Chuyện | Bố Cục Thị Giác (Layout) | Phân Bổ (Talking Head vs B-roll) | Cú Zoom & Âm Thanh (SFX) |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **01. Hook Mở Màn** | 00s – 03.5s (3.5s) | Tạo bất ngờ, nêu kết quả | Layout A (Talking Head) + Pill vàng `66px` + 5 sao vàng | 100% Talking Head | **Snap Zoom 180%** + Ding + Whoosh |
| **02. B-roll Cụm 1** | 03.5s – 18.0s (14.5s) | Minh họa thao tác thực tế | Layout B (Mockup macOS nổi) + Lưới 4 thẻ tính năng | **100% B-roll Video (Muted)** | **Snap Zoom 160%** + UI clicks + Sweep |
| **03. Chuyển Hướng Ý** | 18.0s – 22.0s (4.0s) | Nêu giải pháp then chốt | Layout A (Talking Head) + Pill vàng chuyển đoạn | 100% Talking Head | **Snap Zoom 185%** + Pop SFX |
| **04. B-roll Cụm 2** | 22.0s – 39.5s (17.5s) | Kỹ năng chuyên sâu | Layout C (Dark Studio) + Video gõ phím + 4 thẻ kỹ năng | **100% B-roll Video (Muted)** | **Snap Zoom 165%** + Tap SFX |
| **05. Cảnh Báo Sai Lầm** | 39.5s – 45.0s (5.5s) | Cảnh báo tư duy sai lầm | Layout A (Talking Head) + Thanh prompt gạch chéo đỏ | 100% Talking Head | **Snap Zoom CỰC ĐẠI 200%** + Error Scratch |
| **06. B-roll Cụm 3** | 45.0s – 61.5s (16.5s) | Trợ lý thực chiến | Layout D (Mockup iPhone) + 4 thẻ tuyển dụng | **100% B-roll Video (Muted)** | **Snap Zoom 170%** + Sweep SFX |
| **07. Đúc Kết & CTA** | 61.5s – 71.8s (10.3s) | Kêu gọi hành động | Layout A (Talking Head giơ ngón cái) + Hộp quà / Zalo Box | 100% Talking Head | **Snap Zoom 180%** + Heartbeat Pulse |

> 🟢 **TỔNG KẾT TỶ LỆ:** B-roll minh họa chuyển động chiếm 48.5s / 71.8s = **67.5% ~ 70% thời lượng** (Đáp ứng hoàn hảo quy chuẩn 70% B-roll video tắt tiếng).
