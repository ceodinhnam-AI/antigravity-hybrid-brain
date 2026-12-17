# Case Study Thực Chiến: Dựng Video AI Sinh Viên (Tốc Độ 1.2x & 70% B-Roll Video)

Tài liệu này ghi lại toàn bộ quy trình thực chiến từ lúc tiếp nhận video thô `AI_sinh_vien.mp4` đến khi render hoàn chỉnh bản dựng chuẩn **Template 02** đạt các tiêu chí: tốc độ 1.2x, B-roll video chuyển động 70% thời lượng, tiêu đề text lớn và font tiếng Việt hoàn hảo.

---

## 1. Thông Số So Sánh Trước & Sau Khi Edit

| Tiêu Chí Kỹ Thuật | Video Thô Ban Đầu (`AI_sinh_vien.mp4`) | Video Hoàn Thiện (`AI-sinh-vien-Hoan-thien-1.2x-70Broll.mp4`) |
| :--- | :--- | :--- |
| **Thời lượng** | 81.15 giây (2434 frames @ 30fps) | **67.62 giây** (2029 frames @ 30fps - Rút ngắn nhờ tốc độ 1.2x) |
| **Tốc độ giọng nói** | 1.0x (Nhiều khoảng nghỉ, nhịp chậm) | **1.2x** (Filter `atempo=1.2` giữ nguyên cao độ, nhịp dồn dập) |
| **Tỷ lệ Talking Head** | 100% người nói đơn điệu | **30.0%** (20.3 giây - Chỉ xuất hiện ở Hook, Chuyển ý, CTA) |
| **Tỷ lệ B-roll** | 0% | **70.0%** (47.3 giây - 100% Video chuyển động) |
| **Typography** | Không có chữ | **Big Bold Titles (66px–72px)** + Kinetic In/Out + Pill vàng `#FFE600` |
| **Font tiếng Việt** | Không có | **Google Fonts `Plus Jakarta Sans` & `Be Vietnam Pro`**, 100% không lỗi dấu |
| **Âm thanh** | Chỉ có tiếng nói gốc mono | Giọng đọc stereo 192k + BGM Lo-fi ducking (-22dB) + SFX đồng bộ |

---

## 2. Kịch Bản & Bảng Phân Cảnh Chi Tiết (Storyboard 7 Cụm)

```
[00.0s - 03.5s] TALKING HEAD HOOK (3.5s) ──> Pill "GIA SƯ AI RIÊNG" + 5 sao vàng ★★★★★ (SFX bell-ding)
       │
       ▼
[03.5s - 19.5s] B-ROLL VIDEO CỤM 1 (16.0s) ──> Mockup macOS chạy video sinh viên học tập thư viện
                                              + 4 Thẻ tính năng (Tóm tắt, Sơ đồ, Đề thi, Giải thích chỗ khó)
       │
       ▼
[19.5s - 23.5s] TALKING HEAD CHUYỂN Ý (4.0s) ──> Zoom 1.12x + Pill "BƯỚC VÀO DOANH NGHIỆP"
       │
       ▼
[23.5s - 39.5s] B-ROLL VIDEO CỤM 2 (16.0s) ──> Dark Studio + Video gõ phím văn phòng tốc độ cao
                                              + 4 Thẻ kỹ năng (Excel, Email, Slide thuyết trình, Làm việc nhóm)
       │
       ▼
[39.5s - 43.5s] TALKING HEAD CẢNH BÁO (4.0s) ──> Khung chat prompt bị đường đỏ Strikethrough quét ngang
                                               + Pill "ĐỪNG DÙNG ĐỂ CHÉP BÀI!"
       │
       ▼
[43.5s - 58.8s] B-ROLL VIDEO CỤM 3 (15.3s) ──> Mockup iPhone viền cong chạy video phỏng vấn tuyển dụng
                                              + 4 Thẻ ứng tuyển (Đọc Job JD, Chuẩn CV ATS, Portfolio, Phỏng vấn)
       │
       ▼
[58.8s - 67.6s] TALKING HEAD CTA (8.8s) ────> Pill "CHINH PHỤC DOANH NGHIỆP" + 2 Thẻ Workshop 2 Buổi Online
                                              + Pop-up thanh comment TikTok kêu gọi tương tác
```

---

## 3. Các Lệnh Xử Lý FFmpeg Chuẩn Bị File

### Lệnh 1: Tăng tốc Audio lên 1.2x (Giữ nguyên cao độ)
```powershell
ffmpeg -y -i "sinh-vien-voice.m4a" -filter:a "atempo=1.2" -c:a aac -b:a 192k "public/sinh-vien-voice-1.2x.m4a"
```

### Lệnh 2: Tăng tốc Video Talking Head lên 1.2x (Khớp hoàn hảo lip-sync)
```powershell
ffmpeg -y -i "sinh-vien.mp4" -filter:v "setpts=PTS/1.2" -an -c:v libx264 -preset veryfast -crf 18 "public/sinh-vien-1.2x.mp4"
```

---

## 4. Lệnh Render Remotion Xuất Bản Hoàn Thiện

```powershell
cd "D:\AI AGENT\EDIT VIDEO\ban-dung-remotion"
.\node_modules\.bin\remotion.cmd render sinh-vien.jsx AISinhVien "../AI-sinh-vien-Hoan-thien-1.2x-70Broll.mp4" --concurrency=4 --image-format=jpeg --x264-preset=veryfast --crf=18 --audio-bitrate=192k
```

---

## 5. Các Lỗi Thường Gặp & Bài Học Rút Ra (Pitfalls & Solutions)

1. **Lỗi Remotion Crash khi đặt `<Sequence loop />` hoặc `<OffthreadVideo loop />`:**
   * *Nguyên nhân:* Remotion không chấp nhận prop boolean `loop` đơn thuần bên trong `<Sequence>`.
   * *Giải pháp:* Loại bỏ prop `loop`, đặt video phát tự nhiên trong phạm vi `durationInFrames`.
2. **Lỗi lệch hình và tiếng khi tăng tốc video:**
   * *Nguyên nhân:* Dùng `playbackRate` trên trình duyệt ảo của Remotion dễ gây giật lag và lệch tiếng ở các đoạn dài.
   * *Giải pháp:* Pre-render trước file `talkinghead-1.2x.mp4` và `voice-1.2x.m4a` bằng FFmpeg với `atempo=1.2` và `setpts=PTS/1.2`. Remotion chỉ việc load và render thẳng, tốc độ render tăng gấp 3 lần và mượt 100%.
3. **Lỗi tiêu đề text quá nhỏ trên điện thoại:**
   * *Nguyên nhân:* Màn hình thiết kế ngang hoặc canvas 1080p nhìn trên PC thấy vừa vặn, nhưng khi xem trên màn hình điện thoại 6.1 inch thì người xem không đọc kịp chữ.
   * *Giải pháp:* Luôn áp dụng chuẩn Big Bold Titles: Keyword Pill tối thiểu `66px`, Subtitle `38px`, padding bo tròn rộng rãi (`16px 44px`) và viền bóng đổ 3D sâu (`boxShadow: 0 14px 40px rgba(0,0,0,0.5)`).
4. **Lỗi Remotion `delayRender() proxy timeout (28000ms)` khi seek video B-roll:**
   * *Nguyên nhân:* File video B-roll ngắn hơn thời lượng của `<Sequence>` (ví dụ video 8.76s nhưng sequence dài 17.5s), Remotion yêu cầu proxy fetch frame ở giây thứ 17.46s dẫn đến treo không có frame trả về và crash toàn bộ lệnh render sau 28 giây.
   * *Giải pháp:* Luôn dùng `ffmpeg -y -stream_loop 4 -i "raw-broll.mp4" -c copy "loop-broll.mp4"` để kéo dài file B-roll lên 60s - 90s trước khi đưa vào project.
5. **Lỗi render quá chậm (40 - 50 phút) do CSS `filter: blur(>20px)` trên video 1080x1920:**
   * *Nguyên nhân:* Chromium phần mềm phải tính toán Gaussian blur 2D bán kính lớn cho hơn 2 triệu pixel mỗi frame.
   * *Giải pháp:* Đặt `blur(8px - 10px)` kèm lớp phủ tối `rgba(18, 18, 20, 0.55)` giúp video render nhanh gấp 5 - 10 lần mà vẫn giữ trọn chiều sâu không gian đa tầng (Z-Depth).
