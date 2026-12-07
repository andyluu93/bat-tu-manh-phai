# Bát Tự Manh Phái (`bat-tu-manh-phai`)

AI Agent Skill lập lá số xác định và luận giải **Bát Tự Manh Phái (Tứ Trụ)** thuần tiếng Việt, tích hợp động cơ tính toán offline **`Zhenyi-bazi v2.0.2`** (`BlindJudgmentEngine` & `State Replay`) và bộ kết xuất báo cáo HTML xác định.

## Cài Đặt Nhanh Đa Nền Tảng (Windows / macOS / Linux)

Xem hướng dẫn chi tiết và **Prompt copy-paste cài đặt một bước cho AI Agent** tại **[INSTALL.md](INSTALL.md)** (đồng bộ cùng [02_PROMPT_CAI_DAT_SKILL_BAZI_MANGPAI.md](02_PROMPT_CAI_DAT_SKILL_BAZI_MANGPAI.md)). Quá trình cài đặt giữ nguyên `git status` sạch 100% và tự động đồng bộ thông minh sang các AI Agent đã cài trên máy mà không tạo thư mục thừa.

## Cấu Trúc Thư Mục

- `SKILL.md` — Quy trình vận hành 3 bước bắt buộc cho AI Agent (cấm tự nhẩm Can Chi, thuần Manh Phái 100%, tách rõ tài liệu tải theo 2 chế độ báo cáo).
- `INSTALL.md` — Hướng dẫn cài đặt chuẩn đa nền tảng & câu lệnh mẫu dùng ngay (kèm bản tương thích ngược `02_PROMPT_CAI_DAT_SKILL_BAZI_MANGPAI.md`).
- `LICENSE` — Giấy phép mã nguồn mở MIT.
- `agents/openai.yaml` — Metadata giao diện & prompt mặc định cho Agent.
- `scripts/mangpai_paipan.js` — CLI Node.js lập lá số & phán bàn thuần tiếng Việt (không cần `npm install`), hỗ trợ lộ trình nhiều năm (`--years`), 12 Lưu Nguyệt gắn ngày Dương lịch bắt đầu → kết thúc (`--liuyue`) và cảnh báo giờ sinh giáp ranh.
- `scripts/render_html_report.js` — Bộ kết xuất báo cáo HTML chuẩn hóa từ dữ liệu động cơ xác định + JSON lời văn (`--schema`, `--input`, `--output`, `--archive-prev`).
- `scripts/vn_cities.json` — Tọa độ/múi giờ hỗ trợ 63 tỉnh/thành, 34 tỉnh/thành sáp nhập mới, tỉnh cũ trên giấy khai sinh trước 2008, các đô thị/đảo lớn & quốc tế để tính Chân Thái Dương Thời.
- `scripts/sync_agents.ps1` & `scripts/sync_agents.sh` — Script đồng bộ thông minh trên Windows (NTFS Junction) và macOS/Linux (symlink): chỉ liên kết tới các AI Agent thực sự đã cài trên máy (non-destructive).
- `references/` — 8 tài liệu tri thức chuyên sâu Manh Phái: Tân–Chủ, Thể–Dụng, 5 cấu trúc Làm Công, Mộ Khố, Tượng Pháp, 6 lĩnh vực & Ứng Kỳ, Khung báo cáo học thuật 14 mục (`06`), và `08-ung-dung-doi-song-va-html.md` (hướng dẫn viết Bản Đời Sống Dễ Hiểu + xuất báo cáo HTML chuẩn hóa).
- `engine/` — Mã nguồn, bản build (`dist/`), dữ liệu và bộ kiểm thử của `Zhenyi-bazi v2.0.2`.
- `.github/workflows/ci.yml` — Quy trình kiểm thử tự động trên GitHub Actions (kiểm tra frontmatter `SKILL.md`, cú pháp `scripts/*.js`, bộ test động cơ và smoke test CLI).

## Hai Chế Độ Xuất Báo Cáo

1. **Bản Đời Sống Dễ Hiểu (Mặc định khuyên dùng — xuất HTML chuẩn hóa qua `scripts/render_html_report.js`)**: Thuần tiếng Việt bình dị, không lọt thuật ngữ chuyên môn vào Lớp 1, có Thẻ Tứ Trụ trực quan 4 cột, thanh cân bằng Ngũ Hành, khối thu gọn `Xem căn cứ lá số` dưới mỗi mục (tự động bung khi in PDF) và bảng màu thật kèm mã `#HEX` (theo `references/08-ung-dung-doi-song-va-html.md`). Báo cáo cá nhân lưu tại `bao_cao/` (đã được `.gitignore` bảo vệ).
2. **Bản Học Thuật Chuyên Sâu 14 Mục**: Đầy đủ hệ thống Tân–Chủ, Thể–Dụng, Làm Công, Tượng Pháp, Ứng Kỳ và Checklist phản biện 10 điểm (theo `references/06-output-template-and-qa.md`).

## Yêu Cầu Môi Trường

- **Node.js >= 20** (chạy trực tiếp không cần cài thư viện ngoài).

## Chạy Thử Nhanh (CLI & HTML Generator)

Lập lá số, lộ trình 5 năm và 12 tháng Lưu Nguyệt:

```bash
node scripts/mangpai_paipan.js \
  --date "1990-06-15" \
  --time "12:00" \
  --gender nam \
  --city "Hà Nội" \
  --year 2026 \
  --years 2026-2030 \
  --liuyue
```

Xem schema JSON đầu vào và kết xuất báo cáo HTML:

```bash
node scripts/render_html_report.js --schema
node scripts/render_html_report.js --input "<prose.json>" --output "bao_cao/01_Ho_So_Bat_Tu.html" --archive-prev
```

Chạy bộ kiểm thử động cơ:

```bash
cd engine && npm test
```

Chạy Web UI cục bộ (tùy chọn — khuyến nghị bind `127.0.0.1`):

```bash
cd engine && HOST=127.0.0.1 npm start
```

## Bản Quyền

Kho lưu trữ này và động cơ `Zhenyi-bazi v2.0.2` trong thư mục `engine/` được phân phối theo giấy phép **MIT** (xem [LICENSE](LICENSE), [engine/LICENSE](engine/LICENSE) và [engine/THIRD_PARTY_NOTICES.md](engine/THIRD_PARTY_NOTICES.md)).
