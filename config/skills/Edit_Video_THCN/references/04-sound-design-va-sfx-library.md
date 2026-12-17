# Thiết Kế Âm Thanh (Sound Design), Thư Viện SFX & Nhạc Nền

---

## 1. Bản Đồ Gán Hiệu Ứng Âm Thanh Cho Chữ & Thẻ (Text SFX Mapping)

Bắt buộc mỗi lần chữ hoặc thẻ xuất hiện phải có hiệu ứng âm thanh kích hoạt đồng bộ tại đúng frame đầu tiên (`startFrame`):

| Loại Chữ / Thẻ Xuất Hiện | Tên Tệp SFX Đề Xuất | Đặc Điểm Âm Thanh | Ý Nghĩa Tâm Lý Thị Giác |
| :--- | :--- | :--- | :--- |
| **Caption ngắn / Subtitle** | `tap.wav` | Tiếng gõ nhẹ, đanh, sắc gọn (~0.08s) | Giúp tai theo dõi nhịp đọc của mắt, tăng tốc độ tiếp thu. |
| **Tiêu đề lớn / Pill Vàng** | `sweep.wav` / `pop.wav` | Tiếng nảy giòn tan, có âm bổng (~0.12s) | Thu hút sự chú ý vào từ khóa quan trọng nhất. |
| **Thẻ tính năng (Lưới 2x2)** | `ui-click.wav` / `tap.wav` | Tiếng click kỹ thuật số công nghệ | Tái hiện cảm giác bấm chọn trên màn hình cảm ứng. |
| **Từ khóa chốt / 5 Ngôi sao / CTA**| `bell-ding.wav` | Tiếng chuông/ting ngân vang trong trẻo (~0.4s) | Kích thích dopamine, tạo cảm giác thỏa mãn/thành tựu. |
| **Gạch chéo đỏ / Nêu lỗi sai** | `scratch.wav` / `buzzer.wav` | Tiếng quẹt khô khốc hoặc tiếng rè lỗi | Báo động não bộ người xem về hành vi sai cần dừng lại. |

---

## 2. Hiệu Ứng Âm Thanh Khi Chuyển Hình (Transition SFX)

Mỗi lần cắt cảnh sang hình ảnh/video B-roll mới hoặc thay đổi bố cục layout:
* **Tệp SFX chuẩn:** `deep-woosh.wav`, `sweep.wav`, `camera-shutter.wav`.
* **Cơ chế căn chỉnh thời gian (Audio Lead-in):**
  * Đặt điểm bắt đầu của SFX lùi về trước điểm cắt hình **2 frames** và kéo dài qua điểm cắt **4 frames**.
  * Quán tính âm thanh này giúp mắt người xem cảm thấy cú chuyển hình diễn ra tự nhiên, không bị giật hay khựng mắt.

---

## 3. Quy Chuẩn Xóa Tiếng Nền B-roll (100% Mute B-roll Audio)

> [!IMPORTANT]
> **Nguyên tắc bất biến:** Toàn bộ video B-roll (stock footage, quay màn hình, phỏng vấn minh họa) chỉ phục vụ **thị giác**. Âm thanh gốc của B-roll phải bị **triệt tiêu 100%**.

### Các nguồn gây ô nhiễm âm thanh cần loại trừ:
1. **Video Stock/Footage mạng:** Thường có tiếng ồn xe cộ, tiếng gõ phím thật, tiếng người xì xào trong văn phòng.
2. **Video quay màn hình thao tác:** Dễ dính tiếng thở, tiếng quạt tản nhiệt máy tính, tiếng click chuột lọc cọc.
3. **Nhạc trích xuất từ Video Template mẫu:** Rất nhiều mẫu template cũ có tiếng nói ngầm mờ nhạt của người làm template (ví dụ video mẫu nói tiếng Việt hoặc tiếng Anh nền). Cần loại bỏ hoàn toàn, không lấy BGM từ video template mẫu nếu chưa tách giọng sạch.

### Kỹ thuật triệt tiêu tiếng B-roll:
* **Cách 1: Strip audio bằng FFmpeg trước khi đưa vào project:**
  ```powershell
  ffmpeg -y -i "raw-broll.mp4" -an -c:v copy "clean-broll.mp4"
  ```
* **Cách 2: Khai báo rõ thuộc tính `muted` trong mã nguồn Remotion:**
  ```jsx
  <OffthreadVideo
    src={staticFile('broll/study-stock.mp4')}
    muted
    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
  />
  ```

---

## 4. Nhạc Nền Không Lời Sinh Động (Pure Instrumental BGM) & Auto-Ducking

### Tiêu chuẩn chọn nhạc nền:
* **Bắt buộc 100% KHÔNG LỜI (Pure Instrumental / No Vocals):**
  * Tuyệt đối không dùng nhạc có lời hát tiếng Việt, tiếng Anh hay bất kỳ ngôn ngữ nào.
  * Giọng hát hoặc tiếng nói ngầm sẽ đánh nhau trực tiếp với giọng nói của giảng viên/chủ kênh, làm não bộ người xem bị quá tải thính giác và lướt qua video.
* **Thể loại đề xuất (Upbeat & Modern):**
  * **Corporate Upbeat / Modern Tech Pop (115 – 128 BPM):** Giai điệu tươi vui, nảy số, tiếng synth trong trẻo, tiếng trống clap/kick dứt khoát. Rất phù hợp với video chuyên gia THCN, giáo dục, công nghệ, giải pháp số.
  * **Tech Lo-Fi Upbeat (105 – 115 BPM):** Nhịp điệu ấm áp, tập trung cao độ, phù hợp video chia sẻ kinh nghiệm, phân tích dài.
* **Kho tài nguyên gợi ý trong hệ thống:**
  * Thư mục chuẩn: `skills/ai-video-studio/assets/music/` (ví dụ: `corporate_upbeat.mp3`, `tech_upbeat.mp3`, `summer_energy.mp3`).

### Cấu hình âm lượng & Ducking chuẩn phát sóng (Broadcast Standards):

| Thành Phần Âm Thanh | Mức Volume Đề Xuất | Mức dB Tương Đương | Vai Trò & Cơ Chế |
| :--- | :--- | :--- | :--- |
| **Giọng nói (Voiceover)** | `0.95 – 1.00` | `-1.0 dB đến -0.5 dB Peak` | To, rõ nét, trong trẻo nhất, là tâm điểm của toàn bộ video. |
| **BGM khi đang nói thoại** | `0.10 – 0.13` | `-20 dB đến -24 dB` | **Auto-Ducking**: Tự động chìm xuống sâu bên dưới giọng nói để không che lấp phụ âm. |
| **BGM khoảng ngắt câu/chuyển cảnh** | `0.18 – 0.22` | `-16 dB đến -18 dB` | Nhẹ nhàng nhích lên để giữ không gian âm thanh luôn sống động. |
| **Hiệu ứng SFX (Tap/Pop/Ding)** | `0.50 – 0.80` | `-6 dB đến -3 dB` | Nổi bật sắc nét, tạo nhịp gõ mắt - tai cho người xem. |
| **Hiệu ứng SFX (Transition Woosh)** | `0.60 – 0.85` | `-4 dB đến -2 dB` | Đệm quán tính chuyển cảnh mượt mà. |

### Xử lý Fade-out kết thúc video:
Nhạc nền BGM bắt buộc được cắt hoặc loop vừa vặn thời lượng video và thêm hiệu ứng **Fade-Out 3 giây cuối**:
```powershell
# Ví dụ lệnh FFmpeg loop và fade-out nhạc nền
ffmpeg -y -stream_loop -1 -i "corporate_upbeat.mp3" -t 71.8 -af "afade=t=out:st=68.8:d=3" -c:a aac -b:a 192k "bgm_upbeat.m4a"
```

### Tiêu chuẩn nghiệm thu kiểm định âm thanh:
Chạy filter `volumedetect` của FFmpeg:
* **Mean volume:** `-23.0 dB` đến `-24.0 dB` (chuẩn EBU R128).
* **Max peak volume:** `-1.0 dB` đến `-0.5 dB`.
* **Clipping:** `histogram_0db: 0` (hoặc $\le 10$ samples, tuyệt đối không bị rè/vỡ tiếng).
