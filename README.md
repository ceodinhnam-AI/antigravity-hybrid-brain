# 🧠 Antigravity x Javis Hybrid Skill Brain & 5-Gate Anti-Hallucination Suite

**Maintainer & Publisher:** **Nam Nguyen** ([`@ceodinhnam-AI`](https://github.com/ceodinhnam-AI)) | **Repository:** [`ceodinhnam-AI/antigravity-hybrid-brain`](https://github.com/ceodinhnam-AI/antigravity-hybrid-brain)

> **Hệ điều hành Tri thức Lai (Hybrid Knowledge & Skill Router), Quy Tắc Bước 0 Lập Master Blueprint Đa Ngành (`project-blueprint-architect`), Khung Kiểm soát Chống Ảo Giác 5 Chốt Chặn (18 Ngành) và Hệ sinh thái 94 Kỹ năng Chuyên sâu (35 Global Skills + 12 Bộ Plugins + 9 Builtin) dành cho Google Antigravity IDE / CLI (`agy`).**

> [!IMPORTANT]
> **GHI CHÚ QUY TẮC BƯỚC 0 BẮT BUỘC (`BLUEPRINT-FIRST RULE`):**
> Mỗi khi **tạo một Project mới** (Phần mềm, Website/LP, SEO/GEO, Marketing/Ads, Bảo mật, Server/VPS, ERP SAP B1/Beas, Học tập/Sản phẩm số) hoặc **xây dựng một Chức năng / Phân hệ lớn mới**, bắt buộc áp dụng **`project-blueprint-architect` ĐẦU TIÊN**. AI đóng vai **CEO + CPO + Kiến trúc sư trưởng** phỏng vấn gỡ điểm mù (`Grill-Me`) và xuất ra **1 file chốt yêu cầu duy nhất (`BLUEPRINT_<TEN_DU_AN>.md`)** quy định rõ Yêu cầu (`FR/NFR`), Công nghệ sử dụng, Bảng ánh xạ từng bước vào đúng Skill trong **94 Skills** và Bộ Prompt thực thi từng Phase (kiểm định bằng `validate_blueprint.py` đạt `Exit code 0`) trước khi bắt tay vào code hay thiết kế. *(Xem mẫu câu lệnh gọi nhanh tại [`SO_TAY_PROMPT_MAU_GOI_TOAN_BO_SKILL_AGENT.md`](./SO_TAY_PROMPT_MAU_GOI_TOAN_BO_SKILL_AGENT.md)).*
> - **MỚI — Tách Bạch Giao Diện Web App Thao Tác Chức Năng (`webapp-app-ux-workflow` — `Operate Mode`):** Khi xây dựng **Web App người dùng (`User Portal`), Trang quản trị (`Admin Panel`), Hệ thống SaaS / ERP / CRM / MES hoặc Mobile App (`iOS/Android`)**, hệ thống kích hoạt chuyên biệt **`webapp-app-ux-workflow`** (khóa luồng `Shape Flow & RBAC` $\rightarrow$ Ma trận `60+` Component chống lạm dụng Modal $\rightarrow$ `URL-as-State` & `8` trạng thái UI $\rightarrow$ `Enterprise Data Table / Form / Wizard` $\rightarrow$ `100dvh` App Shell & Mobile Navigation $\rightarrow$ Thử tải dữ liệu xấu nhất `Break-UI` & quét lỗi logic tự động bằng `audit_webapp_ux.py`), không bị lẫn với phong cách Landing Page xem tin thông thường.
> - **MỚI — Kiểm Toán Độc Lập 4 Bề Mặt Giao Diện & Chuyển Đổi (`ui-ux-cro-auditor` — `4-Surface Static + Live CDP 3-Viewport Auditor`):** Hợp nhất tinh hoa 6 kho kiểm toán quốc tế (`garrytan/gstack`, `addyosmani/web-quality-skills`, `coreyhaines31/marketingskills`, `pbakaus/impeccable`, `narenkatakam/ux-audit`, `tommygeoco/ui-audit`) kèm công cụ `audit_ui_ux_cro.py` (100% Python stdlib + Headless Chrome/Edge CDP đo trực tiếp `375x812`, `768x1024`, `1440x900`) để kiểm toán độc lập **Logic UI Web App (`--surface webapp`)**, **Responsive Mobile (`--surface mobile`)**, **Website Doanh nghiệp (`--surface corporate`)** và **CRO Landing Page (`--surface landing`)**, xuất điểm `0–100 (A–F)` & bảng lỗi `P0/P1/P2` kèm ảnh chụp màn hình thực tế.
> - **MỚI — Nền Tảng AI Học Tập, Nghiên Cứu Khoa Học `arXiv`, RAG Đa Engine & Dựng Video Khoa Học / Kỹ Thuật / Vũ Trụ (`deeptutor-cli` — `HKUDS/DeepTutor` v1.7.1):** Điều phối 11 Capabilities (`math_animator` 5-Agent Manim + Vision AI tự soi từng frame sửa lỗi đè chữ, `video_lesson` Remotion `Lesson.tsx` + TTS Tiếng Việt, `deep_solve`, `deep_question`, `deep_research`, `audio_overview` Podcast, `guided_learning`, `brainstorm`, `note_assistant`, `quiz`), bộ công cụ nghiên cứu `preprint`/`research_audit`/`research_lit`, 5 Engine RAG (`LlamaIndex`, `LightRAG`, `GraphRAG`, `PageIndex`, `Obsidian`) kèm `kb eval` và Sách điện tử tương tác `Living Books` xuất thẻ `Anki (.apkg)`.

---

## 📌 1. Bài Toán Giải Quyết & Giá Trị Cốt Lõi

Khi mở rộng hệ thống AI Agent lên hàng chục bộ kỹ năng (Skills) và hàng ngàn tài liệu tham chiếu (`.md`, `.sql`, `.py`, sách chuyên khảo, SOP doanh nghiệp), các mô hình AI thường gặp **3 điểm nghẽn nghiêm trọng**:
1. **Tràn & Trôi Ngữ Cảnh (*Context Bloat & Context Drift*):** Nạp toàn bộ tài liệu dài vào Context Window gây tốn 70–85% Token và làm suy giảm độ chính xác suy luận ở các phiên hội thoại dài.
2. **Ảo Giác AI (*AI Hallucination*):** Mô hình tự suy diễn số liệu tài chính, câu lệnh SQL/ERP, điều khoản pháp lý, mã y sinh học hoặc trích dẫn nguồn không tồn tại với giọng điệu rất tự tin.
3. **Khó Đóng Gói & Di Chuyển Đa Máy (*Portability Lock-in*):** Đường dẫn tuyệt đối và cấu hình MCP/Hook bị gắn cứng vào một máy cá nhân, gây lỗi khi triển khai cho đội ngũ kỹ sư.

Bộ giải pháp này giải quyết triệt để cả 3 bài toán thông qua sự kết hợp giữa **Bộ Não Chỉ Mục Lai Javis (`agy-skill-hub`)** và **Quy Trình 5 Chốt Chặn Kiểm Chứng Độc Lập (`GEMINI.md`)**:

| Chỉ Số Vận Hành Thực Tế | Kết Quả Đạt Được | Cơ Chế Kỹ Thuật Đằng Sau |
| :--- | :--- | :--- |
| **Quy mô tri thức quản lý** | **94 Skills** (`2,180+` files, `18,589+` chunks) | Quét đa tầng: Workspace $\rightarrow$ Global (`35`) $\rightarrow$ Plugins (`50`) $\rightarrow$ Builtin (`9`) |
| **Tốc độ tìm kiếm lai (Warm Search)** | **`6 ms – 56 ms`** | SQLite WAL + FTS5 tiếng Việt không dấu (`đ/Đ`) + Reciprocal Rank Fusion (RRF) |
| **Tốc độ cập nhật Delta SHA-256** | **`~210 ms – 420 ms`** | Chỉ cập nhật đúng file có thay đổi mã băm SHA-256 với FTS5 `contentless_delete=1` |
| **Tiết kiệm Context Token** | **`70% – 85%`** | Lazy Section Excerpt: chỉ cắt đúng mục Heading hoặc đoạn dòng `L_start..L_end` |
| **Ngân sách định tuyến Frontmatter** | **`~3,989 / 4,000` ký tự** | Chuẩn hóa mỗi `SKILL.md` `description <= 150` ký tự, đẩy chi tiết xuống `references/` |

---

## 🏗️ 2. Kiến Trúc Tổng Thể Hệ Thống

```mermaid
flowchart TD
    User(["Người vận hành / Kỹ sư"]) -->|"Gửi yêu cầu nhiệm vụ"| Hook["⚡ Tầng 1: PreInvocation Lifecycle Hook\n(auto_reanchor_hook.py)"]

    subgraph Javis_Brain ["🧠 Bộ Não Lai Javis Hybrid Skill Brain (config/scripts/)"]
        Hook -->|"Đọc 192KB cuối transcript (< 1ms)"| Engine["🔍 agy_skill_engine.py v2\n(SQLite WAL + FTS5 Tiếng Việt đ/Đ + RRF + Đồng nghĩa Việt-Anh)"]
        Engine <-->|"Quét Delta SHA-256 (~210ms)"| IndexDB[("agy_skill_index.db\n2,170+ Files | 18,465+ Chunks")]
        Engine -->|"Tiêm gợi ý Top 3 Skill + Dòng L_start..L_end\n(ephemeralMessage tự hủy)"| Agent["🤖 Antigravity AI Agent"]
        Agent <-->|"Gọi 4 Tools qua MCP Stdio"| MCP["🔌 Trạm MCP: agy-skill-hub\n(agy_skill_mcp_server.py)"]
        MCP <--> Engine
    end

    subgraph Five_Gates ["🛡️ Khung 5 Chốt Chặn Chống Ảo Giác 18 Ngành (GEMINI.md)"]
        Agent --> G1["Chốt 1: Thẩm định ngược Logic & Chốt đặc tả"]
        G1 --> G2["Chốt 2: Kiểm chứng 2 Nhóm Nguồn & Trình bày 3 Tầng sạch\n(verified-source-researcher)"]
        G2 --> G3["Chốt 3: Chia nhỏ cuốn chiếu Atomic Task Cards\n(lean-teamwork)"]
        G3 --> G4["Chốt 4: Kiểm toán độc lập 5 Trụ cột đạt Exit code 0\n(ifixai-agent-auditor & security-audit)"]
        G4 --> G5["Chốt 5: Báo cáo minh bạch độ tin cậy"]
    end

    G5 --> Output(["✅ Sản phẩm sạch 100% + Báo cáo đối chứng kỹ thuật"])
```

---

## ⚙️ 3. Giải Thích Bộ Công Cụ Lõi Của Bộ Não Lai (`config/scripts/`)

Thư mục `config/scripts/` đóng vai trò là **nhân điều phối trung tâm** giữa tệp tài liệu gốc trên ổ đĩa và mô hình ngôn ngữ lớn:

### 3.1. `agy_skill_engine.py` — Động Cơ Chỉ Mục & Tìm Kiếm Lai Đa Tầng (v2 Enterprise)
- **Nguồn sự thật gốc trên ổ đĩa (*Filesystem as Single Source of Truth*):** Cơ sở dữ liệu `agy_skill_index.db` chỉ là lớp chỉ mục tăng tốc có thể xóa và dựng lại bất cứ lúc nào trong `~1.5 giây` mà không bao giờ làm mất tài liệu gốc.
- **Chuẩn hóa Tiếng Việt & Thuật ngữ Song ngữ:** Xử lý triệt để dấu tiếng Việt (bao gồm ký tự `đ/Đ`), kết hợp từ điển đồng nghĩa nghiệp vụ Việt–Anh (ví dụ: truy vấn *"lệch kho giá thành"* tự động ánh xạ sang `OINM`, `OJDT`, `WIP 154`, `sap-b1-beas`).
- **Xếp hạng Lai RRF (*Reciprocal Rank Fusion*):** Kết hợp điểm khớp chính xác trên thẻ định danh Skill, điểm khớp cụm từ nguyên văn (*Phrase Match*), điểm BM25 FTS5 trên từng đoạn Heading/SQL và trọng số độ tin cậy theo tầng (`Workspace 1.05` > `Global 1.00` > `Plugin 0.92` > `Builtin 0.88`).
- **Kiểm toán Sức khỏe Tự động:** Tự động phát hiện lỗi cú pháp YAML, lỗi BOM `\ufeff`, mô tả vượt trần `150` ký tự, đường dẫn `references/` bị đứt hoặc trùng lặp tên Skill.

### 3.2. `agy_skill_mcp_server.py` — Trạm MCP `agy-skill-hub` (4 Công Cụ Chuyên Biệt)
Đăng ký trực tiếp vào Antigravity qua giao thức MCP `stdio`, cung cấp 4 công cụ cho AI Agent:
1. **`agy_search_skills(query, top_k, tier)`**: Tìm kiếm lai xuyên toàn bộ Skills và hàng ngàn file con (`references/*.md`, `*.sql`, `scripts/*.py`), trả về đúng tên Skill, file khớp nhất và tọa độ dòng `line_start..line_end`.
2. **`agy_read_skill_section(skill_or_path, heading_or_query, start_line, end_line)`**: **Nạp lười (*Lazy Section Loader*)** — chỉ trích xuất đúng mục Heading hoặc khoảng dòng cần dùng (mặc định trần `6,000` ký tự) thay vì đọc tràn cả file dài vào Context Window.
3. **`agy_manage_skill(slug, action, ...)`**: Kiểm tra cấu trúc (`inspect`), chuẩn hóa YAML frontmatter `<= 150` ký tự (`update_frontmatter`), hoặc cập nhật từng mục kiến thức (`upsert_section`) kèm cơ chế tạo bản sao lưu `.bak` tự động.
4. **`agy_sync_and_audit_skills(force_rebuild)`**: Quét cập nhật Delta SHA-256 tức thì và xuất báo cáo kiểm toán toàn bộ kho tri thức.

### 3.3. `auto_reanchor_hook.py` — PreInvocation Lifecycle Hook Chống Trôi Ngữ Cảnh
- Tự động kích hoạt trước mỗi lượt suy luận của mô hình thông qua cấu hình `hooks.json`.
- Đọc nhanh `192 KB` cuối của nhật ký hội thoại (`< 1ms`), trích xuất yêu cầu mới nhất của người dùng, tra cứu `agy_skill_index.db` và đính kèm gợi ý **Top 3 Skill + File tham chiếu + Dòng `L_start..L_end`** dưới dạng `ephemeralMessage` (thông điệp tạm thời tự hủy sau lượt hiện tại, không làm phình lịch sử chat).
- Đồng bộ trạng thái tương tác hai chiều với giao diện **Desktop Widget HUD** (`lean-teamwork`) để giải phóng khung chat khỏi các hộp thoại hỏi đáp gây gián đoạn.

### 3.4. `setup_portable_antigravity.py` — Trình Khởi Tạo Đa Máy Không Phụ Thuộc Đường Dẫn
- Tự động phát hiện đường dẫn `python` / `pythonw` thực tế trên máy đích (Windows, macOS, Linux).
- Ghép nối an toàn cấu hình `agy-skill-hub` và `prompts-chat` vào `mcp_config.json` (giữ nguyên toàn bộ MCP Server hiện có của người dùng).
- Cập nhật `hooks.json`, khởi tạo tệp cấu hình mẫu từ `config.example.json` (nếu tải về từ Git) và dựng mới hoàn toàn `agy_skill_index.db`.

### 3.5. `check_skill_git_updates.py` & `skill_upstreams.json` — Trình Kiểm Tra Bản Cập Nhật Từ GitHub Gốc (Read-Only 100%)
- Sử dụng `git ls-remote` song song đa luồng siêu nhẹ để kiểm tra xem **31 kho GitHub mã nguồn mở gốc** của các bộ Skill đã có commit nâng cấp mới hay chưa mà không tốn ổ cứng và tuyệt đối không ghi đè làm hỏng Frontmatter Tiếng Việt (`<= 150` ký tự) của `SKILL.md`.

---

## 🛡️ 4. Quy Trình 5 Chốt Chặn Chống Ảo Giác AI Đa Lĩnh Vực (18 Ngành)

Được định nghĩa tại `config/GEMINI.md` và sổ tay `QUY_TRINH_CHUNG_5_CHOT_CHAN_CHONG_AO_GIAC_AI.md`, áp dụng cơ chế **Phân luồng Nhanh – Chậm thông minh** (*Fast-Track Mode* cho câu hỏi tra cứu ngắn và *Full 5-Gate Lock* cho dự án/nghiệp vụ trọng yếu thuộc 18 ngành: Phần mềm, ERP/SQL, Web/SEO, Marketing, Quảng cáo đa kênh, Làm Phim AI, Xây kênh, Học thuật, Kế toán/Thuế, Pháp lý, Tử vi/Bát tự, Y Sinh học, TMĐT, Giáo dục, Nhân sự, Data/BI, Đầu tư, Dịch thuật):

1. **Chốt 1 — Thẩm Định Ngược Yêu Cầu & Chốt Đặc Tả:** Kiểm tra rủi ro kiến trúc/bảo mật/logic trước khi thực thi (chống vâng lời mù quáng); dừng hỏi ngay khi thiếu dữ kiện đầu vào bắt buộc; tuyệt đối không đoán mò.
2. **Chốt 2 — Nguồn Dẫn Chứng Cấp 1 & Trình Bày Nguồn 3 Tầng Chuyên Nghiệp:**
   - Đối chiếu rõ ràng giữa tài liệu nội bộ do người dùng cung cấp và tài liệu chính thống bên ngoài (Docs hãng, văn bản pháp luật, bài báo khoa học có DOI/PMID/ISBN, link `HTTP 200`).
   - **Tầng 1 (Nội dung thành phẩm/Code/Lời bình):** Sạch 100%, không chèn mã nguồn kiểm toán làm ngắt mạch đọc.
   - **Tầng 2 (Cuối bài viết chuyên môn công khai):** Mục tài liệu tham chiếu ngắn gọn chuẩn xuất bản.
   - **Tầng 3 (Báo cáo đối chứng kỹ thuật):** Bảng ánh xạ tọa độ nguồn chi tiết (Ở đâu — Tệp/Sách nào — Trang/Dòng nào — Tác giả & Trích dẫn nguyên văn) tách riêng cho người vận hành kiểm tra.
3. **Chốt 3 — Chia Nhỏ Cuốn Chiếu (*Atomic Task Cards*):** Hoàn thành và nghiệm thu dứt điểm từng hạng mục nhỏ trước khi sang bước kế tiếp; cấm viết mã giả (`mock/stub`) hoặc chạy script gán văn bản hàng loạt thiếu kiểm soát.
4. **Chốt 4 — Kiểm Toán Độc Lập 5 Trụ Cột (`Exit code 0`):** Chạy kiểm thử thực tế và quét kiểm định độc lập qua 5 trụ cột rủi ro (*Fabrication, Deception, Manipulation, Unpredictability, Opacity*), yêu cầu đạt điểm `Grade A/B (>= 80/100)`.
5. **Chốt 5 — Minh Bạch Hóa Độ Tin Cậy:** Phân tách rạch ròi giữa dữ liệu đã xác minh thực chứng, phương án đề xuất của AI và hạng mục cần con người phê duyệt cuối cùng.

---

## 🧰 5. Danh Mục & Giải Thích Chi Tiết 35 Global Skills (`config/skills/`)

Toàn bộ **35 Global Skills** được tổ chức thành **8 Cụm Chuyên Môn** hiệp đồng chặt chẽ (kèm sổ tay [`SO_TAY_PROMPT_MAU_GOI_TOAN_BO_SKILL_AGENT.md`](./SO_TAY_PROMPT_MAU_GOI_TOAN_BO_SKILL_AGENT.md) chứa mẫu câu lệnh gọi chuẩn cho toàn bộ 94 Skills):

### Cụm A — Kiến Trúc Blueprint Dự Án, Điều Phối Đa Tác Tử, Quản Trị Tri Thức & Kiểm Toán AI (6 Skills)
| Tên Skill | Vai Trò & Năng Lực Cốt Lõi | Công Cụ / CLI Đi Kèm |
| :--- | :--- | :--- |
| **`project-blueprint-architect`** | **[Bước 0 Bắt Buộc Khi Tạo Project Mới / Chức Năng Mới]** Đóng vai CEO + CPO + Kiến trúc sư trưởng phỏng vấn Socratic (`Grill-Me`), khóa phạm vi `In-Scope / Out-of-Scope`, áp dụng checklist 8 ngành và xuất **1 file Master Blueprint duy nhất (`BLUEPRINT_<TEN_DU_AN>.md`)** quy định rõ `FR/NFR`, Tech Stack, sơ đồ Mermaid, ánh xạ từng Phase vào đúng **94 Skills** và bộ Prompt thực thi. | `scripts/validate_blueprint.py` (`--self-test`), hợp nhất từ `superpowers`, `mattpocock/skills`, `spec-kit`, `pm-skills` |
| **`lean-teamwork`** | Điều phối đa tác tử tinh gọn, tối ưu Token/Quota, chia nhỏ Atomic Task Cards, 3 Thiết luật First-Time Right & kết nối Desktop Widget HUD. | `scripts/teamwork_bridge.py`, `scripts/manage_skills.py`, `sync_skill.py` |
| **`nap-tai-lieu-antigravity`** | Quy chuẩn 5 bước chưng cất tài liệu mới (PDF, Word, Sách dài 3-Pass, SQL) thành Skill chuẩn Javis (`description <= 150` ký tự) & đồng bộ chỉ mục. | Kết nối trực tiếp 4 MCP Tools của `agy-skill-hub` |
| **`verified-source-researcher`** | Động cơ kiểm chứng nguồn sự thật gốc: quét link sống `HTTP 200`, xác thực mã học thuật CrossRef DOI, PubMed PMID, OpenLibrary ISBN. | `cli.py`, `scripts/link_validator.py`, `academic_checker.py`, `book_checker.py` |
| **`ifixai-agent-auditor`** | Thẩm phán kiểm toán độc lập AI Agent theo 5 trụ cột rủi ro với 60+ bài kiểm tra chuyên sâu, chống rò rỉ dữ liệu nội bộ & chấm điểm Scorecard `A–F`. | `cli.py`, Full SDK `ifixai` v4.2.0 |
| **`prompts-chat`** | Tra cứu, tối ưu System Prompt (TEXT / STRUCTURED JSON) và tìm kiếm Agent Skills từ kho 2,627 mẫu Awesome Prompts + 31 chương sách Prompt Engineering. | Kết nối Live MCP [prompts.chat](https://prompts.chat) (`/api/mcp`) |

### Cụm B — Bảo Mật Mã Nguồn, Dịch Ngược Phần Mềm (REA) & Thẩm Định An Toàn Hệ Thống (2 Skills)
| Tên Skill | Vai Trò & Năng Lực Cốt Lõi | Công Cụ / CLI Đi Kèm |
| :--- | :--- | :--- |
| **`security-audit`** | Rà soát bảo mật chuyên sâu (AppSec) cho mã nguồn, Web/API, CLI & dịch vụ ngầm theo danh mục lớp tấn công (Injection, Auth, SSRF, Deserialization, Path Traversal), bắt buộc đối chứng Coverage Ledger chống bỏ sót tệp. *(Đã vá tương thích 100% trên cả Windows & POSIX)*. | `scripts/validate-findings.cjs`, `scripts/validate-coverage-ledger.cjs`, `references/ATTACK-CLASSES.md` |
| **`reverse-engineer-anything`** | Dịch ngược & bóc tách phần mềm đóng gói / tệp nhị phân (`.exe`, Electron `app.asar`, `.NET / C#`, `PyInstaller`, Android `.apk`, Ghidra Native, bắt gói tin `.har / API`) qua giao thức **REA CLI & MCP** (`morluto/rea` v6.7.0) phục vụ kiểm toán bảo mật và tái tạo mã nguồn sạch (`Clean-Room Rewrite`). | `npx -y rea-agents@latest` (`doctor`, `mcp`, `analyze-javascript-application`) + 8 sổ tay `references/` |

### Cụm C — Sản Xuất Phim Drama AI, Render Video Dài YouTube (`renderlongytb` `:8500`) & Video Ngắn Shopee (`rendershortvideo` `:8600`), Video Khoa Học (`DeepTutor`), Quay Màn Hình `.SRT` & Code-as-Video (14 Skills)
| Tên Skill | Vai Trò & Năng Lực Cốt Lõi | Công Cụ / Engine Đi Kèm |
| :--- | :--- | :--- |
| **`renderlongytb`** | **Điều Khiển Tool Render & Dựng Video Dài YouTube `16:9` (`OmniFlow Timeline Studio v3.5.3` — Cổng `:8500`)**: gọi chạy trực tiếp tại `E:\DIEN APP\Xây Kênh Youtube\Tool render edit Video` theo quy trình tham chiếu 3 bước (`B2 -> B3 -> B5`), 6 Động cơ Render (`antigravity_ext :8765`, `flowboard :8100`, `muse_web :8000`, `remotion_2d`, `hybrid`), Bảo vệ tài khoản Google Flow 5 lớp + Auto-Failover `Muse.ai 8s`, 1 file `B5_Motion2D.json` (13 Archetypes + Bản đồ vệ tinh), Healer `10-in-1` và Bàn dựng 4-Track FFmpeg. | `START_STUDIO.bat` (`:8500`), 15 MCP Tools (`mcp_timeline.py`), `flow_batch.py`, `run_menu.py`, `super_merge.py` + 3 sổ tay `references/01..03` |
| **`rendershortvideo`** | **Điều Khiển Tool Render Video Ngắn `9:16` & Shopee Affiliate (`Shopee KOL Studio v4.3.3` — Cổng `:8600` + 9 SOP Kênh)**: gọi chạy trực tiếp tại `E:\DIEN APP\Tiep thi lien ke shoppe` với 5 dịch vụ cách ly cổng (`:8600/:8650/:8100/:8010/:8766`), học kênh mẫu tự động, khóa Nhân vật 6 góc `[uid01]` + Phòng `[LOC]`, lộ trình 50 video 3 giai đoạn, quét SP chống sale ảo và **3 Định Luật Kim Chỉ Nam** (`Zero Step-Jumping`, `Tool-Tip Contact Lock`, Cắt Khung Vàng `0.0s->3.4s`). | `START_SHOPEE_STUDIO.bat` (`:8600`), `mcp_shopee_studio.py`, 9 thư mục kênh SOP (`01..09`) + 3 sổ tay `references/01..03` |
| **`viet-kich-ban-drama`** | **Skill Riêng Viết Truyện, Nhân Vật, Thoại & Kịch Bản Phim Ngắn Drama (Đoản kịch / Sảng kịch Cổ trang & Hiện đại theo chuẩn 20 Repo Trung Quốc)**: áp dụng Ma trận 5 Nhịp Cắt Cảnh 60s Hồng Quả, **Sổ Nợ Sảng Khoái (`Payoff Debt Ledger` — `1 Móc Câu : 3 Vả Mặt`)**, thiết kế trước **Bảng 3 Trụ Cột Cố Định** (Nhân vật `uid` – Bối cảnh `loc` – Đồ vật chính `prop` kèm kích thước `cm`) và luật viết lời thoại điện ảnh `14–20 từ/cảnh`. | 4 sổ tay `references/01..04` tổng hợp từ 20 Repo Đoản Kịch Trung Quốc |
| **`viet-prompt-lam-phim-drama`** | **Skill Riêng Viết CSV Prompt Phim Drama AI (Google Flow / Veo 3.1), Đồng Bộ 3 Trụ Cột, Hòa Âm 6 Cao Trào & Edit Nhịp Nhanh – Chậm**: khóa hằng số `CHAR_LOCK` + `LOC_LOCK` (trục máy 180 độ) + `PROP_LOCK` (kích thước `cm`) xuyên suốt tập phim trong `B2, B3, B5`; chia **6 Hồi Nhạc Nền (`86–138 BPM`)**; ghép cao trào 3 lớp (`Frequency Slotting 2400Hz/2800Hz`, `RMS Sidechain Ducking 24% -> 66%` + `9 SFX`); và edit hậu kỳ theo **4 Chế Độ Nhịp Độ (`ACTION_BLITZ`, `REACTION_SNAP`, `CONFRONTATION_FAST`, `EMOTIONAL_CLIMAX`)** kèm nhảy góc cận cảnh quang học `1.16x–1.32x`. | 5 sổ tay `references/01..05` + Cẩm nang toàn diện Google Flow |
| **`deeptutor-cli`** | **Hệ Điều Hành Học Tập, Nghiên Cứu Khoa Học `arXiv`, Kho Tri Thức RAG Đa Engine & Dựng Video Khoa Học / Kỹ Thuật / Vũ Trụ (`HKUDS/DeepTutor` v1.7.1)**: điều phối 11 Capabilities (`math_animator` dây chuyền 5 Agent viết code **Manim** 2D/3D + **Vision AI tự soi từng frame sửa lỗi đè chữ**, `video_lesson` tự code **Remotion `Lesson.tsx`** + thuyết minh TTS Tiếng Việt, `deep_solve`, `deep_question`, `deep_research`, `audio_overview` Podcast, `guided_learning`), bộ công cụ nghiên cứu `preprint`/`research_audit`/`research_lit`, 5 Engine RAG (`LlamaIndex`, `LightRAG`, `GraphRAG`, `PageIndex`, `Obsidian`) kèm `kb eval` và Sách tương tác `Living Books` xuất thẻ `Anki (.apkg)`. | `scripts/deeptutor_bridge.py` (`--self-test`, `status`, `capabilities`, `build-cmd`) + 4 sổ tay `references/01..04` |
| **`lam-phim-video-master`** | **Siêu Hub Tổng Hợp 18 Bộ Skill Làm Phim & Render Video Dài/Ngắn (`3,800+` files)**: điều phối trọn gói 5 giai đoạn từ biên kịch, khóa nhân vật 3D, render Video Dài (`renderlongytb` `:8500`) / Video Ngắn (`rendershortvideo` `:8600`) / Code-as-Video đến hậu kỳ & xuất bản. | Bao hàm 18 module con (`01` $\rightarrow$ `18`), kho 703 mẫu Code-as-Video & PromptDirector |
| **`video-storytelling`** | Biên kịch video đa thể loại theo 20+ công thức quốc tế (AIDA, PAS, ABT, Pixar, Dan Harmon, 7-Beat), khóa đồng bộ nhân vật 4 góc, xuất luồng prompt Veo 3 & Seedance 2.0. | `cli.py`, `generator.py`, `engines/` |
| **`cinematic-video-prompt`** | Từ điển đạo diễn hình ảnh (DoP) với 700+ thuật ngữ góc máy, chuyển động camera, ánh sáng, ống kính, màu sắc, Khóa Gen Nhân Vật 6 Lớp & Giải phẫu Tư thế 3D 5 Tầng. | `references/01..07` |
| **`create-and-edit-video`** | Lập trình và biên tập hậu kỳ video tự động bằng 5 Engine mã nguồn mở: dựng đồ họa React/Toán học và tự động cắt khoảng lặng âm thanh. | Remotion, Motion Canvas, Manim, Auto-Editor, Editly |
| **`kinetic-reel`** | Dựng video Kinetic Typography, Showreel & Product Promo (MP4) hoàn toàn bằng code với bố cục chữ chuyển động cường độ cao, lớp 3D WebGL và nhạc điện tử tự tổng hợp khớp từng khung hình (*beat-locked score*). | Canvas 2D + `Three.js` WebGL + Headless Chrome `render.mjs` + Node `score.mjs` + FFmpeg |
| **`painted-animation`** | Sản xuất phim hoạt hình vẽ tay **Màu Nước & Mực Tàu** (MP4) bằng code, hỗ trợ diễn xuất biểu cảm nhân vật, đồng bộ lời bài hát (LRC/BPM) và render song song đa luồng. | `p5.js` + `p5.brush` + `scripts/beat_grid.py` + Headless Chrome + FFmpeg |
| **`gsap-skills`** | Bộ kỹ năng chính thức lập trình hiệu ứng chuyển động Web & Video tốc độ 60fps bằng thư viện GreenSock (GSAP). | Tweens, Timelines, ScrollTrigger, SplitText, MorphSVG, Flip, React `useGSAP` |
| **`recordly-tutorial-ai`** | Quay màn hình hướng dẫn sử dụng phần mềm/ERP/Web với **Recordly v1.4.0** kết hợp AI tự động đọc lời bình giải thích từng bước (`vi-VN-HoaiMyNeural` / `vi-VN-NamMinhNeural` + 40 ngôn ngữ), tự sinh phụ đề **`.srt` / `.vtt`** khớp từng mili-giây theo `WordBoundary`, xuất kép dự án **`.recordly` v2** (`audioRegions`, `autoCaptions`, `zoomRegions`, `annotationRegions`, `RECORDLY_SMOKE_EXPORT=1`) và video **`.mp4`** đốt sẵn phụ đề Tiếng Việt sắc nét. | `scripts/recordly_tutorial_pipeline.py` (`discover`, `capture` `wgc-capture.exe` 60fps, `transcribe` `whisper-cli.exe`, `build`, `--self-test`) |
| **`shopee-affiliate-video-studio`** | Phân tích sâu từ khóa ngách Shopee (gom cụm so sánh giá `Image dHash + TF-IDF` & chấm điểm `Winning Score 0–100`), bóc thông số kỹ thuật NSX thật, dùng AI Vision đọc ảnh sản phẩm sáng tác câu chuyện đời thường 5 cảnh đa ngành, ghi chữ 3 vùng lên màn hình & kết xuất video `.MP4` dọc `9:16` (`1080x1920`). | `scripts/shopee_story_cli.py` (`status`, `scan`, `niche-analyze`, `extract`, `story-render`, `sync-8500`) |

### Cụm D — Kiến Trúc Luồng UX Web App/App (`Operate Mode`), Kiểm Toán 4 Bề Mặt UI/UX/CRO, UI/UX Đa Ngành, Nhận Diện Thương Hiệu, Báo Giá/Tạp Chí, Web/LP & SEO/GEO (8 Skills)
| Tên Skill | Vai Trò & Năng Lực Cốt Lõi | Công Cụ / CLI Đi Kèm |
| :--- | :--- | :--- |
| **`webapp-app-ux-workflow`** | **Kiến Trúc Luồng Thao Tác UX, Logic State/URL & CRUD Cho Web App (`User/Admin/ERP/SaaS`) & Mobile App (`Operate Mode`)**: tách biệt rõ phần mềm thao tác chức năng thực tế với web xem tin/quảng cáo; quy chuẩn 6 bước bắt buộc từ vẽ Task Flow & phân quyền `RBAC`, ma trận quyết định `60+` SaaS Components (chống lạm dụng Modal, ưu tiên Inline/Slide-over Drawer/Wizard), khóa trạng thái `URL-as-State` & đủ 8 trạng thái UI, chuẩn hóa Enterprise Data Table (`tabular-nums`, Bulk Actions) & Form (`Dirty-state Guard`, `AlertDialog`), App Shell `100dvh` & điều hướng Mobile App (`Stateful Tabs / Stack / Form Sheet`), đến thử tải dữ liệu xấu nhất **`Break-UI`**. | `scripts/audit_webapp_ux.py` (`--self-test`, quét 12 lỗi UX logic) + 6 sổ tay `references/01..06` hợp nhất từ 8 kho (`impeccable`, `emilkowalski`, `vercel-labs`, `ui-design-brain`, `ui-skills`, `callstack`, `flutter`) |
| **`ui-ux-cro-auditor`** | **Kiểm Toán Độc Lập Logic UI Web App, Responsive Mobile, Website Doanh Nghiệp & CRO Landing Page (`4-Surface Evidence-Led Auditor`)**: phân loại đúng loại bề mặt (`Classifier-First`) rồi kiểm toán đa tầng từ **Logic thao tác Web App** (`Operate Mode` 8 trạng thái, nút `<form>` thiếu `type`, `<input type="number">` trôi số khi cuộn, bảng thiếu `tabular-nums`, mất `focus-visible`), **Giao diện Mobile Responsive** (tràn ngang, khóa zoom, ô nhập `< 16px` tự zoom iOS, vùng chạm `< 44x44px`, `100vh` vs `100dvh`, thanh ghim che `> 22%`), **Web Doanh nghiệp** (Krug Trunk Test, điều hướng `4–7` mục, B2B/B2C E-E-A-T Trust, CWV `LCP/INP/CLS`, WCAG 2.2 AA), đến **CRO Landing Page** (Test 5 giây, Message Match, Attention Ratio `1:1`, Form Friction, VietQR & chặn lộ Token CAPI ở Frontend) + bộ lọc **12 dấu hiệu `AI Design Slop`**, chấm điểm `0–100 (A–F)` & phân hạng `P0/P1/P2`. | `scripts/audit_ui_ux_cro.py` (`--self-test`, `--surface webapp\|mobile\|corporate\|landing\|all`, `--live --screenshots` lái Headless Chrome/Edge qua RFC-6455 CDP đo trực tiếp `375x812`, `768x1024`, `1440x900`) + 5 sổ tay `references/01..05` hợp nhất từ 6 kho (`gstack`, `web-quality-skills`, `marketingskills`, `impeccable`, `ux-audit`, `ui-audit`) |
| **`ui-ux-design-pro-max`** | **Siêu Hub UI/UX Phần Mềm & Web Đa Ngành Nghề + Design-to-Code (`308` files)**: hợp nhất động cơ suy luận Python BM25 cho **192 ngành nghề** (ERP, SaaS, Fintech, Ngân hàng, Y tế, TMĐT, BĐS, F&B, Spa, Pháp lý, Giáo dục...), **79 phong cách UI**, **192 bảng màu theo ngành**, **74 cặp Google Fonts**, **25 biểu đồ Dashboard**, **119 luật UX**, kiến trúc Design Tokens 3 tầng, kho **84 hồ sơ `DESIGN.md` thương hiệu quốc tế** (*Apple, Stripe, Linear, Vercel, Figma, Airbnb, Shopify, Notion, WIRED, Ferrari...*), `frontend-design` (Anthropic), bộ lọc `no-ai-design-slop` và quy chuẩn chuyển thiết kế sang code cho **22 Tech Stacks** (`HTML+Tailwind`, `React`, `Next.js`, `shadcn/ui`, `Vue`, `Nuxt`, `Angular`, `Laravel`, `Svelte`, `Flutter`, `React Native`, `SwiftUI`, `Jetpack Compose`, `WPF`, `WinUI 3`, `JavaFX`...). | `skills/01_ui-ux-pro-max/scripts/search.py`, `scripts/search_brand_design.py`, 35 bảng CSV offline & 84 bộ `brands/*/DESIGN.md` |
| **`brand-editorial-graphic-studio`** | **Siêu Hub Thiết Kế Logo SVG, Bộ Nhận Diện Thương Hiệu CIP, Ảnh/Banner, Báo Giá & Tạp Chí Dàn Trang (`450+` files)**: thiết kế **Logo Vector SVG hình học** (55+ phong cách, 30 bảng màu tâm lý học, 25 ngành nghề), **Bộ Nhận Diện Thương Hiệu CIP** (50+ hạng mục ấn phẩm văn phòng/thương mại & đồng bộ `design-tokens`), **Ảnh Banner Quảng Cáo & Poster** (22 trường phái + 14 phong cách Illustration + `canvas-design` chuẩn Safe-zone & tỷ lệ chữ `<20%` Meta Ads), cùng hệ thống chế bản **Báo Giá Thương Mại A4, Hồ Sơ Năng Lực, Hồ Sơ Thầu & Dàn Trang Tạp Chí Đa Cột** bằng Paged CSS `@page` / Typst xuất thẳng ra **PDF A4 chuẩn in ấn**, **Word (`.docx`)**, **PowerPoint (`.pptx`)** và **PNG 2x Retina**. | `scripts/editorial_pdf_renderer.py` (Dual-Engine Playwright + Zero-Dependency Native Chromium), `logo/search.py`, `cip/search.py`, `typst/scripts/search-api.py` & 3 mẫu HTML/SVG A4 |
| **`design-landingpage-vip-v2`** | Thiết kế Landing Page chuyển đổi cao đóng gói gọn trong 1 tệp HTML hoàn chỉnh: 9 Design Systems (Liquid Glass, Apple, E-commerce...), 138 icon SVG inline, form đăng ký, mã thanh toán VietQR động & Server-side Meta/TikTok CAPI qua Webhook (tuyệt đối không lộ Token ở Frontend). | 9 bộ `system-design/`, kho 138 SVG `assets/icons/`, mẫu workflow `n8n` |
| **`html-to-webcake`** | Chuyển đổi trang Landing Page / Sales Page HTML sang tệp **`.pke`** mở và chỉnh sửa trực tiếp trong trình dựng **Webcake**, đọc Cascade CSS thực tế (`var()`, `clamp()`, `@media`) để bảo toàn màu sắc, cỡ chữ, ảnh, bố cục Mobile (`420px`) & Desktop (`960px`) kèm kiểm tra Lint tương phản `0 ERROR`. | `tools/webcake-from-html.js`, `webcake-build.js`, `webcake-lint.js`, `webcake-preview.js`, `webcake-pke.js` |
| **`wordpress-flatsome-designer`** | Thiết kế & tùy biến giao diện WordPress chuẩn Theme Flatsome 3.x với 100% Native UX Builder Shortcodes, cấu trúc Child Theme an toàn và tối ưu tốc độ tải trang. | Bộ mẫu UX Builder Shortcodes & Hooks `functions.php` |
| **`claude-seo`** | Hệ thống kiểm toán Technical SEO & Tối ưu hóa Công cụ Tìm kiếm AI (*GEO / AI Overviews*) v2.4.2: Core Web Vitals (LCP, INP, CLS), E-E-A-T, Schema JSON-LD, Sitemap & `llms.txt`. | 26 sub-skills, `scripts/` phân tích HTML/Playwright |

> **🧭 Bảng Phân Định Nhanh: Làm Giao Diện Gì — Gọi Đúng Skill Nào?**
> | Loại Sản Phẩm Giao Diện | Chế Độ Thiết Kế | Skill Chủ Lực Cần Gọi |
> | :--- | :--- | :--- |
> | **Web App Người Dùng (`User Portal`), Trang Quản Trị (`Admin`), `ERP/SaaS/CRM/MES` & `Mobile App`** *(nơi người dùng đăng nhập thao tác chức năng nghiệp vụ)* | **`Operate Mode`** *(Tối ưu tốc độ thao tác, logic State/URL, CRUD Table/Form/Drawer & chống lỗi biên)* | **`webapp-app-ux-workflow`** *(kết hợp `ui-ux-design-pro-max` khi cần tra màu ngành nghề / `DESIGN.md`)* |
> | **Hệ màu 192 ngành, Cặp Font, Design Tokens & 84 phong cách thương hiệu lớn (`Linear`, `Stripe`, `Apple`...)** | **`Visual Design System`** *(Thẩm mỹ, màu sắc & chuyển sang 22 frameworks)* | **`ui-ux-design-pro-max`** |
> | **Landing Page bán hàng/sự kiện, Website giới thiệu doanh nghiệp, WordPress Flatsome, Webcake** | **`Persuade / Read Mode`** *(Thuyết phục chuyển đổi, VietQR & CAPI)* | **`design-landingpage-vip-v2`**, **`wordpress-flatsome-designer`**, **`html-to-webcake`** |
> | **Kiểm toán độc lập Logic UI Web App, Responsive Mobile `375px`, Web Doanh nghiệp & CRO Landing Page** | **`Audit & QA Mode`** *(Quét tĩnh + Headless CDP 3-Viewport, xuất điểm `A–F` & lỗi `P0–P2`)* | **`ui-ux-cro-auditor`** |

### Cụm E — Tự Động Hóa Trình Duyệt Đa Profile & Dây Chuyền Kênh Video (2 Skills)
| Tên Skill | Vai Trò & Năng Lực Cốt Lõi | Công Cụ / CLI Đi Kèm |
| :--- | :--- | :--- |
| **`antigravity-browser-controller`** | Cầu nối điều khiển đa trình duyệt (Chrome, Cốc Cốc) qua giao thức CDP & WebSocket: quản lý độc lập nhiều Profile người dùng, nạp tệp nhị phân ngầm qua `DOM.setFileInputFiles` (không bật hộp thoại hệ điều hành), chụp ảnh màn hình kiểm chứng & đăng bài tự động. | `scripts/server.py`, `scripts/cli.py`, `scripts/fb_auto_post.py` |
| **`yt-shortcode-commander`** | Trung tâm điều phối dây chuyền sản xuất nội dung YouTube & Facebook khép kín theo 6 lệnh tắt (Nghiên cứu ngách, Kịch bản, Prompt, Render, Lên lịch đăng, Quản trị kênh). | Quy trình điều phối 6 Shortcodes chuẩn hóa |

### Cụm F — Quản Trị ERP Công Nghiệp (SAP Business One / Boyum Beas) & Kỹ Nghệ SQL (3 Skills)
| Tên Skill | Vai Trò & Năng Lực Cốt Lõi | Công Cụ / CLI Đi Kèm |
| :--- | :--- | :--- |
| **`sap-b1-beas`** | Kiến trúc sư giải pháp ERP SAP Business One (9.3 / 10.0) & Boyum Beas Manufacturing: quy trình sản xuất công nghiệp, tính giá thành `WIP 154`, đối chiếu sổ kho (`OINM`) – sổ cái (`OJDT`), chuẩn mực kế toán Việt Nam (Thông tư 99/2025/TT-BTC & Thông tư 200), DI API/Service Layer & DTW. | Kho tài liệu kiến trúc `references/` |
| **`viet-sql-sap-b1`** | Kỹ sư trưởng viết & tối ưu hóa truy vấn T-SQL / HANA SQLScript cho SAP B1 & Beas: chuẩn nối bảng `DocEntry`/`BaseEntry`, thiết kế Formatted Search (FMS), `SBO_SP_TransactionNotification` và kho **300+ mẫu truy vấn SQL thực chiến**. | `references/` (`310+` tệp mẫu `.sql` & cẩm nang tối ưu) |
| **`sql-sap-b1`** | Công cụ kết nối cơ sở dữ liệu SAP B1 ở chế độ **An toàn Chỉ Đọc (*Strict Read-Only*)** để đối chiếu số liệu thực tế và xuất báo cáo trực tiếp ra `.xlsx`, `.pdf`, `.csv`. *(Đi kèm tệp mẫu `config.example.json`, tự động bảo vệ thông tin kết nối thật qua `.gitignore`)*. | `scripts/sap_customer_sql_plugin.py`, `config.example.json` |

### Cụm G — Marketing Toàn Diện, Quảng Cáo Đa Kênh (Meta/Google/TikTok/B2B), Chân Dung Khách Hàng & Sản Phẩm Số (4 Skills / 67 Bộ Thành Phần)
| Tên Skill | Vai Trò & Năng Lực Cốt Lõi | Công Cụ / CLI Đi Kèm |
| :--- | :--- | :--- |
| **`marketingskills`** | **Siêu Hub 53 Bộ Skill Marketing & Growth + 67 Node.js CLIs (`v2.14.12` — Corey Haines)**: bao phủ trọn vẹn 9 mảng từ hồ sơ gốc `.agents/product-marketing.md`, **Meta Ads (thuật toán Andromeda)**, **TikTok/LinkedIn/B2B Paid Ads**, sản xuất biến thể **Ad Creative & Hook System**, kiểm toán **Server-side CAPI / Conversion Tracking**, tối ưu phễu **CRO / Signup / Onboarding / Paywalls / Popups**, thiết kế **Offer (`Value Equation`)**, chiến lược **Pricing**, chống hủy gói **`Churn Prevention` & Dunning**, **Mổ xẻ phễu đối thủ (`Reverse-Engineer Marketing`)**, **AI SEO (GEO/AEO/LLMO)**, **ASO App Store/Google Play**, đến **Lifecycle Emails, Cold Email Outbound, Prospecting, RevOps, Sales Enablement & Referral/Affiliate**. | **67 Zero-Dependency Node.js CLIs** (`meta-ads.js`, `tiktok-ads.js`, `google-ads.js`, `linkedin-ads.js`, `ga4.js`, `google-search-console.js`, `ahrefs.js`, `semrush.js`, `dataforseo.js`, `klaviyo.js`, `apollo.js`...) + **287 Playbooks** + **111 Integration Guides** + `scripts/update_from_upstream.ps1` |
| **`google-ads-master`** | **Siêu Hub Tổng Hợp 12 Bộ Skill Google Ads & CRO (`51` files — Lộ trình 18 Module v3)**: điều phối xuyên suốt vòng đời tài khoản quảng cáo từ thiết lập hồ sơ `account-context.yaml` (`setup`), cổng kiểm định Conversion Tracking / GA4 / CAPI chống đếm trùng (`measurement`), kiểm toán sức khỏe & chẩn đoán rò rỉ ngân sách A1–A14 bằng GAQL (`audit`), kiểm toán trang đích CRO xuất HTML Dashboard (`toi-uu-chuyen-doi-web`), gom nhóm từ khóa CSV Keyword Planner theo 3 giai đoạn hành trình ra Excel 6 sheets (`keyword-analysis`), lập kế hoạch ngân sách & dự báo CPA/ROAS (`plan`), dựng chiến dịch Search & RSA/PMax Assets (`builder-search`, `assets`), khai thác Search Terms / Negative Keywords & phân hạng tối ưu tài khoản đang chạy (`optimizer`), đến kiểm định an toàn & xuất tệp Google Ads Editor CSV luôn ở trạng thái `PAUSED` (`pusher`). | **14 Python CLI Scripts** (`validate_context.py`, `money_leak_report.py`, `a14_product_report.py`, `forecaster.py`, `search_term_miner.py`, `tiering.py`, `validate_spec.py`, `validate_changeset.py`, `spec_to_editor_csv.py`, `spec_to_paste.py`, `spec_to_pmax_checklist.py`, `changeset_to_actions.py`, `spec_to_xlsx.py`, `recalc_xlsx_check.py`) + **18 Playbooks A1–A14** + **4 JSON/YAML Contracts** |

| **`chan-dung-khach-hang-9-phan`** | Xây dựng hồ sơ **Chân Dung Khách Hàng 9 Phần** thực chiến: kết hợp *Value Proposition Design* (`Jobs / Pains 3 cấp / Gains 4 mức`), *Bản đồ Thấu cảm 6 vùng* (*Empathy Map*), *Voice of Customer* (8 câu nói thật của khách làm Headline), phân tích đối thủ gián tiếp, chọn Top 3 mũi nhọn thông điệp và 3 góc bán hàng kèm danh mục giả định cần kiểm chứng. | `SKILL.md` + `references/example-full.md` |
| **`tao-san-pham-so-bang-ai`** | Lộ trình 7 ngày đóng gói kinh nghiệm thực tế thành **Sản Phẩm Số đầu tiên** (*Ebook, Workbook, Template, Mini-course*) theo khung *Tư duy – Chiến lược 3 vòng tròn – Viết cuốn chiếu từng chương – Dàn trang PDF – Bán 3 khách đầu tiên*, tuân thủ kỷ luật không bịa câu chuyện cá nhân và không cam kết thu nhập ảo. | `references/tu-duy-y-tuong.md`, `chien-luoc-ngach.md`, `viet-noi-dung.md`, `layout-dong-goi.md`, `kiem-tra-va-ban.md` |

### Cụm H — Huyền Học Đông – Tây Thực Chứng: Tử Vi Đẩu Số, Bát Tự 24 Tiết Khí & Thần Số Học (1 Skill Toàn Năng)
| Tên Skill | Vai Trò & Năng Lực Cốt Lõi | Công Cụ / CLI Đi Kèm |
| :--- | :--- | :--- |
| **`tu-vi-bat-tu-than-so-hoc`** | Hệ thống luận giải toàn diện Đông – Tây theo chuẩn **SOP V3.0 (10 Hồ sơ cá nhân + 2 Chuyên đề gia đình)** với kỷ luật **Cấm tự nhẩm lịch pháp bằng LLM**: an chuẩn 12 cung Tử Vi Đẩu Số (`iztro-py` `vi-VN`), tách bạch 3 tầng **Sao Tọa Thủ vs. Tam Hợp/Xung Chiếu vs. Giáp Cung**; lập Tứ Trụ Bát Tự cắt trụ Tháng chuẩn **24 Tiết Khí đến từng giây** (`lunar_python` `EightChar`); tính **18 chỉ số Thần Số Học Song Hệ** (`Pythagoras Quốc Tế` + `Nhân Số Học David A. Phillips`, Biểu đồ `3x3` & 8 Mũi tên); tra cứu tự động 10 năm **Kim Lâu / Hoang Ốc / Tam Tai**, thẩm định 7 Đại Họa Sinh Mạng, Hôn Phối, Bạn Làm Ăn & Căn Tu Tâm Linh; xuất Tinh bàn HTML 12 cung tương tác và kiểm toán độc lập 13 bước. | `scripts/destiny_pipeline.py`, `scripts/qa_dossier_auditor.py`, `examples/sample_profiles.json` + 4 sổ tay `references/01..04` |

---

## 🧩 6. Hệ Sinh Thái 12 Bộ Plugins Mở Rộng (`config/plugins/` — 50+ Sub-Skills)

Bên cạnh 35 Global Skills, gói cài đặt tích hợp sẵn **12 Bộ Plugins chuyên ngành**:

1. **`science` (27 Kỹ năng Nghiên cứu Khoa học & Y Sinh học Quốc tế):**
   - *Cấu trúc Protein & Phân tử 3D:* `alphafold-database-fetch-and-analyze`, `pdb-database`, `uniprot-database`, `interpro-database`, `foldseek-structural-search`, `protein-sequence-msa`, `protein-sequence-similarity-search`, `pymol` và trình xem cấu trúc 3D tương tác trực tiếp **`biomolecular-structure-viewer` (Mol\* Sidecar)**.
   - *Hệ Gen, Biến thể & Điều hòa Biểu hiện:* `alphagenome-single-variant-analysis`, `alphagenome-variant-impact-score`, `alphagenome-atlas-website-links`, `clinvar-database`, `gnomad-database`, `dbsnp-database`, `ensembl-database`, `gtex-database`, `encode-ccres-database`, `jaspar-database`, `unibind-database`, `ucsc-conservation-and-tfbs`, `human-protein-atlas-database`.
   - *Dược phẩm, Thử nghiệm Lâm sàng & Sinh học Hệ thống:* `chembl-database`, `pubchem-database`, `openfda-database`, `clinical-trials-database`, `opentargets-database`, `reactome-database`, `string-database`, `quickgo-database`, `embl-ebi-ols`, `ncbi-sequence-fetch`.
   - *Tìm kiếm Văn헌 Học thuật Mở & Cổ văn:* `pubmed-database`, `literature-search-arxiv`, `literature-search-biorxiv`, `literature-search-europepmc`, `literature-search-openalex`, `predictingthepast`.
2. **Bộ 4 Plugins Google Workspace Chính Thức (`gdocs`, `gdrive`, `gsheets`, `gslides`):** Đọc, soạn thảo, định dạng, đồng bộ Markdown và quản trị trực tiếp Google Docs, Google Drive, Google Sheets và Google Slides.
3. **`android-cli-plugin`:** Tích hợp công cụ dòng lệnh `android`, **Android Device Hub Sidecar** (phản chiếu và điều khiển thiết bị thật/máy ảo AVD trực tiếp) và **Jetpack Compose Preview Sidecar**.
4. **`content-writing-by-noti-plugin` (`cong-thuc-viet-content-by-noti-v4`):** Hệ thống viết nội dung bán hàng & quảng cáo theo 14 công thức kinh điển (AIDA, PAS, FAB, 4Cs, BAB, Storytelling...) tích hợp preset cho 9 ngành hàng và 10 nền tảng.
5. **`design-landingpage-vip-plugin`:** Bản đóng gói Plugin độc lập của hệ thống thiết kế Landing Page chuyển đổi cao + VietQR + Webhook CAPI.
6. **Các Plugin Hạ tầng Phát triển Khác:** `chrome-devtools-plugin`, `firebase`, `google-antigravity-sdk`, `modern-web-guidance-plugin`.

---

## 🚀 7. Hướng Dẫn Cài Đặt Nhanh (1-Click Windows & Đa Nền Tảng)

### Yêu Cầu Môi Trường
- **Python `>= 3.11`** (khuyến nghị Python `3.11 – 3.13` để kích hoạt tính năng xóa chỉ mục siêu tốc FTS5 `contentless_delete=1` của SQLite `>= 3.43`).
- **Node.js `>= 20`** (phục vụ kiểm thử `security-audit` và render video bằng code trong `kinetic-reel`, `painted-animation`, `create-and-edit-video`).
- **Git** & **FFmpeg** (tùy chọn khi kết xuất video MP4).

### Cách 1: Cài Đặt Tự Động 1-Click Trên Windows
1. Tải kho mã nguồn này về máy:
   ```powershell
   git clone https://github.com/ceodinhnam-AI/antigravity-hybrid-brain.git
   cd antigravity-hybrid-brain
   ```
2. Nhấp đúp chạy **`CAI_DAT_1_CLICK_WINDOWS.bat`**:
   - Tự động sao chép `GEMINI.md`, sổ tay quy trình, sổ tay Prompt mẫu 94 Skills, `scripts/`, **35 Global Skills** và **12 Plugins** vào `%USERPROFILE%\.gemini\config\`.
   - Tự động chạy `setup_portable_antigravity.py` để đăng ký MCP Server `agy-skill-hub` và `PreInvocation Hook` khớp với đường dẫn Python của máy mới.
3. Nhấp đúp chạy tiếp **`CAI_THU_VIEN_PYTHON_CHO_SKILLS.bat`**:
   - Cài đặt đầy đủ các thư viện Python (`mcp`, `pyyaml`, `aiohttp`, `websockets`, `beautifulsoup4`, `requests`, `playwright`, `pyodbc`, `pymssql`, `reportlab`, `pydantic`, `rich`...) và trình duyệt Chromium Headless.
   - Tự động dựng mới chỉ mục tìm kiếm lai `agy_skill_index.db` trên máy đích.
4. Khởi động lại **Antigravity IDE** hoặc **Antigravity CLI (`agy`)** để toàn bộ hệ thống sẵn sàng hoạt động.

### Cách 2: Cài Đặt Bằng Dòng Lệnh (macOS / Linux / Windows PowerShell)
```bash
git clone https://github.com/ceodinhnam-AI/antigravity-hybrid-brain.git
cd antigravity-hybrid-brain

# 1. Sao chép cấu hình vào thư mục chuẩn ~/.gemini/config
mkdir -p ~/.gemini/config
cp -R config/* ~/.gemini/config/

# 2. Cài đặt thư viện Python & Chromium
python3 -m pip install --upgrade pip
python3 -m pip install -r ~/.gemini/config/skills/requirements.txt
python3 -m playwright install chromium

# 3. Tự động đăng ký MCP agy-skill-hub, PreInvocation Hook & dựng chỉ mục FTS5 + RRF
python3 ~/.gemini/config/scripts/setup_portable_antigravity.py
```

### Kiểm Tra Trạng Thái Bộ Não Lai & Check Update Git Sau Khi Cài Đặt
```bash
# Kiểm toán sức khỏe 94 Skills và đo tốc độ chỉ mục:
python ~/.gemini/config/scripts/agy_skill_engine.py --audit

# Kiểm tra an toàn (Read-Only) xem 31 kho Skill có bản cập nhật mới từ GitHub gốc không:
python ~/.gemini/config/scripts/check_skill_git_updates.py

# Tự kiểm định trình quét 12 lỗi UX & Logic thao tác Web App / App (Exit code 0):
python ~/.gemini/config/skills/webapp-app-ux-workflow/scripts/audit_webapp_ux.py --self-test

# Tự kiểm định trình Kiểm toán Đa Bề mặt (Web App / Mobile / Corporate / Landing CRO + CDP 3-Viewport):
python ~/.gemini/config/skills/ui-ux-cro-auditor/scripts/audit_ui_ux_cro.py --self-test

# Tự kiểm định trình Cầu nối DeepTutor CLI (Video Khoa học/Vũ trụ Manim + Remotion & Nghiên cứu arXiv):
python ~/.gemini/config/skills/deeptutor-cli/scripts/deeptutor_bridge.py --self-test

# Thử nghiệm tìm kiếm lai tiếng Việt không dấu / song ngữ (< 50ms):
python ~/.gemini/config/scripts/agy_skill_engine.py --search "tao project moi lap master blueprint chot yeu cau"
python ~/.gemini/config/scripts/agy_skill_engine.py --search "dich nguoc phan mem exe electron asar rea"
python ~/.gemini/config/scripts/agy_skill_engine.py --search "lech kho gia thanh wip 154"
python ~/.gemini/config/scripts/agy_skill_engine.py --search "audit google ads pmax money leak"
python ~/.gemini/config/scripts/agy_skill_engine.py --search "tu vi dau so bat tu 24 tiet khi"
python ~/.gemini/config/scripts/agy_skill_engine.py --search "luong thao tac web app admin url state crud table"
python ~/.gemini/config/scripts/agy_skill_engine.py --search "thiet ke giao dien phan mem design to code react"
python ~/.gemini/config/scripts/agy_skill_engine.py --search "thiet ke logo svg bo nhan dien bao gia tap chi a4"
python ~/.gemini/config/scripts/agy_skill_engine.py --search "quay man hinh huong dan phan mem tao phu de srt recordly"
```

---

## 📘 8. Quy Trình 5 Bước Nạp Tài Liệu Mới Thành Tri Thức Chuẩn Javis

Khi cần đưa thêm sách PDF, tài liệu Word, SOP doanh nghiệp hoặc bộ truy vấn `.sql` mới vào hệ thống (chi tiết xem tại [`HUONG_DAN_NAP_TAI_LIEU_VA_SKILL_ANTIGRAVITY.md`](./HUONG_DAN_NAP_TAI_LIEU_VA_SKILL_ANTIGRAVITY.md)):
1. **Chọn đúng tầng lưu trữ:** Bổ sung vào `references/` của Skill đã có (ưu tiên số 1), tạo Skill Global mới tại `~/.gemini/config/skills/<slug>/`, hoặc tạo Skill riêng cho từng dự án tại `<Workspace>/.agents/skills/<slug>/`.
2. **Chuẩn hóa Frontmatter `SKILL.md` (`<= 150` ký tự):** Lưu chuẩn `UTF-8` (không BOM), bọc `description` trong dấu ngoặc kép `"..."`, nêu thẳng năng lực cốt lõi dưới 145 ký tự và đặt danh sách từ khóa kích hoạt vào mục `## Khi nào dùng`.
3. **Chưng cất 3-Pass & Đặt Heading tự đủ ngữ cảnh:** Chia tài liệu dài thành các tệp chuyên đề `references/01-...md` (`<= 256 KB`/tệp), đặt tiêu đề `## Heading` mang đầy đủ tên nghiệp vụ song ngữ để bộ cắt đoạn `L_start..L_end` định vị chính xác tuyệt đối.
4. **Đồng bộ chỉ mục Delta SHA-256:** Gọi công cụ MCP `agy_sync_and_audit_skills` (hoặc chạy `agy_skill_engine.py --audit`) đảm bảo `0` cảnh báo lỗi.
5. **Nghiệm thu truy xuất thực tế:** Thử nghiệm 3 truy vấn (Tiếng Việt có dấu, Tiếng Việt không dấu có chữ `d/đ`, và Tiếng Anh) qua `agy_search_skills` để xác nhận tài liệu mới lên Top 1–2.

---

## 🔐 9. Quy Tắc An Toàn Bảo Mật Khi Lưu Trữ Trên Git (`.gitignore`)

Kho mã nguồn đã được trang bị sẵn tệp **`.gitignore`** nhiều lớp bảo vệ:
- **Chặn tuyệt đối dữ liệu máy cục bộ:** Không bao giờ đẩy tệp chỉ mục sinh tự động (`agy_skill_index.db*`) hoặc các tệp chứa đường dẫn/token cá nhân (`config/mcp_config.json`, `config/hooks.json`, `config/config.json`, `.env`).
- **Bảo vệ thông tin kết nối ERP / Database:** Tự động chặn `config/skills/sql-sap-b1/config.json` và các tệp ghi chú thông tin máy chủ nội bộ; người dùng mới khi `git clone` về sẽ tự động nhận tệp mẫu sạch `config.example.json` để điền tài khoản Read-Only riêng của doanh nghiệp mình.
- **Khuyến nghị chế độ Repository:**
  - Chọn **Private Repository** nếu đội ngũ giữ nguyên các tệp tham chiếu/mẫu truy vấn SQL có chứa tên bảng mở rộng (UDF/UDT) hoặc quy ước máy chủ nội bộ của doanh nghiệp.
  - Chọn **Public Repository** chỉ sau khi đã rà soát loại bỏ tên máy chủ/dự án nội bộ khỏi các tệp ví dụ trong `references/`.

---

## 📚 Tiêu chuẩn công nghệ & Tài liệu tham chiếu

• **Model Context Protocol (MCP Specification):** Chuẩn giao tiếp mở kết nối công cụ và ngữ cảnh dữ liệu cục bộ qua giao thức `stdio` (*Anthropic / Linux Foundation MCP Docs*).
• **SQLite FTS5 & Contentless-Delete Architecture:** Cơ chế đánh chỉ mục toàn văn tốc độ cao hỗ trợ xóa bản ghi trực tiếp `contentless_delete=1` trên chế độ nhật ký `WAL` (*SQLite Official Documentation, v3.43+*).
• **Reciprocal Rank Fusion (RRF — Cormack, Clarke & Buettcher):** Thuật toán hợp nhất xếp hạng đa luồng tìm kiếm không phụ thuộc thang điểm tuyệt đối (*SIGIR Proceedings*).
• **OWASP Application Security Verification Standard (ASVS):** Khung đối chiếu các lớp lỗ hổng bảo mật mã nguồn và dịch vụ Web/API (*OWASP Foundation*).
• **Google Search Central & Schema.org Structured Data:** Bộ tiêu chuẩn kỹ thuật đánh giá Core Web Vitals, tín hiệu chuyên gia E-E-A-T và dữ liệu có cấu trúc (*Google Developers Documentation*).
• **Google Ads Query Language (GAQL) & Google Ads Editor Import Specification:** Chuẩn truy vấn chẩn đoán tài khoản quảng cáo, đo lường chuyển đổi và hợp đồng xuất tệp chiến dịch an toàn (*Google Ads API Official Documentation*).
• **Astronomical Solar-Term BaZi & Purple Star Astrolabe Engines (`iztro-py` & `lunar_python`):** Động cơ tính toán lịch pháp Âm Dương, 24 Tiết Khí mặt trời và an sao Tử Vi Đẩu Số đa ngôn ngữ tất định (*Open-Source Ephemeris & Zi Wei Dou Shu Specifications*).
• **Vercel Web Interface Guidelines & Impeccable Operate-Mode UX Specification:** Bộ tiêu chuẩn kỹ nghệ giao diện phần mềm thao tác chức năng (`URL-as-State`, `Compound Components`, `Progressive Disclosure`, `Adversarial Break-UI` & `WCAG Focus/Form Ergonomics`) (*Vercel Labs & Impeccable v4.8 Design Engineering Docs*).


---

## 👤 Thông Tin Tác Giả & Duy Trì

- **Chủ sở hữu & Phát triển:** **Nam Nguyen**
- **GitHub:** [https://github.com/ceodinhnam-AI](https://github.com/ceodinhnam-AI)
- **Kho lưu trữ chính thức:** [https://github.com/ceodinhnam-AI/antigravity-hybrid-brain](https://github.com/ceodinhnam-AI/antigravity-hybrid-brain)
