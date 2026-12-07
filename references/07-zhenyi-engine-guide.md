# 07. HƯỚNG DẪN ĐỌC DỮ LIỆU ĐỘNG CƠ PHÁN BÀN ZHENYI (v1.9.0 STATE REPLAY)

> Tài liệu này giúp Agent khai thác đúng 100% sức mạnh của `BlindJudgmentEngine` (`scripts/mangpai_paipan.js --json` hoặc bản Markdown mặc định) mà không hiểu nhầm các trường kỹ thuật.

---

## 1. Chuỗi Xử Lý 14 Tầng Của Động Cơ

Khi gọi `scripts/mangpai_paipan.js`, động cơ `Zhenyi-bazi` tự động chạy chuỗi xác định không phụ thuộc AI:

`FactGraph → RelationFact → RelationSemantic → Tân Chủ theo ngữ cảnh → Ý hướng Thập Thần → Khí Thế → Đường Làm Công → Kiểm định thành lập → Quy thuộc thành quả → Chính/Phản Cục → Đệ Nhất Chủ Công → Tượng Pháp dự phòng → State Replay Tuế Vận → EvidenceTrace`

---

## 2. Cách Đọc Các Trường Quan Trọng Nhất

1. **`mainline.primary` (Đệ Nhất Chủ Công)** và **`mainline.secondary` (Thứ Công)**:
   - `status`:
     - `effective` (Hiệu quả thành lập): Đường làm công khép kín hoàn chỉnh → lấy làm trục chính của toàn bài luận.
     - `conditional` (Thành lập có điều kiện): Đường làm công có tiềm năng nhưng còn thiếu điều kiện (VD: cần Đại Vận khai khố hoặc tăng căn khí).
     - `intent_only` (Mới ở mức ý hướng): Có ý hướng nhưng lực chưa khép kín.
     - `countered` (Phản cục / Bị phá): Đường làm công bị lực ngược phá hỏng.
   - `gong_level` (`L0` đến `L5`): Chỉ dùng để **xếp thứ bậc nội bộ** giữa các đường làm công trong lá số, **không** dùng làm công thức tính số tiền hay cấp bậc hành chính.
   - `ownership.result`:
     - `native` / `mostly_native`: Thành quả về tay mệnh chủ.
     - `shared`: Chủ – Tân đồng hưởng.
     - `mostly_external` / `external`: Thành quả rơi ra bên ngoài / nền tảng hưởng.
   - `gongDirection`: `forward` (Chủ lấy Tân), `reverse` (Tân hướng về Chủ), `internal` (nội bộ Chủ vị), `external` (ngoại bộ Tân vị).

2. **`roots` (Phân tầng Căn Khí v1.9)**:
   - Động cơ **đã bỏ hoàn toàn `root_score` cộng dồn** (vì cộng gộp căn trụ khác vào căn tọa hạ là sai bản chất Manh Phái).
   - Thay vào đó, luôn tách riêng:
     - `direct_root_strata`: Căn trực tiếp dưới chân (Lộc, Đế Vượng, Trường Sinh, Mộ Khố, Dư khí cùng trụ).
     - `external_support_strata`: Ngoại viện ở trụ khác (Thông Lộc trụ khác).
     - `actor_capable`: `true` nghĩa là chữ đó đủ sức phát công; `false` nghĩa là hư thấu/lực yếu, phải chờ Tuế Vận đưa căn tới mới hành sự thật.

3. **`qishi` (Khí Thế / Đảng Thế)**:
   - Cho biết một hành hoặc cặp hành tương sinh có tạo thành Đảng Thế áp đảo hay không (`dominant`), và mục tiêu nó muốn chế là hành nào (`targetElement`).
   - Dùng để đối chiếu Chính Cục / Phản Cục và nhận diện cấu trúc Tặc Thần – Bổ Thần.

4. **`timing.state_replay` (Tái hiện trạng thái Chủ Công qua Tuế Vận)**:
   - Nguyên tắc cốt lõi: Chỉ tái hiện diễn biến của **Đệ Nhất Chủ Công** qua lớp Đại Vận → Lưu Niên → Lưu Nguyệt.
   - Nếu `dayun.engaged = false`: Đại Vận hiện tại chưa trực tiếp tiếp quản Chủ Công, nên các tương tác ở Lưu Niên chỉ dừng ở mức tín hiệu/biến động cục bộ chứ chưa mở cửa đại biến.
   - Khi gặp trạng thái `altered_candidate` (Ứng viên biến động): Động cơ cố ý giữ ở mức ứng viên để Agent **tự trọng tài ngữ cảnh** (phân biệt Hợp Lưu / Hợp Động / Hợp Bạn / Hợp Khứ / Hợp Thương, hoặc Xung Khai / Xung Phá) dựa trên tài liệu 03 và 05.

5. **Khi động cơ hạ cấp bảo thủ (`xiang_fallback` hoặc `mainline.primary = null`)**:
   - Đừng hoảng và đừng tự bịa ra một cách cục "đại phú quý" trái với động cơ.
   - Đây là dấu hiệu lá số thuộc dạng bình hòa, làm công phức hợp chưa khép kín, hoặc các quan hệ đang triệt tiêu nhau → chuyển trọng tâm sang **Tượng Pháp (tài liệu 04), Cung Vị, Thập Thần dán thân và nhịp Đại Vận / Lưu Niên** để luận sát thực tế nhất.
