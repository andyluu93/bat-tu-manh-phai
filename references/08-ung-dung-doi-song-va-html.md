# Hướng Dẫn Viết Bản Luận Đời Sống Dễ Hiểu & Xuất Báo Cáo HTML

Tài liệu này quy định cách chuyển hóa kết quả lập bàn xác định từ `scripts/mangpai_paipan.js` và tri thức Manh Phái thành một **bản luận đời sống dễ hiểu, đúng trọng tâm, sát hoàn cảnh thực tế** (dạng Markdown hoặc báo cáo HTML độc lập).

---

## 1. Nguyên Tắc Viết Tự Nhiên & Không Nói Chung Chung

1. **Nói chuyện như người cố vấn giàu kinh nghiệm**: Giọng văn điềm đạm, rõ ý, gần gũi và thẳng thắn. Viết câu ngắn gọn, đọc một lần là hiểu ngay ý nghĩa thực tế, không cần người đọc phải tự tra từ điển thuật ngữ.
2. **Cấm lời khuyên sáo rỗng ghép vào ai cũng đúng**: Tuyệt đối tránh những câu chung chung kiểu *"nên giữ gìn sức khỏe, ngủ đủ giấc, quản lý tài chính cẩn thận, tránh nóng vội, giữ hòa khí gia đình"*. Mọi nhận định và lời khuyên phải mọc ra trực tiếp từ cấu trúc thật của lá số đó (trụ nào, chữ nào, cơ chế làm công nào, chỗ nghẽn nào).
3. **Không dùng từ ngữ công nghệ cầu kỳ hay giọng máy móc**: Tránh các cụm chữ gượng gạo kiểu mô phỏng phần mềm hoặc dịch thô. Mọi khái niệm Manh Phái (Tân–Chủ, Thể–Dụng, Làm Công, Xuyên, Xung, Mộ Khố, Tượng Pháp) đều được diễn đạt bằng ngôn ngữ đời sống bình dị trong phần nội dung chính.
4. **Trung thực với dữ liệu CLI & tôn trọng giới hạn an toàn**: Mọi kết luận phải khớp 100% với kết quả `scripts/mangpai_paipan.js` (`mainline`, `roots`, `qishi`, `state_replay`, Đại Vận 5 năm Can – 5 năm Chi, Lưu Niên, Lưu Nguyệt). Không phán định mệnh cực đoan về tai nạn, ly hôn, bệnh nan y hay con số tiền bạc tuyệt đối.

---

## 2. Bám Sát Hoàn Cảnh Sống Của Người Xem

- Nếu người dùng mới đưa ngày giờ sinh, giới tính và nơi sinh mà **chưa nói rõ hoàn cảnh hiện tại**, hãy hỏi ngắn gọn **1 câu tùy chọn** trước khi viết sâu:
  > *"Anh/chị có thể chia sẻ thêm một dòng về giai đoạn hiện tại (đang đi học, đi làm công ty, làm chuyên môn độc lập hay quản lý/kinh doanh) và điều anh/chị đang quan tâm nhất lúc này không? Nếu không tiện chia sẻ, tôi vẫn luận đầy đủ theo lá số."*
- **Không áp một khuôn cho mọi người**:
  - Người đang đi học hoặc mới ra trường: nói về hướng học, cách chọn môi trường rèn nghề, cách tích lũy nền tảng.
  - Người đang đi làm chuyên môn / quản lý: nói về vai trò hợp nhất trong tổ chức, cách phối hợp với cấp trên và đồng nghiệp, lộ trình thăng tiến.
  - Người làm riêng / kinh doanh: nói về thế mạnh tạo giá trị, kiểu đối tác hợp sức, nhịp mở rộng và giữ dòng tiền.
- Khi người dùng không cung cấp hoàn cảnh, giữ ví dụ trung tính, linh hoạt để ai đọc cũng thấy đúng với vị trí của mình.

---

## 3. Cấu Trúc Hai Lớp Hiển Thị (Dễ Đọc + Minh Bạch Căn Cứ)

Để bài luận vừa mượt mà cho người đọc phổ thông, vừa minh bạch 100% để người am hiểu đối chiếu:

- **Lớp 1 — Nội dung chính (Thuần tiếng Việt đời thường)**: Trình bày thẳng nhận định thực tế, ví dụ gần gũi và gợi ý hành động rõ ràng. Hạn chế tối đa việc rải dày đặc thuật ngữ Hán-Việt trong câu văn chính.
- **Lớp 2 — Khối căn cứ thu gọn bên dưới mỗi mục lớn**: Đặt ngay cuối mỗi mục một thẻ `<details>` đóng mặc định:

```html
<details class="evidence-box">
  <summary>Xem căn cứ lá số</summary>
  <ul>
    <li><strong>Trụ &amp; chữ chính:</strong> [Nêu rõ Can Chi ở trụ Năm/Tháng/Ngày/Giờ].</li>
    <li><strong>Cơ chế Manh Phái:</strong> [Ghi gọn Tân–Chủ, Thể–Dụng, Hợp/Xung/Xuyên/Mộ/Khắc và cấp làm công].</li>
  </ul>
</details>
```

Cách tách hai lớp giúp người đọc không bị ngợp chữ chuyên môn nhưng vẫn kiểm chứng được mọi kết luận đều có gốc gác rõ ràng từ lá số.

---

## 4. Bảy Mảng Nội Dung Thiết Thực Cần Khai Thác Riêng Cho Từng Lá Số

Ngoài phần **Mở đầu (Tóm tắt 30 giây gồm 4 nét riêng nổi bật nhất)** và **Kết lại (5 việc nên ưu tiên · 5 điều nên tránh)**, bản luận đời sống cần đi sâu 7 mảng sau:

### Mảng 1: Tính cách gốc & Cách làm nên chuyện
- Chỉ rõ người này mạnh tự nhiên ở hướng nào: làm chuyên môn sâu, tổ chức quản lý, kết nối giao tiếp, hay xoay xở kinh doanh.
- Nêu rõ thói quen tư duy hoặc phản xạ lặp lại dễ khiến chính họ tự làm khó mình (ví dụ: tự ôm việc vì cầu toàn, dễ sốt ruột khi thấy cơ hội chậm, hay cả nể người ngoài mà chịu thiệt).

### Mảng 2: Cách học hỏi, ra quyết định & phản ứng khi gặp áp lực
- Họ tiếp thu tốt nhất bằng cách nào (học từ lý thuyết hệ thống, học qua thực chiến va chạm, hay học nhờ có người dẫn dắt).
- Khi rơi vào tình huống căng thẳng hoặc bế tắc, phản ứng tự nhiên của lá số là gì (thu mình suy nghĩ quá mức, phản ứng nhanh rồi mới tính, hay cố gồng một mình) và cách giữ sự tỉnh táo phù hợp nhất.

### Mảng 3: Tiền bạc — Thuận vào từ đâu & hay hụt ở tình huống nào
- Phân biệt rõ dòng tiền bền vững nhất của lá số: đến từ tay nghề chuyên môn, từ vị thế/hệ thống/hợp đồng dài hạn, từ giao thương xoay vòng, hay từ tài sản tích lũy.
- Nêu đích danh **tình huống dễ hụt tiền đặc thù** của lá số đó (ví dụ: hụt vì đầu tư theo cảm hứng, vì nể bạn bè/người quen, vì mở rộng quá sớm khi chưa đủ người gánh, hay vì bỏ tiền sửa sai cho quyết định vội).

### Mảng 4: Ngoài xã hội (Năm–Tháng) khác gì khi về nhà (Ngày–Giờ) & Cách chọn người đồng hành
- So sánh sự khác biệt giữa hình ảnh bên ngoài (trụ Năm–Tháng: cách người ngoài nhìn thấy và cách họ ứng xử trong công việc) với con người thật khi đóng cửa về nhà (trụ Ngày–Giờ: nhu cầu cảm xúc với bạn đời, gia đình).
- Mô tả rõ **kiểu người nâng đỡ** (bù được chỗ thiếu, giúp công việc hanh thông) và **kiểu người dễ làm mình hao sức** (chạm đúng chỗ nghẽn của lá số).

### Mảng 5: Sức khỏe theo tạng người
- Đọc thẳng từ sự mất cân bằng ngũ hành, chỗ bị khắc mạnh, bị xung hoặc bị xuyên trong Tứ Trụ để chỉ ra cơ quan/hệ chức năng dễ mỏi mệt nhất khi làm việc quá tải (ví dụ: hệ hô hấp – da – đại tràng với Kim; gan mật – gân cốt – mắt với Mộc; thận – giấc ngủ – cột sống với Thủy; tim mạch – huyết áp – thần kinh với Hỏa; dạ dày – tiêu hóa – cơ bắp với Thổ).
- Gợi ý nếp sinh hoạt sát với thói quen thực tế của tạng người đó, không viết lời khuyên sức khỏe chung chung.

### Mảng 6: Các mốc thời vận đáng chú ý
- **Mốc quá khứ kiểm chứng giờ sinh**: Nêu 4–5 dấu mốc hoặc trải nghiệm thực tế trong quá khứ để người xem tự đối chiếu xem lá số đã khớp giờ sinh hay chưa (đặc biệt lưu ý khi Chân Thái Dương Thời nằm sát ranh giới đổi canh giờ).
- **Nhịp 5 năm tới**: Dựa đúng vào quy tắc **5 năm Thiên Can – 5 năm Địa Chi** của Đại Vận và các Lưu Niên sắp tới để phân tách rõ năm nào thuận mở rộng, năm nào nên giữ nền, củng cố và chuẩn bị bước chuyển.
- **Lịch 12 tháng năm hiện tại (gắn ngày Dương lịch cụ thể theo tiết lệnh)**: Chia rõ từng tháng vào 3 nhóm đèn giao thông:
  - **Thuận lợi / Đẩy mạnh**: Nêu rõ việc nên ưu tiên làm trong tháng.
  - **Làm chắc / Giữ nhịp**: Nêu rõ việc cần củng cố, rà soát.
  - **Cẩn trọng / Tránh nóng vội**: Nêu rõ điểm dễ vướng và cách phòng ngừa cụ thể.

### Mảng 7: Màu sắc, hướng ngồi, chất liệu & không gian làm việc
- **Tuyệt đối không phán đại khái theo Nạp Âm năm sinh**: Phải giải thích rõ cho người đọc vì sao hai người sinh cùng một năm (cùng mệnh Nạp Âm như Kiếm Phong Kim, Lư Trung Hỏa...) có thể có cấu trúc Tứ Trụ hoàn toàn khác nhau. Nếu chỉ nhìn năm sinh mà chọn màu, rất dễ chọn nhầm hành đang làm nghẽn lá số.
- **Suy luận đúng theo cơ chế Manh Phái**: Chọn ngũ hành giúp **thông suốt chủ công**, bảo vệ công cụ làm việc (Thể) và hóa giải chỗ xung/xuyên/quá tải của riêng lá số đó.
- Chia rõ 3 nhóm: **Nhóm màu nên ưu tiên dùng** (kèm mã màu Hex cụ thể và gợi ý ứng dụng vào trang phục, đồ dùng, góc làm việc), **Nhóm màu trung tính**, và **Nhóm màu nên tiết chế**.
- Gợi ý **hướng ngồi làm việc / phương vị thuận khi di chuyển**, **chất liệu bàn ghế đồ dùng** (gỗ, kim loại, gốm sứ, vải tự nhiên...) và **cách sắp xếp không gian gọn gàng, sáng thoáng** — tuyệt đối không sa đà vào mê tín hay bán vật phẩm phong thủy rườm rà.

---

## 5. Quy Chuẩn Xuất Báo Cáo HTML Độc Lập

Khi người dùng yêu cầu bản HTML (hoặc mặc định cho Bản Đời Sống Dễ Hiểu):

1. **Vị trí lưu file**: Lưu báo cáo cá nhân vào thư mục `bao_cao/` (đã được thêm vào `.gitignore` để không bao giờ đẩy dữ liệu cá nhân lên kho công khai), đặt tên theo quy tắc đánh số tăng dần (`01_...`, `02_...`, `03_...`). Nếu cập nhật phiên bản mới cho cùng một người, chuyển bản cũ vào `bao_cao/_backup/`, không xóa file.
2. **Phông chữ bắt buộc**:
   - Dùng **`Be Vietnam Pro`** (tải từ Google Fonts kèm fallback `'Segoe UI', Arial, sans-serif`).
   - **Tuyệt đối không dùng `Times New Roman`**.
   - Cỡ chữ nội dung chính từ **`16px` trở lên**, giãn dòng `1.65 – 1.75`, độ tương phản rõ ràng.
3. **Giao diện & Tương tác**:
   - Mặc định **nền sáng ấm dễ đọc** (ví dụ `#FAF8F5` hoặc `#FBF9F5`, chữ mực trầm `#1F1B18`) kèm **nút chuyển Chế độ Tối (Dark Mode)** lưu trạng thái vào `localStorage` và **nút In / Lưu PDF** tối ưu `@media print`.
   - Có thanh điều hướng / mục lục nhanh và thanh tiến độ đọc ở đầu trang.
   - Bố cục thẻ thoáng, dễ quét nhanh trên cả máy tính và điện thoại.
   - Mục **Màu sắc & Không gian** bắt buộc hiển thị **ô màu thật (color swatch)** kèm mã màu `#HEX` để người đọc nhìn thấy trực tiếp.
   - Mỗi mục lớn có khối thu gọn `<details><summary>Xem căn cứ lá số</summary>...</details>` rõ ràng, đóng mặc định (và mở gọn hoặc ẩn hợp lý khi in theo thiết kế).
   - Hiệu ứng chuyển động nhẹ nhàng, tôn trọng `@media (prefers-reduced-motion: reduce)`.
4. **Kiểm tra trước khi bàn giao**:
   - Kiểm tra file HTML tồn tại, không bị cắt xén nội dung, không chứa `Times New Roman`.
   - Kiểm tra toàn bộ JavaScript nội tuyến bằng `node --check` để đảm bảo không lỗi cú pháp.
