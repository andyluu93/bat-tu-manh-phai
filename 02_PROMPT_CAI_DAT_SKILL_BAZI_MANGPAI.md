# Prompt Cài Đặt Skill Bát Tự Manh Phái (`bazi-mangpai` + `Zhenyi-bazi v2.0.2`)

Dùng file này kèm theo gói nén `01_bazi-mangpai-skill-package.rar`. Bạn chỉ cần copy nguyên khối **Prompt gửi cho AI Agent** bên dưới và đưa cho Agent (Antigravity, Claude Code, Codex, Gemini CLI, Cursor...) đang chạy trên máy cần cài đặt.

---

## Prompt Gửi Cho AI Agent (Copy-Paste Nguyên Văn)

```markdown
Hãy cài đặt trọn bộ skill **Bát Tự Manh Phái (`bazi-mangpai`)** kèm động cơ **`Zhenyi-bazi v2.0.2`** từ file nén `01_bazi-mangpai-skill-package.rar` (đang nằm cùng thư mục hoặc ở đường dẫn tôi cung cấp) lên máy hiện tại theo đúng quy trình sau:

### 1. Kiểm tra môi trường bắt buộc
- Kiểm tra `node -v` (yêu cầu **Node.js >= 20**, không cần `npm install` vì động cơ đã biên dịch sẵn `engine/dist/` và không dùng thư viện ngoài lúc chạy). Nếu chưa có Node.js >= 20, dừng lại và hướng dẫn tôi cài đặt.
- Kiểm tra công cụ giải nén `.rar` hiện có trên máy:
  - Windows: tìm `C:\Program Files\WinRAR\Rar.exe`, `UnRAR.exe`, `WinRAR.exe`, hoặc `7z`.
  - macOS / Linux: tìm `unrar`, `unar`, hoặc `bsdtar`.
  - Nếu máy chưa có công cụ giải nén `.rar`, dừng lại báo tôi cài WinRAR / 7-Zip / unrar.

### 2. Giải nén & đặt vào thư mục gốc chuẩn (Canonical Skill Directory)
- Xác định thư mục gốc chuẩn của user hiện tại:
  - Windows: `%USERPROFILE%\.agents\skills\bazi-mangpai`
  - macOS / Linux: `~/.agents/skills/bazi-mangpai`
- Giải nén `01_bazi-mangpai-skill-package.rar` sao cho toàn bộ thư mục `bazi-mangpai\` (gồm `SKILL.md`, `agents/`, `references/`, `scripts/`, `engine/`) nằm đúng tại đường dẫn gốc chuẩn ở trên.
- Nếu thư mục đích đã tồn tại, hãy kiểm tra trước xem có chỉnh sửa cá nhân nào không rồi mới cập nhật, tuyệt đối không chạy lệnh xóa hàng loạt.

### 3. Cập nhật đường dẫn tuyệt đối trong `SKILL.md`
- Mở `<canonical_dir>/SKILL.md`, tìm mọi chỗ ghi đường dẫn cứng `C:/Users/Admin/.agents/skills/bazi-mangpai` và thay bằng đường dẫn `<canonical_dir>` thực tế của user hiện tại (dùng dấu gạch chéo `/` để lệnh Node.js hoạt động thống nhất).

### 4. Đồng bộ skill sang các AI Agent trên máy (Không ghi đè phá hủy)
- **Nếu là Windows**: Chạy script có sẵn:
  ```powershell
  powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.agents\skills\bazi-mangpai\scripts\sync_agents.ps1"
  ```
  Script sẽ tạo NTFS Junctions từ thư mục gốc chuẩn tới các Agent như Antigravity (`.gemini\config\skills\bazi-mangpai`), Gemini CLI (`.gemini\skills\bazi-mangpai`), Claude Code (`.claude\skills\bazi-mangpai`), Codex (`.codex\skills\bazi-mangpai`), Cursor (`.cursor\skills\bazi-mangpai`), v.v.
- **Nếu là macOS / Linux**: Tạo symlink `ln -sfn ~/.agents/skills/bazi-mangpai <thu_muc_skills_cua_agent>/bazi-mangpai` cho các Agent đang dùng (Antigravity `~/.gemini/config/skills`, Gemini CLI `~/.gemini/skills`, Claude Code `~/.claude/skills`, Codex `~/.codex/skills`, Cursor `~/.cursor/skills`).

### 5. Kiểm thử xác nhận sau cài đặt
1. Kiểm tra đủ các thành phần cốt lõi:
   - `SKILL.md`
   - `agents/openai.yaml`
   - `references/01-bin-zhu-ti-yong.md` đến `07-zhenyi-engine-guide.md`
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

## Thành Phần Đã Đóng Gói Trong `01_bazi-mangpai-skill-package.rar`

- `bazi-mangpai/SKILL.md`: Hướng dẫn vận hành chuẩn Bát Tự Manh Phái (quy trình 3 bước, cấm tự nhẩm Can Chi, thuần Manh Phái 100%).
- `bazi-mangpai/agents/openai.yaml`: Metadata giao diện & prompt mặc định cho Agent.
- `bazi-mangpai/references/`: Trọn bộ 7 tài liệu tri thức chuyên sâu:
  1. `01-bin-zhu-ti-yong.md` — Tân–Chủ, Thể–Dụng, Liên Thể, Thập Thần ý hướng, Hư Thực & Căn Khí.
  2. `02-zuo-gong-structure.md` — Thứ tự nhập thủ 6 bước, Ngũ Đại Cấu Trúc Làm Công, Tặc–Bổ, Chính–Phản Cục.
  3. `03-xing-chong-chuan-mu.md` — Mộ vs Khố, Lục Xuyên, Hợp, Xung, Ám Hợp & Thần Sát.
  4. `04-xiangfa-encyclopedia.md` — Từ điển Tượng Pháp 4 Cung Vị, 10 Can, 12 Chi, 10 Thập Thần & Hoán Tượng.
  5. `05-domains-and-yingqi.md` — Luận 6 lĩnh vực & Hệ thống Ứng Kỳ (Đại vận 5 năm Can – 5 năm Chi, Lưu niên, Lưu nguyệt).
  6. `06-output-template-and-qa.md` — Khung báo cáo 14 mục & Checklist phản biện 10 điểm.
  7. `07-zhenyi-engine-guide.md` — Hướng dẫn đọc `mainline`, `roots`, `qishi`, `state_replay` từ động cơ Zhenyi.
- `bazi-mangpai/scripts/`:
  - `mangpai_paipan.js`: CLI lập lá số & phán bàn thuần tiếng Việt, tích hợp Chân Thái Dương Thời và `BlindJudgmentEngine`.
  - `vn_cities.json`: Bảng tọa độ/múi giờ 63 tỉnh/thành Việt Nam & các thành phố quốc tế.
  - `sync_agents.ps1`: Script tạo NTFS Junction đồng bộ non-destructive sang 11 AI Agents trên Windows.
- `bazi-mangpai/engine/`: Toàn bộ mã nguồn, bản build (`dist/`), dữ liệu (`src/data/`), tài liệu (`docs/`), UI tĩnh (`public/`), bản quyền (`LICENSE`, `THIRD_PARTY_NOTICES.md`) và bộ kiểm thử (`tests/`) của `Zhenyi-bazi v2.0.2`.
- `02_PROMPT_CAI_DAT_SKILL_BAZI_MANGPAI.md`: Bản sao file hướng dẫn & prompt này ngay bên trong file nén.
