# RankMath SEO Writer (`rankmath-seo-writer`)

Bộ Skill **SEO Content Expert – Rank Math SEO** chuẩn hóa cho AI Agent (Antigravity, Claude Code, Cursor, Codex...), giúp chuyển đổi mọi chủ đề, từ khóa, nội dung thô hoặc tài liệu sản phẩm/dịch vụ thành bài viết chuẩn SEO hoàn chỉnh, hướng tới **90–100/100 điểm Rank Math SEO** trên WordPress.

---

## Tính năng nổi bật

- **Quy trình 9 bước khép kín:** Phân tích đầu vào → Nghiên cứu từ khóa & Search Intent → Xây dựng cấu trúc → Viết bài chuẩn SEO → Tối ưu 4 nhóm Rank Math (Basic, Additional, Title Readability, Content Readability) → Tối ưu E-E-A-T → Tối ưu hình ảnh WebP & Prompt AI → Tối ưu chuyển đổi (CRO) → Tự kiểm tra & sửa lỗi.
- **Đầu ra cố định 6 phần rõ ràng:**
  1. **Thông tin cấu hình SEO** (Bảng 13 trường: Primary/Secondary/Semantic Keywords, Search Intent, SEO Title, H1, Meta Description, Slug, Excerpt, Category, Tags, Schema Type).
  2. **Bài viết SEO hoàn chỉnh** (sẵn sàng copy/paste vào WordPress, không lẫn ghi chú kỹ thuật).
  3. **Bộ hình ảnh chuẩn SEO** (tên file không dấu `.webp`, ALT Text, Image Title, Caption, Tỷ lệ và Prompt tạo ảnh AI).
  4. **Hệ thống liên kết** (phân biệt Internal Link & External Link, đánh dấu rõ URL đề xuất cần bổ sung).
  5. **Bảng kiểm tra Rank Math SEO** (3 trạng thái: `Đạt` / `Cần bổ sung` / `Cần kiểm tra WordPress`).
  6. **Nguồn tham khảo** (tách riêng dữ liệu người dùng cung cấp và dữ liệu nghiên cứu bổ sung).
- **Chống bịa đặt (Zero Hallucination):** Không tự tạo Search Volume, Keyword Difficulty, số liệu nghiên cứu, URL nội bộ hoặc thông tin thương hiệu không có thật.
- **Hỗ trợ đẩy bản nháp WordPress an toàn:** Quy chuẩn xuất HTML sạch cho Gutenberg/Classic Editor và điền 4 meta key Rank Math (`rank_math_focus_keyword`, `rank_math_title`, `post_name`, `rank_math_description`).

---

## Cấu trúc thư mục

```text
rankmath-seo-writer/
├── SKILL.md                                           # File định nghĩa Skill chính
├── README.md                                          # Hướng dẫn cài đặt & sử dụng
├── LICENSE                                            # Giấy phép MIT
├── .gitignore
├── references/
│   ├── 01-rankmath-100-point-checklist.md             # 4 nhóm chấm điểm & 5 khung độ dài bài
│   ├── 02-cau-truc-bai-seo-va-schema-faq.md           # Mẫu 6 phần đầu ra & cấu trúc theo Intent
│   └── 03-xuat-va-dang-bai-wordpress-rankmath.md      # Chuẩn xuất HTML & đẩy Draft lên WordPress
└── scripts/
    └── validate_skill.py                              # Công cụ kiểm tra chuẩn SKILL.md
```

---

## Hướng dẫn cài đặt

### 1. Cài đặt cho Antigravity (Global Skill)
Clone hoặc copy toàn bộ thư mục `rankmath-seo-writer` vào thư mục skills toàn cục:

- **Windows (PowerShell):**
  ```powershell
  git clone https://github.com/ceodinhnam-AI/rankmath-seo-writer.git "$env:USERPROFILE\.gemini\config\skills\rankmath-seo-writer"
  ```
- **macOS / Linux:**
  ```bash
  git clone https://github.com/ceodinhnam-AI/rankmath-seo-writer.git ~/.gemini/config/skills/rankmath-seo-writer
  ```

### 2. Cài đặt theo từng dự án (Workspace Skill)
Clone vào thư mục `.agents/skills/` trong dự án của bạn:
```bash
git clone https://github.com/ceodinhnam-AI/rankmath-seo-writer.git .agents/skills/rankmath-seo-writer
```

---

## Hướng dẫn sử dụng

Chỉ cần gọi Skill hoặc gửi một trong các yêu cầu sau:
- *"Dùng skill `rankmath-seo-writer` viết bài SEO về [chủ đề / từ khóa]."*
- *"Viết bài chuẩn RankMath từ nội dung gợi ý sau: [dán nội dung thô / tài liệu]."*
- *"Viết bài SEO về [chủ đề] và tạo bản nháp lên WordPress kèm điền sẵn Rank Math SEO."*

### Kiểm tra tính hợp lệ của Skill (tùy chọn)
Chạy script kiểm tra cấu trúc YAML, encoding `UTF-8` không BOM, giới hạn độ dài `description <= 145` ký tự và liên kết `references/`:
```bash
python scripts/validate_skill.py
```

---

## Tài liệu tiêu chuẩn tham chiếu
- [Rank Math – Score 100 in Tests](https://rankmath.com/kb/score-100-in-tests/)
- [Google Search – Creating Helpful Content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google Search – SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search – Spam Policies](https://developers.google.com/search/docs/essentials/spam-policies)
