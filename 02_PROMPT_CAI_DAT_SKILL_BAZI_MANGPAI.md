# Prompt Cài Đặt Skill Bát Tự Manh Phái (`bat-tu-manh-phai` + `Zhenyi-bazi v2.0.2`)

Bạn chỉ cần copy nguyên khối **Prompt gửi cho AI Agent** bên dưới và đưa cho Agent (Antigravity, Claude Code, Codex, Gemini CLI, Cursor...) đang chạy trên máy cần cài đặt. Hỗ trợ cài trực tiếp từ GitHub (khuyên dùng, không cần giải nén) hoặc cài offline từ file nén dự phòng.

---

## Prompt Gửi Cho AI Agent (Copy-Paste Nguyên Văn)

```markdown
Hãy cài đặt trọn bộ skill **Bát Tự Manh Phái (`bat-tu-manh-phai`)** kèm động cơ **`Zhenyi-bazi v2.0.2`** lên máy hiện tại theo đúng quy trình sau:

### 1. Kiểm tra môi trường bắt buộc
- Kiểm tra `node -v` (yêu cầu **Node.js >= 20**, không cần `npm install` vì động cơ đã biên dịch sẵn `engine/dist/` và không dùng thư viện ngoài lúc chạy). Nếu chưa có Node.js >= 20, dừng lại và hướng dẫn tôi cài đặt.
- Kiểm tra `git --version` để ưu tiên cài trực tiếp từ GitHub (Cách 1).

### 2. Tải / đặt skill vào thư mục gốc chuẩn (Canonical Skill Directory)
- Xác định thư mục gốc chuẩn của user hiện tại:
  - Windows: `%USERPROFILE%\.agents\skills\bat-tu-manh-phai`
  - macOS / Linux: `~/.agents/skills/bat-tu-manh-phai`
- **Cách 1 (Khuyên dùng — Cài trực tiếp từ GitHub, không cần WinRAR):**
  ```bash
  git clone https://github.com/andyluu93/bat-tu-manh-phai.git "<canonical_dir>"
  ```
  *(Nếu `<canonical_dir>` đã tồn tại và là repo Git hợp lệ, kiểm tra trước xem có chỉnh sửa cá nhân nào không; nếu sạch thì chạy `git -C "<canonical_dir>" pull --ff-only`, tuyệt đối không chạy lệnh xóa hàng loạt.)*
- **Cách 2 (Dự phòng — Cài offline từ file nén nếu không có mạng/Git):**
  - Tìm công cụ giải nén (`WinRAR`/`UnRAR`/`7z` trên Windows hoặc `unrar`/`unar`/`bsdtar` trên macOS/Linux) và giải nén gói lưu trữ vào đúng `<canonical_dir>` sao cho `SKILL.md`, `agents/`, `references/`, `scripts/`, `engine/` nằm trực tiếp bên trong `<canonical_dir>`.

### 3. Cập nhật đường dẫn thực tế trong `SKILL.md`
- Mở `<canonical_dir>/SKILL.md`, thay placeholder `<skill_dir>` trong câu lệnh ví dụ bằng đường dẫn `<canonical_dir>` thực tế của user hiện tại (dùng dấu gạch chéo `/` để lệnh Node.js hoạt động thống nhất).

### 4. Đồng bộ skill thông minh sang các AI Agent đã cài trên máy (Không tạo thư mục rác)
- **Nếu là Windows**: Chạy script có sẵn:
  ```powershell
  powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.agents\skills\bat-tu-manh-phai\scripts\sync_agents.ps1"
  ```
  Script sẽ kiểm tra từng thư mục gốc của các Agent (`.gemini`, `.claude`, `.codex`, `.cursor`, `.dsh`, `.openclaw`, `.hermes`, `.lmstudio`, `.claw`, `.qwenpaw`): **chỉ tạo NTFS Junction cho các Agent thực sự đã cài trên máy** (tự động bao gồm `.gemini\config\skills` nếu có `.gemini`) và báo `SKIPPED_NOT_INSTALLED` cho các Agent chưa cài để không tạo thư mục rác trong `%USERPROFILE%`.
- **Nếu là macOS / Linux**: Chỉ tạo symlink `ln -sfn ~/.agents/skills/bat-tu-manh-phai <thu_muc_skills_cua_agent>/bat-tu-manh-phai` cho các Agent có thư mục cấu hình đã tồn tại trên máy (VD: `~/.gemini/config/skills`, `~/.gemini/skills`, `~/.claude/skills`, `~/.codex/skills`, `~/.cursor/skills`).

### 5. Kiểm thử xác nhận sau cài đặt
1. Kiểm tra đủ các thành phần cốt lõi:
   - `SKILL.md`
   - `agents/openai.yaml`
   - `references/01-bin-zhu-ti-yong.md` đến `08-ung-dung-doi-song-va-html.md`
   - `scripts/mangpai_paipan.js`, `scripts/vn_cities.json`, `scripts/sync_agents.ps1`
   - `engine/dist/api.js` và `engine/dist/core/LocalChartAdapter.js`
2. Chạy thử lệnh lập lá số xác định:
   ```bash
   node "<canonical_dir>/scripts/mangpai_paipan.js" --date "1990-06-15" --time "12:00" --gender nam --city "Hà Nội" --year 2026 --liuyue
   ```
3. Chạy bộ kiểm thử của động cơ (trong thư mục `<canonical_dir>/engine`, không cần cài dependencies):
   ```bash
   npm test
   ```
4. Báo cáo lại cho tôi: đường dẫn cài đặt thực tế, bảng trạng thái đồng bộ các Agent, kết quả chạy thử CLI và kết quả `npm test`.
```

---

## 6. Câu Lệnh Mẫu Dùng Ngay Sau Khi Cài

Sau khi cài xong, bạn có thể copy mẫu dưới đây, điền thông tin của mình và gửi cho AI Agent để nhận ngay báo cáo HTML đời sống dễ hiểu:

```markdown
Dùng skill bat-tu-manh-phai lập lá số và xuất cho tôi **Bản Đời Sống Dễ Hiểu dạng file HTML** (có nút "Xem căn cứ lá số", nền sáng dễ đọc kèm nút Chế độ Tối và nút In/Lưu PDF):
- Họ tên: [Tên của bạn]
- Ngày sinh (Dương lịch): [YYYY-MM-DD, ghi rõ nếu là Âm lịch]
- Giờ sinh: [HH:MM]
- Giới tính: [Nam / Nữ]
- Nơi sinh: [Tỉnh/Thành phố]
- Năm cần xem chi tiết 12 tháng: [2026]
- Hoàn cảnh hiện tại (tùy chọn): [Đang đi học / đi làm / quản lý / kinh doanh... và điều đang quan tâm nhất]
```

*(Nếu muốn bản luận học thuật chuyên sâu đầy đủ 14 mục theo Manh Phái, chỉ cần thêm dòng: "Xuất thêm Bản Học Thuật Chuyên Sâu 14 Mục".)*

---

## Thành Phần Trong Kho `bat-tu-manh-phai`

- `SKILL.md`: Hướng dẫn vận hành chuẩn Bát Tự Manh Phái (cấm tự nhẩm Can Chi, thuần Manh Phái 100%, hỗ trợ 2 chế độ báo cáo).
- `agents/openai.yaml`: Metadata giao diện & prompt mặc định cho Agent.
- `references/`: Trọn bộ 8 tài liệu tri thức chuyên sâu:
  1. `01-bin-zhu-ti-yong.md` — Tân–Chủ, Thể–Dụng, Liên Thể, Thập Thần ý hướng, Hư Thực & Căn Khí.
  2. `02-zuo-gong-structure.md` — Thứ tự nhập thủ 6 bước, Ngũ Đại Cấu Trúc Làm Công, Tặc–Bổ, Chính–Phản Cục.
  3. `03-xing-chong-chuan-mu.md` — Mộ vs Khố, Lục Xuyên, Hợp, Xung, Ám Hợp & Thần Sát.
  4. `04-xiangfa-encyclopedia.md` — Từ điển Tượng Pháp 4 Cung Vị, 10 Can, 12 Chi, 10 Thập Thần & Hoán Tượng.
  5. `05-domains-and-yingqi.md` — Luận 6 lĩnh vực & Hệ thống Ứng Kỳ (Đại vận 5 năm Can – 5 năm Chi, Lưu niên, Lưu nguyệt).
  6. `06-output-template-and-qa.md` — Khung báo cáo học thuật 14 mục & Checklist phản biện 10 điểm.
  7. `07-zhenyi-engine-guide.md` — Hướng dẫn đọc `mainline`, `roots`, `qishi`, `state_replay` từ động cơ Zhenyi.
  8. `08-ung-dung-doi-song-va-html.md` — Hướng dẫn viết Bản Đời Sống Dễ Hiểu (7 mảng thiết thực, cấu trúc 2 lớp có nút "Xem căn cứ lá số", màu sắc–không gian đúng cơ chế lá số) & quy chuẩn xuất HTML.
- `scripts/`:
  - `mangpai_paipan.js`: CLI lập lá số & phán bàn thuần tiếng Việt, tích hợp Chân Thái Dương Thời và `BlindJudgmentEngine`.
  - `vn_cities.json`: Bảng tọa độ/múi giờ 63 tỉnh/thành Việt Nam & các thành phố quốc tế.
  - `sync_agents.ps1`: Script tạo NTFS Junction thông minh chỉ cho các AI Agent đã cài trên Windows (non-destructive).
- `engine/`: Toàn bộ mã nguồn, bản build (`dist/`), dữ liệu (`src/data/`), tài liệu (`docs/`), UI tĩnh (`public/`), bản quyền (`LICENSE`, `THIRD_PARTY_NOTICES.md`) và bộ kiểm thử (`tests/`) của `Zhenyi-bazi v2.0.2`.
- `02_PROMPT_CAI_DAT_SKILL_BAZI_MANGPAI.md`: File hướng dẫn cài đặt & câu lệnh mẫu này.
