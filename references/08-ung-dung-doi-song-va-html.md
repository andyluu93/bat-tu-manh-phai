# Hướng Dẫn Viết Bản Luận Đời Sống Dễ Hiểu & Xuất Báo Cáo HTML

Tài liệu này quy định cách chuyển hóa kết quả lập bàn xác định từ `scripts/mangpai_paipan.js` và tri thức Manh Phái thành một **bản luận đời sống dễ hiểu, đúng trọng tâm, sát hoàn cảnh thực tế** và xuất thành **báo cáo HTML chuẩn hóa** qua bộ kết xuất xác định `scripts/render_html_report.js`.

---

## 1. Nguyên Tắc Viết Tự Nhiên, Không Lọt Thuật Ngữ & Không Giọng Văn Máy

1. **Nói chuyện như người cố vấn giàu kinh nghiệm**: Giọng văn điềm đạm, rõ ý, gần gũi và thẳng thắn. Viết câu gọn, đọc một lần hiểu ngay ý nghĩa thực tế ngoài đời, không bắt người đọc phải tự đoán thuật ngữ mệnh lý.
2. **Cấm tuyệt đối để lọt thuật ngữ chuyên môn vào Lớp 1 (lời văn chính)**:
   - Không rải những cụm nửa chuyên môn nửa đời thường chưa giải nghĩa vào câu văn chính, ví dụ: *"giai đoạn Hỏa vượng"*, *"lá số vốn có Hỏa Đế Vượng"*, *"nền tảng tinh thần (Dậu Kim) gặp nhiều Hỏa"*, *"nhiều Hỏa khắc Dậu Kim"*, hay viết tắt khô cứng *"TST 11:19"*.
   - **Cách chuyển ngữ đúng**: Diễn đạt thẳng sang trải nghiệm đời thực (ví dụ: *"nhịp năng lượng nóng vốn mạnh sẵn trong giờ sinh"*, *"giờ mặt trời thực tế tại nơi sinh là 11 giờ 19 phút"*). Toàn bộ thuật ngữ gốc (`Đế Vượng`, `Dậu Kim`, `Tân–Chủ`, `Thực Thương chế Sát`, `Xuyên Đảo`, `Mộ Khố`...) phải đưa hết xuống **Lớp 2 (`Xem căn cứ lá số` / `evidence`)**.
3. **Khử sạch dấu vết văn mẫu AI (`vn-humanize`)**:
   - **Hạn chế tối đa dấu gạch ngang dài (`—`, em-dash)** trong lời văn Lớp 1: thay bằng dấu phẩy, dấu chấm phẩy, dấu ngoặc đơn hoặc tách thành hai câu ngắn tự nhiên theo đúng nhịp tiếng Việt.
   - **Cấm các cụm sáo ngữ AI**: *"không chỉ... mà còn..."*, *"bản chất cốt lõi"*, *"nâng tầm vị thế"*, *"đóng vai trò then chốt"*, câu chốt một dòng lên gân, hay bộ ba từ ghép gượng ép.
   - **Cấm câu mở đầu tự giới thiệu về văn bản (meta-intro)**: Tuyệt đối không viết những câu tự nói về bài báo cáo kiểu *"Phần chữ chính dưới đây được viết bằng tiếng Việt bình dị..."* hay *"Bản hồ sơ này giúp anh/chị..."*. Đi thẳng vào bức tranh con người và thời vận của người xem.
4. **Cấm lời khuyên chung chung & cấm lặp ý qua các năm/tháng**:
   - Tuyệt đối không viết câu vô thưởng vô phạt ghép vào ai cũng đúng (*"nên giữ gìn sức khỏe, ngủ đủ giấc, quản lý tài chính cẩn thận, giữ hòa khí gia đình"*).
   - **Không bê một điệp khúc lấp chỗ trống lặp lại qua nhiều mục**: Không được lặp lại câu *"giữ cân bằng công việc và gia đình, chú ý nghỉ ngơi"* ở cả năm 2026, 2029, 2030, lịch tháng và danh sách điều nên tránh. Mỗi năm Lưu Niên (ví dụ `Kỷ Dậu`, `Canh Tuất`...) và mỗi tháng Lưu Nguyệt phải nêu đúng tín hiệu riêng biệt do Can Chi năm/tháng đó kích hoạt trên lá số.
5. **Trung thực 100% với dữ liệu CLI & giữ giới hạn an toàn**: Mọi kết luận phải khớp với đầu ra của `scripts/mangpai_paipan.js` (`mainline`, `roots`, `qishi`, `state_replay`, Đại Vận 5 năm Can – 5 năm Chi, Lưu Niên, Lưu Nguyệt). Không phán cực đoan về tai nạn chắc chắn, ly hôn chắc chắn, bệnh nan y hay con số tiền bạc tuyệt đối.

---

## 2. Bám Sát Hoàn Cảnh Sống Của Người Xem

- Nếu người dùng mới đưa ngày giờ sinh, giới tính và nơi sinh mà **chưa nói rõ hoàn cảnh hiện tại**, hãy hỏi ngắn gọn **1 câu tùy chọn** trước khi viết sâu:
  > *"Anh/chị có thể chia sẻ thêm một dòng về giai đoạn hiện tại (đang đi học, đi làm công ty, làm chuyên môn độc lập hay quản lý/kinh doanh) và điều anh/chị đang quan tâm nhất lúc này không? Nếu không tiện chia sẻ, tôi vẫn luận đầy đủ theo lá số."*
- **Không áp một khuôn cho mọi người**:
  - Người đang đi học hoặc mới ra trường: nói về hướng học, cách chọn môi trường rèn nghề, cách tích lũy nền tảng.
  - Người đang đi làm chuyên môn / quản lý: nói về vai trò hợp nhất trong tổ chức, cách phối hợp với cấp trên và đồng nghiệp, lộ trình thăng tiến.
  - Người làm riêng / kinh doanh: nói về thế mạnh tạo giá trị, kiểu đối tác hợp sức, nhịp mở rộng và giữ dòng tiền.
- **Nhất quán về hoàn cảnh gia đình / hôn nhân**: Nếu chưa biết người xem độc thân hay đã lập gia đình, viết mạch lạc bao quát cách chọn người đồng hành và giữ nhịp dưới mái nhà; tránh lối viết tiền hậu bất nhất (đầu đoạn viết như đã kết hôn rồi cuối đoạn đột ngột chèn *"Nếu đã lập gia đình..."*).

---

## 3. Cấu Trúc Hai Lớp Hiển Thị (Dễ Đọc + Minh Bạch Căn Cứ)

Để bài luận vừa mượt mà cho người đọc phổ thông, vừa minh bạch 100% để người am hiểu đối chiếu:

- **Lớp 1 — Nội dung chính (Thuần tiếng Việt đời thường)**: Trình bày thẳng nhận định thực tế, ví dụ gần gũi và gợi ý hành động rõ ràng; tuyệt đối sạch thuật ngữ mệnh lý chưa giải nghĩa.
- **Lớp 2 — Khối căn cứ thu gọn (`Xem căn cứ lá số` / mảng `evidence` trong JSON)**: Đặt ngay cuối mỗi mục lớn (thẻ `<details>` đóng mặc định trên giao diện web, tự động bung đầy đủ khi in/xuất PDF):
  - Ghi rõ **Trụ & chữ chính** (Can Chi ở trụ Năm/Tháng/Ngày/Giờ, Đại Vận, Lưu Niên, Lưu Nguyệt).
  - Ghi gọn **Cơ chế Manh Phái** (Tân–Chủ, Thể–Dụng, Hợp/Xung/Xuyên/Mộ/Khắc, cấp làm công và lý do suy ra gợi ý hành động ở Lớp 1).

---

## 4. Bảy Mảng Nội Dung Thiết Thực Cần Khai Thác Riêng Cho Từng Lá Số

Ngoài phần **Mở đầu (Tóm tắt 30 giây gồm 4 nét riêng nổi bật nhất + Thẻ Tứ Trụ trực quan + 5 câu Kiểm chứng giờ sinh)** và **Kết lại (5 việc nên ưu tiên · 5 điều nên tránh)**, bản luận đời sống cần đi sâu 7 mảng sau:

### Mảng 1: Tính cách gốc, Cách làm nên chuyện & Nhóm ngành nghề hợp sức
- Chỉ rõ người này mạnh tự nhiên ở hướng nào: làm chuyên môn sâu, tổ chức quản trị hệ thống, kết nối giao tiếp, hay xoay xở kinh doanh.
- **Bắt buộc chỉ rõ 4–5 cụm ngành nghề / môi trường chuyên môn cụ thể** phù hợp nhất với cấu trúc Làm Công và Tượng Pháp của lá số (ví dụ tùy theo tổ hợp lá số: CNTT/AI/Dữ liệu; Đào tạo/Tư vấn chuyên gia; Quản trị dự án/Kiến trúc/Kỹ thuật; Tài chính/Pháp chế/Kiểm soát; Truyền thông/Nội dung số/Thương mại...), đi kèm vai trò phát huy tốt nhất (chuyên gia độc lập, đối tác chiến lược, quản lý khối hay vận hành trực tiếp). Không nói chung chung một câu rồi bỏ lửng.
- Nêu rõ thói quen tư duy hoặc phản xạ lặp lại dễ khiến chính họ tự làm khó mình (ví dụ: tự ôm việc vì cầu toàn, dễ sốt ruột khi cơ hội chậm, hay cả nể người ngoài mà chịu thiệt).

### Mảng 2: Cách học hỏi, ra quyết định & phản ứng khi gặp áp lực
- Họ tiếp thu tốt nhất bằng cách nào (học từ khung tư duy hệ thống, học qua thực chiến va chạm, hay học nhanh khi có người đi trước chỉ điểm).
- Khi rơi vào tình huống căng thẳng hoặc quá tải, phản ứng tự nhiên của lá số là gì (thu mình suy nghĩ quá mức, phản ứng nhanh rồi mới tính, hay cố gồng một mình) và cách lấy lại sự tỉnh táo sát với tạng người đó.

### Mảng 3: Tiền bạc — Thuận vào từ đâu & hay hụt ở tình huống nào
- Phân biệt rõ dòng tiền bền vững nhất của lá số: đến từ chất xám/tay nghề chuyên sâu, từ vị thế/hợp đồng dài hạn, từ giao thương xoay vòng, hay từ tích lũy tài sản hữu hình.
- Nêu đích danh **tình huống dễ hụt tiền đặc thù** của lá số đó (ví dụ: đứng tên vay hộ/góp vốn cảm tính vì nể người quen, mở rộng quy mô quá sớm khi chưa có người giữ hậu phương, hay chi tiền dọn hậu quả cho quyết định lúc cao hứng).

### Mảng 4: Ngoài xã hội (Năm–Tháng) khác gì khi về nhà (Ngày–Giờ), Người đồng hành & Lục thân
- So sánh sự khác biệt giữa hình ảnh bên ngoài (trụ Năm–Tháng: phong thái xã hội, cách ứng xử công việc) với con người thật khi đóng cửa về nhà (trụ Ngày–Giờ: nhu cầu cảm xúc, nhịp sinh hoạt riêng).
- Mô tả rõ **kiểu người đồng hành nâng đỡ** (bù được khâu thiếu, giúp công việc và gia đạo êm ấm) và **kiểu người dễ làm mình hao sức** (chạm đúng chỗ xung/xuyên/nghẽn của lá số).
- **Bắt buộc có ghi chú thực tế về Lục Thân (cha mẹ, bạn đời, con cái)**: Đọc trực tiếp từ cung vị (Năm–Tháng cho cha mẹ, Chi Ngày cho bạn đời, Giờ cho con cái/hậu vận) và sao Lục Thân để đưa lưu ý thiết thực — ví dụ tín hiệu đường con cái sáng sủa/gắn kết ra sao, hoặc những đợt tháng tiết lệnh cụ thể trong năm cần chủ động hỏi thăm, chăm sóc sức khỏe cha/mẹ khi trụ/sao liên quan bị xung, xuyên hay khắc mạnh.

### Mảng 5: Sức khỏe theo tạng người (gắn với phân bổ Ngũ Hành 8 chữ)
- Kết nối trực tiếp với phân bổ Ngũ Hành 8 chữ của lá số (hành nào không có gốc, hành nào quá nóng/quá mạnh trong nguyên cục cộng thêm Lưu Niên, chỗ nào bị khắc/xung/xuyên) để chỉ rõ hệ cơ quan dễ quá tải nhất:
  - Kim: hô hấp, họng – phổi, da, đại tràng.
  - Mộc: gan mật, mắt, gân cơ, thần kinh căng thẳng.
  - Thủy: thận – tiết niệu, chất lượng giấc ngủ sâu, lưng dưới – xương khớp.
  - Hỏa: tim mạch, huyết áp, nhiệt miệng, bốc hỏa – kiệt sức nhanh.
  - Thổ: dạ dày, tiêu hóa, lá lách, cơ bắp.
- Gợi ý nếp sinh hoạt sát đúng cơ chế mất cân bằng của riêng lá số đó.

### Mảng 6: Các mốc thời vận, Khung giờ làm việc trong ngày & Lịch 12 tháng
- **5 mục kiểm chứng giờ sinh**: Nêu 5 trải nghiệm/đặc điểm quá khứ rõ ràng để người đọc tự tích chọn đối chiếu. Nếu Chân Thái Dương Thời nằm sát ranh giới đổi canh giờ (`±20 phút`), phải lưu ý rõ: nếu chỉ khớp `≤ 2/5` mục thì cần kiểm tra lại canh giờ liền kề (ví dụ 11:19 sát mốc 11:00 thì đối chiếu thêm giờ Tỵ).
- **Lộ trình 5 năm tới**:
  - Ghi đầy đủ tên năm Can Chi (VD: `2026 Bính Ngọ` → `2030 Canh Tuất`).
  - **Bắt buộc ghi song song tuổi Dương lịch và tuổi mụ** (VD: `33 tuổi · 34 tuổi mụ`), tránh chỉ ghi mỗi tuổi mụ làm người đọc hiện đại nhầm tuổi.
  - Nêu đúng quy tắc **5 năm Thiên Can – 5 năm Địa Chi** của Đại Vận và **ghi rõ ngày + Tiết lệnh Giao Vận chính xác** ở năm chuyển Đại Vận (VD: giao vận vào khoảng Tiết Xử Thử cuối tháng 8/2028, không viết mơ hồ như đổi vận từ đầu năm).
  - Mỗi năm trong 5 năm phải có trọng tâm và tín hiệu thực tế riêng biệt, không viết lặp ý.
- **Khung giờ làm việc trong ngày**: Khi gợi ý các khung giờ thuận trong ngày (giờ tập trung làm việc sâu, giờ đàm phán/gặp gỡ, giờ hạ nhịp nghỉ ngơi), **bắt buộc giải thích rõ căn cứ Manh Phái của từng khung giờ trong mục `evidence` (`Xem căn cứ lá số`) của Mảng 6** (canh giờ nào trợ Thể, canh giờ nào kích hoạt Chủ Công, canh giờ nào chạm Xung/Xuyên cần giảm tải).
- **Lịch 12 tháng năm trọng điểm (gắn ngày Dương lịch bắt đầu → kết thúc theo tiết lệnh)**: Lấy chính xác mốc `start_event` → `end_event` từ CLI (không tự ước lượng ngày cuối tháng 12), chia rõ vào 3 nhóm đèn giao thông (**Thuận lợi / Đẩy mạnh**, **Làm chắc / Giữ nhịp**, **Cẩn trọng / Tránh nóng vội**) kèm hành động cụ thể.

### Mảng 7: Màu sắc, hướng ngồi, chất liệu & không gian làm việc
- **Giải thích rõ vì sao không chọn màu đại khái theo Nạp Âm năm sinh**: Hai người sinh cùng năm có cấu trúc Tứ Trụ hoàn toàn khác nhau; chọn màu chỉ theo năm sinh rất dễ bồi nhầm đúng hành đang gây nghẽn lá số.
- **Suy luận đúng theo cơ chế Manh Phái**: Chọn ngũ hành giúp thông suốt chủ công, bảo vệ công cụ làm việc (Thể) và làm dịu chỗ xung/xuyên/quá nhiệt của riêng lá số đó.
- Chia rõ các nhóm bảng màu (**Nhóm ưu tiên dùng**, **Nhóm hỗ trợ / cân bằng**, **Nhóm trung tính**, **Nhóm nên tiết chế**) kèm ô màu thật, mã `#HEX` chuẩn và cách ứng dụng vào trang phục, phụ kiện, góc làm việc.
- Gợi ý hướng ngồi làm việc, chất liệu đồ dùng (gỗ, kim loại, gốm, kính, vải tự nhiên...) và cách bố trí ánh sáng/không gian khoa học, thoáng gọn, không mê tín rườm rà.

---

## 5. Quy Trình Xuất Báo Cáo HTML Chuẩn Hóa (`scripts/render_html_report.js`)

> **Quy tắc bắt buộc**: Khi xuất báo cáo HTML, **tuyệt đối không tự gõ tay hàng nghìn dòng HTML/CSS/JS từ đầu**. Việc viết tay từng file HTML tốn thời gian, dễ sai lệch ngày tiết lệnh, rớt thanh điều hướng di động, sai độ tương phản chữ hoặc mất nội dung khi in PDF. Bắt buộc sử dụng công cụ kết xuất xác định `scripts/render_html_report.js`.

### Bước 1: Kiểm tra Schema JSON đầu vào

Chạy lệnh sau để lấy cấu trúc JSON chuẩn xác và hướng dẫn từng trường dữ liệu:

```bash
node "$HOME/.agents/skills/bat-tu-manh-phai/scripts/render_html_report.js" --schema
```

### Bước 2: Soạn file JSON nội dung lời văn (`<prose.json>`)

AI chỉ tập trung đầu tư chất lượng lời văn tiếng Việt vào file JSON (~6–8 KB) theo đúng schema mà `--schema` xuất ra (gồm `meta` thông tin sinh, 4 điểm `highlights`, 5 mục `verify_items`, nội dung 7 mảng kèm `evidence` căn cứ lá số, nhận định 5 năm, 12 tháng, bảng màu `#HEX` và 5 việc nên làm / 5 điều nên tránh). Trước khi xuất HTML, tự rà lại file JSON để chắc chắn:
- Lớp 1 hoàn toàn sạch thuật ngữ mệnh lý chưa chuyển nghĩa (`Đế Vượng`, `Hỏa vượng`, `Dậu Kim`, `TST`...), sạch dấu gạch ngang dài `—` thừa và sạch văn mẫu AI.
- Mảng 1 có cụm ngành nghề cụ thể; Mảng 4 có ghi chú cha mẹ/con cái; Mảng 6 `evidence` có đủ căn cứ cho các khung giờ làm việc trong ngày; 5 năm không lặp lại câu khuyên chung chung.

### Bước 3: Kết xuất HTML xác định & tự động lưu trữ bản cũ

```bash
node "$HOME/.agents/skills/bat-tu-manh-phai/scripts/render_html_report.js" --input "<prose.json>" --output "bao_cao/<NN_Ho_So_Bat_Tu_Ten_NamSinh>.html" --archive-prev
```

Bộ kết xuất `scripts/render_html_report.js` đảm nhiệm tự động 100% các phần kỹ thuật & giao diện:
1. **Dữ liệu động cơ chính xác tuyệt đối**: Gọi trực tiếp `computePaipan` và `LocalChartAdapter` từ `engine/dist/` để tự dựng **Thẻ Tứ Trụ trực quan 4 cột** (tách rõ *Bên ngoài / Xã hội: Năm – Tháng* và *Bản thân & Gia đình: Ngày – Giờ*, kèm ngũ hành và chi tiết Tàng Can/Thần Sát thu gọn), **cảnh báo giờ sinh giáp ranh `±20 phút`** (kèm gợi ý đối chiếu canh giờ liền kề khi tích `≤ 2/5` mục kiểm chứng), **thanh cân bằng Ngũ Hành 8 chữ**, **lộ trình 5 năm** (tên năm Can Chi, song song tuổi Dương lịch + tuổi mụ, ngày & tiết Giao Vận chính xác) và **12 Lưu Nguyệt gắn ngày Dương lịch bắt đầu → kết thúc**.
2. **Chuẩn phông chữ, tương phản WCAG AA & Di động**: Dùng **`Be Vietnam Pro`** (`>= 16px`, tuyệt đối không có `Times New Roman`), mặc định nền sáng ấm `#FAF8F5` kèm nút **Chế độ Tối** (lưu `localStorage` theo mã định danh từng lá số, `aria-pressed` đầy đủ), tương phản đạt chuẩn WCAG AA (`>= 4.5:1`), thanh mục lục cuộn ngang cố định trên màn hình di động (`< 1020px`), và sao chép mã màu `#HEX` có cơ chế dự phòng hoạt động mượt ngay cả khi mở file trực tiếp qua `file://`.
3. **In ấn / Xuất PDF hoàn chỉnh (`@media print`)**: Tự động mở toàn bộ các hộp `<details>` (`Xem căn cứ lá số`) trước khi in rồi khôi phục trạng thái cũ sau khi in, hiển thị đủ 12 tháng kể cả khi người đọc đang bật bộ lọc màu, và giữ nguyên màu sắc thật của ô màu (`print-color-adjust: exact`).
4. **Quản lý file an toàn (`bao_cao/` & `--archive-prev`)**: Lưu báo cáo trong `bao_cao/` (đã được `.gitignore` bảo vệ). Tùy chọn `--archive-prev` tự động chuyển phiên bản thực hành cũ của hồ sơ vào `bao_cao/_backup/` mà không bao giờ xóa dữ liệu.

### Bước 4: Kiểm tra nhanh trước khi bàn giao

- Xác nhận file HTML đã sinh ra đầy đủ trong `bao_cao/`, bản cũ (nếu có) đã nằm an toàn trong `bao_cao/_backup/`.
- Đảm bảo không có chuỗi `Times New Roman` và kiểm tra cú pháp đoạn JavaScript nội tuyến (nếu cần đối chiếu độc lập) bằng `node --check`.
