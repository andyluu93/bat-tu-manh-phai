# Hướng Dẫn & Prompt Cài Đặt Skill Bát Tự Manh Phái (`bat-tu-manh-phai` + `Zhenyi-bazi v2.0.2`)

> Tài liệu này được đồng bộ hoàn toàn với [INSTALL.md](INSTALL.md) ở thư mục gốc để đảm bảo mọi liên kết cũ luôn hoạt động ổn định.

Bạn chỉ cần copy nguyên khối **Prompt gửi cho AI Agent** bên dưới và đưa cho Agent (Antigravity, Claude Code, OpenAI Codex, Gemini CLI, Cursor...) đang chạy trên máy cần cài đặt. Hỗ trợ cài trực tiếp từ GitHub (khuyên dùng, giữ sạch `git status` để cập nhật một lệnh về sau) hoặc cài offline từ gói lưu trữ dự phòng.

---

## Prompt Gửi Cho AI Agent (Copy-Paste Nguyên Văn)

```markdown
Hãy cài đặt trọn bộ skill **Bát Tự Manh Phái (`bat-tu-manh-phai`)** kèm động cơ **`Zhenyi-bazi v2.0.2`** lên máy hiện tại theo đúng quy trình sau:

### 1. Kiểm tra môi trường bắt buộc
- Kiểm tra `node -v` (yêu cầu **Node.js >= 20**, không cần `npm install` vì động cơ đã biên dịch sẵn `engine/dist/` và không dùng thư viện ngoài lúc chạy). Nếu chưa có Node.js >= 20, dừng lại và hướng dẫn tôi cài đặt.
- Kiểm tra `git --version` để ưu tiên cài trực tiếp từ GitHub (Cách 1).

### 2. Tải / đặt skill vào thư mục gốc chuẩn (Canonical Skill Directory)
- Xác định thư mục gốc chuẩn của user hiện tại (`"$HOME/.agents/skills/bat-tu-manh-phai"`):
  - Windows: `%USERPROFILE%\.agents\skills\bat-tu-manh-phai`
  - macOS / Linux: `$HOME/.agents/skills/bat-tu-manh-phai`
- **Cách 1 (Khuyên dùng — Cài trực tiếp từ GitHub):**
  ```bash
  git clone https://github.com/andyluu93/bat-tu-manh-phai.git "$HOME/.agents/skills/bat-tu-manh-phai"
  ```
  *(Nếu thư mục đã tồn tại và là repo Git hợp lệ, kiểm tra trước `git status`; nếu sạch thì chạy `git -C "$HOME/.agents/skills/bat-tu-manh-phai" pull --ff-only`, tuyệt đối không chạy lệnh xóa hàng loạt. Không chỉnh sửa `SKILL.md` sau khi tải vì `SKILL.md` đã dùng sẵn biến `"$HOME"` đa nền tảng, giúp `git status` luôn sạch 100%.)*
- **Cách 2 (Dự phòng — Cài offline từ file nén nếu không có mạng/Git):**
  - Giải nén gói lưu trữ vào đúng thư mục gốc chuẩn sao cho `SKILL.md`, `LICENSE`, `agents/`, `references/`, `scripts/`, `engine/` nằm trực tiếp bên trong thư mục đó.

### 3. Đồng bộ skill thông minh sang các AI Agent đã cài trên máy (Không tạo thư mục rác)
- **Nếu là Windows**: Chạy script tạo NTFS Junction thông minh:
  ```powershell
  powershell -ExecutionPolicy Bypass -File "$HOME/.agents/skills/bat-tu-manh-phai/scripts/sync_agents.ps1"
  ```
- **Nếu là macOS / Linux**: Chạy script tạo symlink thông minh:
  ```bash
  bash "$HOME/.agents/skills/bat-tu-manh-phai/scripts/sync_agents.sh"
  ```
- Cả hai script đều tự động kiểm tra các AI Agent phổ biến (Antigravity, Gemini CLI, Claude Code, OpenAI Codex, Cursor, DeepSeek Harness, OpenClaw, Hermes, LM Studio, Claw, QwenPaw): **chỉ liên kết tới các Agent thực sự đã cài trên máy** và báo `SKIPPED_NOT_INSTALLED` cho các Agent chưa cài để giữ sạch thư mục người dùng, không ghi đè hay xóa dữ liệu sẵn có.

### 4. Kiểm thử xác nhận sau cài đặt
1. Kiểm tra đủ các thành phần cốt lõi:
   - `SKILL.md`, `LICENSE`, `INSTALL.md`
   - `agents/openai.yaml`
   - `references/01-bin-zhu-ti-yong.md` đến `08-ung-dung-doi-song-va-html.md`
   - `scripts/mangpai_paipan.js`, `scripts/render_html_report.js`, `scripts/vn_cities.json`, `scripts/sync_agents.ps1`, `scripts/sync_agents.sh`
   - `engine/dist/api.js` và `engine/dist/core/LocalChartAdapter.js`
2. Chạy thử lệnh lập lá số xác định và kiểm tra schema bộ kết xuất HTML:
   ```bash
   node "$HOME/.agents/skills/bat-tu-manh-phai/scripts/mangpai_paipan.js" --date "1990-06-15" --time "12:00" --gender nam --city "Hà Nội" --year 2026 --years 2026-2030 --liuyue
   node "$HOME/.agents/skills/bat-tu-manh-phai/scripts/render_html_report.js" --schema
   ```
3. Chạy bộ kiểm thử của động cơ (trong thư mục `"$HOME/.agents/skills/bat-tu-manh-phai/engine"`, không cần cài dependencies):
   ```bash
   npm test
   ```
4. Báo cáo lại cho tôi: đường dẫn cài đặt thực tế, trạng thái `git status` sạch, bảng trạng thái đồng bộ các Agent, kết quả chạy thử CLI và kết quả `npm test`.
```

---

## Câu Lệnh Mẫu Dùng Ngay Sau Khi Cài

Sau khi cài xong, bạn có thể copy mẫu dưới đây, điền thông tin của mình và gửi cho AI Agent để nhận ngay báo cáo HTML đời sống dễ hiểu:

```markdown
Dùng skill bat-tu-manh-phai lập lá số và xuất cho tôi **Bản Đời Sống Dễ Hiểu dạng file HTML** (qua bộ kết xuất chuẩn render_html_report.js, có thẻ Tứ Trụ trực quan, nút "Xem căn cứ lá số", nền sáng dễ đọc kèm Chế độ Tối và nút In/Lưu PDF):
- Họ tên: [Tên của bạn]
- Ngày sinh (Dương lịch): [YYYY-MM-DD, ghi rõ nếu là Âm lịch]
- Giờ sinh: [HH:MM]
- Giới tính: [Nam / Nữ]
- Nơi sinh: [Tỉnh/Thành phố — hỗ trợ cả 63 tỉnh/thành, 34 tỉnh/thành mới sáp nhập hoặc tỉnh cũ trên giấy khai sinh]
- Năm cần xem chi tiết 12 tháng & lộ trình 5 năm: [2026]
- Hoàn cảnh hiện tại (tùy chọn): [Đang đi học / đi làm / quản lý / kinh doanh... và điều đang quan tâm nhất]
```

*(Nếu muốn bản luận học thuật chuyên sâu đầy đủ 14 mục theo Manh Phái, chỉ cần thêm dòng: "Xuất thêm Bản Học Thuật Chuyên Sâu 14 Mục".)*

---

## Thành Phần Trong Kho `bat-tu-manh-phai`

- `SKILL.md`: Quy trình vận hành 3 bước chuẩn Bát Tự Manh Phái (cấm tự nhẩm Can Chi, thuần Manh Phái 100%, tách rõ tài liệu tải theo 2 chế độ báo cáo).
- `INSTALL.md` & `02_PROMPT_CAI_DAT_SKILL_BAZI_MANGPAI.md`: Hướng dẫn cài đặt đa nền tảng & câu lệnh mẫu.
- `LICENSE`: Giấy phép mã nguồn mở MIT.
- `agents/openai.yaml`: Metadata giao diện & prompt mặc định cho Agent.
- `references/`: Trọn bộ 8 tài liệu tri thức chuyên sâu:
  1. `01-bin-zhu-ti-yong.md` — Tân–Chủ, Thể–Dụng, Liên Thể, Thập Thần ý hướng, Hư Thực & Căn Khí.
  2. `02-zuo-gong-structure.md` — Thứ tự nhập thủ 6 bước, Ngũ Đại Cấu Trúc Làm Công, Tặc–Bổ, Chính–Phản Cục.
  3. `03-xing-chong-chuan-mu.md` — Mộ vs Khố, Lục Xuyên, Hợp, Xung, Ám Hợp & Thần Sát.
  4. `04-xiangfa-encyclopedia.md` — Từ điển Tượng Pháp 4 Cung Vị, 10 Can, 12 Chi, 10 Thập Thần & Hoán Tượng.
  5. `05-domains-and-yingqi.md` — Luận 6 lĩnh vực & Hệ thống Ứng Kỳ (Đại vận 5 năm Can – 5 năm Chi, Lưu niên, Lưu nguyệt).
  6. `06-output-template-and-qa.md` — Khung báo cáo học thuật 14 mục & Checklist phản biện 10 điểm.
  7. `07-zhenyi-engine-guide.md` — Hướng dẫn đọc `mainline`, `roots`, `qishi`, `state_replay` từ động cơ Zhenyi.
  8. `08-ung-dung-doi-song-va-html.md` — Quy chuẩn viết Bản Đời Sống Dễ Hiểu (chống rò rỉ thuật ngữ Lớp 1, chống văn mẫu AI, 7 mảng thực tế) & quy trình xuất HTML xác định.
- `scripts/`:
  - `mangpai_paipan.js`: CLI lập lá số & phán bàn thuần tiếng Việt, tích hợp Chân Thái Dương Thời, lộ trình nhiều năm (`--years`), 12 tháng gắn mốc ngày bắt đầu → kết thúc (`--liuyue`), cảnh báo ranh giới giờ sinh và `BlindJudgmentEngine`.
  - `render_html_report.js`: Bộ kết xuất báo cáo HTML độc lập từ dữ liệu động cơ xác định + JSON lời văn đã kiểm duyệt (`--schema`, `--input`, `--output`, `--archive-prev`).
  - `vn_cities.json`: Bảng tọa độ/múi giờ hỗ trợ 63 tỉnh/thành, 34 tỉnh/thành sáp nhập mới, tỉnh cũ trên giấy khai sinh trước 2008, các đô thị/đảo lớn & quốc tế.
  - `sync_agents.ps1`: Script Windows tạo NTFS Junction thông minh cho các AI Agent đã cài (non-destructive).
  - `sync_agents.sh`: Script macOS/Linux tạo symlink thông minh cho các AI Agent đã cài (non-destructive).
- `engine/`: Toàn bộ mã nguồn, bản build (`dist/`), dữ liệu (`src/data/`), tài liệu (`docs/`), UI tĩnh (`public/`), bản quyền (`LICENSE`, `THIRD_PARTY_NOTICES.md`) và bộ kiểm thử (`tests/`) của `Zhenyi-bazi v2.0.2`.
