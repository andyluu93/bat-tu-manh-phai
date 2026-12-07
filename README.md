# Bát Tự Manh Phái (`bat-tu-manh-phai`)

AI Agent Skill lập lá số xác định và luận giải **Bát Tự Manh Phái (Tứ Trụ)** thuần tiếng Việt, tích hợp động cơ tính toán offline **`Zhenyi-bazi v2.0.2`** (`BlindJudgmentEngine` & `State Replay`).

## Cấu Trúc Thư Mục

- `SKILL.md` — Quy trình vận hành 3 bước bắt buộc cho AI Agent (cấm tự nhẩm Can Chi, thuần Manh Phái 100%).
- `agents/openai.yaml` — Metadata giao diện & prompt mặc định cho Agent.
- `scripts/mangpai_paipan.js` — CLI Node.js lập lá số & phán bàn thuần tiếng Việt (không cần `npm install`).
- `scripts/vn_cities.json` — Tọa độ/múi giờ 63 tỉnh/thành Việt Nam & quốc tế để tính Chân Thái Dương Thời.
- `scripts/sync_agents.ps1` — Script Windows tạo NTFS Junction thông minh: chỉ liên kết tới các AI Agent thực sự đã cài trên máy (không tạo thư mục rác, non-destructive).
- `references/` — 8 tài liệu tri thức chuyên sâu Manh Phái: Tân–Chủ, Thể–Dụng, 5 cấu trúc Làm Công, Mộ Khố, Tượng Pháp, 6 lĩnh vực & Ứng Kỳ, Khung báo cáo học thuật 14 mục, và `08-ung-dung-doi-song-va-html.md` (hướng dẫn viết Bản Đời Sống Dễ Hiểu + xuất báo cáo HTML có khối thu gọn "Xem căn cứ lá số").
- `engine/` — Mã nguồn, bản build (`dist/`), dữ liệu và bộ kiểm thử của `Zhenyi-bazi v2.0.2`.
- `02_PROMPT_CAI_DAT_SKILL_BAZI_MANGPAI.md` — Prompt hướng dẫn cài đặt nhanh từ GitHub (hoặc offline) cho AI Agent và câu lệnh mẫu dùng ngay.

## Hai Chế Độ Xuất Báo Cáo

1. **Bản Đời Sống Dễ Hiểu (Khuyên dùng — có xuất HTML độc lập)**: Thuần tiếng Việt bình dị, sát hoàn cảnh sống, kèm khối thu gọn `Xem căn cứ lá số` dưới mỗi mục và bảng màu thật kèm mã Hex (theo `references/08-ung-dung-doi-song-va-html.md`). Báo cáo cá nhân lưu tại `bao_cao/` (đã được `.gitignore` bảo vệ).
2. **Bản Học Thuật Chuyên Sâu 14 Mục**: Đầy đủ hệ thống Tân–Chủ, Thể–Dụng, Làm Công, Tượng Pháp, Ứng Kỳ và Checklist phản biện 10 điểm (theo `references/06-output-template-and-qa.md`).

## Yêu Cầu Môi Trường

- **Node.js >= 20** (chạy trực tiếp không cần cài thư viện ngoài).

## Chạy Thử Nhanh (CLI)

```bash
node scripts/mangpai_paipan.js \
  --date "1990-06-15" \
  --time "12:00" \
  --gender nam \
  --city "Hà Nội" \
  --year 2026 \
  --liuyue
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

Động cơ `Zhenyi-bazi v2.0.2` trong thư mục `engine/` được phân phối theo giấy phép **MIT** (xem `engine/LICENSE` và `engine/THIRD_PARTY_NOTICES.md`).
