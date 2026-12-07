# 06. KHUNG BÁO CÁO 14 MỤC CHUYÊN SÂU & QUY TRÌNH PHẢN BIỆN (QA)

> **Quy tắc ngôn ngữ bắt buộc**: Toàn bộ báo cáo xuất cho người dùng viết **thuần tiếng Việt chuyên sâu**, sử dụng chuẩn xác hệ thuật ngữ Hán-Việt của Manh Phái (*Tân – Chủ, Thể – Dụng, Đệ Nhất Chủ Công, Chế Dụng, Hóa Dụng, Sinh Tiết Dụng, Hợp Dụng, Mộ Dụng, Khai Khố, Xuyên Đảo, Tặc Thần – Bổ Thần, Chính Cục – Phản Cục, Công Thần – Phế Thần, Tuần Không, Phục Ngâm – Phản Ngâm*). **Không chèn chữ Hán trong ngoặc đơn rườm rà**, không dùng văn phong mơ hồ, không nịnh nọt, không hù dọa.

---

## 1. Cấu Trúc Báo Cáo Luận Giải Toàn Diện (14 Mục)

Khi người dùng yêu cầu luận giải tổng thể lá số Bát Tự Manh Phái, bắt buộc xuất đầy đủ 14 mục theo đúng thứ tự dưới đây. (Nếu người dùng chỉ hỏi riêng 1 chuyên đề như "xem năm 2026" hoặc "xem hôn nhân", vẫn giữ Mục 1, 3, 4 làm nền tảng rồi đi sâu vào chuyên đề được hỏi và Mục 14 Phản Biện).

1. **Mục 1 — Dữ Liệu Đầu Vào, Khẩu Kính Lập Bàn & Bảng Tứ Trụ**
   - Trình bày nguyên vẹn kết quả Tứ Trụ, Tàng Can, Thập Thần, Nạp Âm, 12 Trường Sinh, Tuần Không, Cung phụ trợ và Chân Thái Dương Thời từ công cụ `mangpai_paipan.js`.
   - Ghi rõ khẩu kính đã dùng (00:00 đổi ngày, Chân Thái Dương Thời bật/tắt, Đại vận 5 năm Can – 5 năm Chi).

2. **Mục 2 — Nghiệm Bàn & Kiểm Chứng Quá Khứ (Xác Minh Giờ Sinh)**
   - Rút ra **3 đến 5 dấu hiệu cụ thể, dễ kiểm chứng** về tính cách cốt lõi, xuất thân gia đình hoặc 1–2 mốc biến động đã qua (gắn rõ năm / Đại Vận nào) để người dùng tự đối chiếu xem giờ sinh có chuẩn không.
   - Nếu người dùng cung cấp giờ sinh giáp ranh (cận giao tiết lệnh hoặc cận mốc giờ chẵn/lẻ), nêu rõ lưu ý cần nghiệm lại giờ sinh.

3. **Mục 3 — Khí Thế Toàn Cục, Tân – Chủ & Phân Tầng Căn Khí**
   - Phân tích Khí Thế (Đảng Thế) có hình thành hay không.
   - Định vị Tân – Chủ theo ngữ cảnh (Niên–Nguyệt vs Nhật–Thời) và phân tầng Căn Khí (tọa hạ trực tiếp vs ngoại viện trụ khác, chữ nào tọa thực đủ lực phát công, chữ nào hư thấu).
   - Xác định Thể – Dụng sơ bộ và kiểm tra xem có cấu trúc **Liên Thể** cần bảo vệ không.

4. **Mục 4 — Giải Phẫu Đệ Nhất Chủ Công, Thứ Công & Hiệu Suất Làm Công**
   - Đi đúng thứ tự nhập thủ Manh Phái (Nhật Can hợp → sinh → Khí Thế → Nhật Chi → Lộc/Kiếp → Tượng Pháp).
   - Đối chiếu trực tiếp với kết quả `BlindJudgmentEngine` (nêu rõ đường làm công chính, loại Chế/Hóa/Sinh/Hợp/Mộ, Chủ thể → Mục tiêu, mã luật hoặc cơ chế tương tác).
   - Đánh giá hiệu suất làm công (Hợp Chế / Xung Chế / Xuyên Chế / Khắc Chế; Chế tận hay Chế bất tận) và phân loại **Công Thần – Phụ Thần – Phế Thần**.

5. **Mục 5 — Quy Thuộc Thành Quả, Chính Cục – Phản Cục & Tầng Bậc Mệnh Cục**
   - Trả lời dứt khoát: thành quả làm công cuối cùng **quy Chủ hoàn toàn, chủ yếu quy Chủ, Chủ–Tân đồng hưởng, hay chảy ra Tân vị**.
   - Kết luận **Chính Cục hay Phản Cục** (ý hướng Nhật Can, Nhật Chi và Khí Thế có đồng chiều không).
   - Đánh giá tầng bậc tổng thể (Cao / Trung khá / Trung bình / Phổ thông) dựa trên độ sạch của làm công — không phán con số tiền bạc tùy tiện.

6. **Mục 6 — Giải Mã Hình – Xung – Xuyên – Mộ Khố – Ám Hợp – Không Vong – Thần Sát Trọng Yếu**
   - Mổ xẻ từng quan hệ thực có trong nguyên cục (Mộ vs Khố, Tân Khố vs Chủ Khố, Lục Xuyên có đụng Lộc hay Phối Ngẫu Cung không, Ám Hợp chuẩn nếu có, Không Vong rơi vào cung nào).
   - Chỉ chọn lọc Thần Sát trọng yếu (Lộc Thần, Dương Nhận, Dịch Mã, Đào Hoa, Hoa Cái, Khôi Canh, Cô Thần Quả Tú...) gắn trực tiếp với cung vị.

7. **Mục 7 — Bản Đồ Tượng Pháp Tổng Thể & Tâm Tính Hành Vi**
   - Dịch cấu trúc lá số thành bức tranh tâm lý, cách ra quyết định, điểm mạnh bản năng và "cái bẫy hành vi" lặp lại của mệnh chủ (độ tin cậy cao nhất).

8. **Mục 8 — Chuyên Đề Tài Phú & Dòng Tiền**
   - Nguồn tiền đến từ đâu (kỹ năng, quản lý, kinh doanh, đầu tư, tài sản ngầm/Mộ Khố hay làm công ăn lương), khả năng tích lũy và giữ tiền, những lỗ hổng dễ gây hao tài cần bịt.

9. **Mục 9 — Chuyên Đề Quan Quý, Sự Nghiệp & Ngành Nghề Hợp Công Thần**
   - Hợp môi trường tổ chức/nhà nước hay tự chủ/kinh doanh; vai trò phù hợp nhất (chuyên gia, quản lý, đàm phán, vận hành, đầu tư).
   - Gợi ý 3–5 nhóm ngành nghề cụ thể gắn chặt với tượng của Công Thần và Đối tượng chịu công.

10. **Mục 10 — Chuyên Đề Hôn Nhân & Phối Ngẫu Cung**
    - Phân tích Phối Ngẫu Cung (Nhật Chi) + Phu/Thê Tinh (vị trí Tân–Chủ, tương tác Xung/Hợp/Xuyên).
    - Đặc điểm người bạn đời dễ gặp, động lực tương tác trong hôn nhân, những giai đoạn vận cần chủ động vun đắp.

11. **Mục 11 — Chuyên Đề Lục Thân (Phụ Mẫu – Huynh Đệ – Tử Tức)**
    - Nêu rõ căn cứ Cung + Tinh cho Cha, Mẹ, Anh chị em, Con cái; chỉ luận những điểm có chứng cứ rõ trên bàn, không suy diễn khi thiếu dữ kiện.

12. **Mục 12 — Chuyên Đề Sức Khỏe, Tật Ách & Lưu Ý An Toàn**
    - Xét Lộc Thần, Thọ Nguyên Tinh, hàn–táo ngũ hành và các cặp Xung/Xuyên tác động vào cung vị cơ thể.
    - Trình bày theo hướng **phòng ngừa chủ động & chăm sóc sức khỏe**, nhắc khám y tế chuyên khoa khi cần.

13. **Mục 13 — Đại Vận (5 Năm Can – 5 Năm Chi) & Trọng Điểm Lưu Niên / Lưu Nguyệt**
    - Tóm lược bản đồ các Đại Vận quan trọng nhất đời người (nêu rõ giai đoạn nào thuận làm công, giai đoạn nào gặp cản/phản cục).
    - Đi sâu vào **Đại Vận hiện tại** (tách rõ 5 năm Can vận vs 5 năm Chi vận) và **Lưu Niên hiện tại / năm người dùng hỏi** (kèm 12 Lưu Nguyệt nếu đã chạy `--liuyue`), sử dụng trực tiếp dữ liệu **State Replay** từ động cơ.
    - Mỗi ứng kỳ phải ghi rõ: **Năm nào + Cơ chế dẫn động nào (Đáo vị / Xung khai / Hợp trụ / Xuyên / Phục Ngâm) + Ứng vào cung/lĩnh vực nào**.

14. **Mục 14 — Phản Biện Nội Bộ, Giới Hạn Độ Tin Cậy & Khuyến Nghị Hành Động**
    - Tự rà soát các giả định nhạy cảm (VD: giờ sinh có gần ranh giới không, lá số có nhánh giải thích thứ hai không, phần nào là tầng suy đoán thấp).
    - Chốt 3–5 khuyến nghị hành động thực tế, khả thi (công việc, tài chính, quan hệ, sức khỏe) bám sát cấu trúc lá số.

---

## 2. Checklist Phản Biện Bắt Buộc Trước Khi Xuất Bài (Chống 10 Lỗi Kinh Điển)

Trước khi gửi câu trả lời cuối cùng, tự kiểm tra 10 điều sau:
1. **Đã chạy CLI chưa?** Tuyệt đối không có một chữ Can Chi, Tàng Can, Đại Vận, Lưu Niên nào tự tính nhẩm.
2. **Có bị nhiễm Tử Bình không?** Kiểm tra toàn bài: có lỡ dùng "thân vượng/thân nhược nên lấy X làm Dụng Thần/Hỷ Thần/Kỵ Thần" không? Nếu có → **xóa và viết lại theo Thể – Dụng – Làm Công**. (Chỉ thêm mục đối chiếu Tử Bình khi người dùng yêu cầu rõ).
3. **Mọi kết luận lớn có nêu đủ căn cứ không?** Mỗi nhận định quan trọng đều phải chỉ rõ: *Chữ nào (Can/Chi) + Trụ nào (Tân/Chủ) + Vai trò nào (Thể/Dụng) + Tương tác gì (Hợp/Xung/Xuyên/Mộ/Khắc)*.
4. **Đã phân biệt 5 năm Can và 5 năm Chi của Đại Vận chưa?** Không gộp chung cả 10 năm Đại Vận như một khối đồng nhất.
5. **Đã phân biệt Mộ vs Khố và Xung Khai vs Xung Phá chưa?** Không hễ thấy Thìn Tuất Sửu Mùi là hô "phát tài", cũng không hễ thấy Xung là hô "xấu".
6. **Có tự bịa Ám Hợp / Thần Sát không?** Chỉ dùng Ám Hợp chuẩn (Dần–Sửu, Ngọ–Hợi, Mão–Thân và tự hợp cùng trụ) và Thần Sát từ kết quả CLI.
7. **Có lạm dụng một Thần Sát đơn lẻ để đảo ngược kết luận chính không?** Thần Sát chỉ bổ trợ tượng, không thắng cấu trúc Làm Công.
8. **Đã giữ thuần tiếng Việt chưa?** Không để sót chữ Hán nguyên văn từ đầu ra JSON hay văn phong dịch máy.
9. **Đã tuân thủ an toàn đạo đức chưa?** Không phán án tử, tai nạn chắc chắn, ly hôn chắc chắn, hay con số tiền bạc tuyệt đối.
10. **Có Mục 2 (Nghiệm Bàn) và Mục 14 (Phản Biện) chưa?** Đảm bảo người dùng kiểm chứng được quá khứ và biết rõ giới hạn của bài luận.
