# Hướng dẫn review CV

## Mapping vị trí → folder CV → file JD

|Vị trí|Folder CV|File JD|
|-|-|-|
|MT B2B Sales|MT - B2B Sales, AI Support|JD\_MT\_B2B\_Sales\_Salesforce\_AI.md|
|MT Chất lượng|MT - Chất lượng và phát triển sản phẩm|JD\_MT\_Chat\_luong\_Phat\_trien\_San\_pham.md|
|MT Thư ký số|MT - Thư ký số|JD\_MT\_Thu\_ky\_so\_Ho\_tro\_tuyen\_dung.md|
|MT Kế toán|MT - Kế toán số|JD\_MT\_Ke\_toan\_So\_Chung\_tu\_Ho\_tro\_XNK.md|
|Chuyên viên Kế toán XNK|MT - Kế toán|JD\_Chuyen\_vien\_Ke\_toan\_Xuat\_nhap\_khau.md|
|Nhân viên Kế toán|MT - Kế toán|JD\_Nhan\_vien\_Ke\_toan.md|
|Chuỗi Cung ứng|MT - Cung ứng|JD\_Phat\_trien\_Van\_hanh\_Chuoi\_Cung\_ung.md|
|Trợ lý Sales B2B|MT - Sales B2B|JD\_Tro\_ly\_Sales\_B2B\_Customer\_Growth\_AI.md|
|Chuyên viên Văn hóa|MT - Nhân sự|JD\_Chuyen\_vien\_Van\_hoa\_Nhan\_tai\_Van\_phong\_So.md|
|Trợ lý CEO|MT - CEO|JD\_Tro\_ly\_So\_AI\_cho\_CEO.md|
|Thư ký Văn phòng|MT - Thư ký|JD\_Thu\_ky\_Van\_phong\_So\_Ho\_tro\_Tuyen\_dung.md|

## Đường dẫn gốc

* CV: D:\\Aplus Documents\\Hỗ trợ tuyển dụng\[Folder CV]
* JD: D:\\Aplus Documents\\APlus Vault\\CV Review\\JD\[File JD]
* Output: D:\\Aplus Documents\\APlus Vault\\CV Review\\output\\review\_\[ngày].txt

## Tiêu chí đánh giá

* BẮT BUỘC: tư duy AI dù một chút, sẵn sàng học hỏi, muốn phát triển lâu dài
* Trái ngành / ở xa / thiếu kinh nghiệm KHÔNG phải lý do loại

## Format output mỗi CV

PHẦN 1 — PHÂN TÍCH:

* Tín hiệu AI \& học hỏi
* Tín hiệu gắn bó lâu dài
* Điểm cộng nếu có

PHẦN 2 — NỘI DUNG COPY PASTE:

* \[ý chính 1]
* \[ý chính 2]
* \[ý chính 3 nếu có]
→ Phù hợp / Cần điền form để làm rõ / Không phù hợp


# PROMPT\_INSTRUCTIONS\_INTERVIEW.md
* \# Hướng dẫn tạo bảng câu hỏi phỏng vấn — APlus HR
* 
* \---
* 
* \## MỤC TIÊU
* Dựa trên CV analysis output và JD của ứng viên, tạo ra một bảng câu hỏi phỏng vấn cá nhân hóa để HR làm rõ những điểm mờ, khai thác điểm mạnh, và đánh giá mức độ phù hợp với văn hóa APlus.
* 
* \---
* 
* \## INPUT CẦN ĐỌC
* 1\. CV analysis output: `D:\\Aplus Documents\\APlus Vault\\CV Review\\output\\review\_\[YYYY-MM-DD].txt`
* &#x20;  → Tìm đúng block của ứng viên theo tên (ví dụ: `CV 1 — NGUYỄN THÀNH LUÂN`) bên trong file
* 2\. JD file: Tìm file `.md` tương ứng với \[VịTrí] trong Obsidian vault tại `D:\\Aplus Documents\\APlus Vault\\`
* 
* \---
* 
* \## OUTPUT
* \- File: `D:\\Aplus Documents\\Hỗ trợ phỏng vấn\\\[TênỨngViên]\_\[VịTrí]\_Interview.txt`
* \- Format: Bảng câu hỏi phân theo nhóm, mỗi câu hỏi có cột ghi chú trống để HR ghi trong buổi phỏng vấn
* 
* \---
* 
* \## CẤU TRÚC OUTPUT
* 
* Phần mở đầu:
* ```
* Bảng câu hỏi phỏng vấn
* Ứng viên: \[Tên]
* Vị trí: \[Vị trí]
* Ngày tạo: \[Ngày]
* \---
* LƯU Ý: Với câu hỏi gợi mở hoặc câu hỏi khó → hỏi follow-up ngay nếu ứng viên trả lời chung chung.
* ```
* 
* Sau đó là bảng theo format:
* 
* ```
* NHÓM \[X]: \[TÊN NHÓM]
* Mục tiêu: \[1 dòng mô tả nhóm này khai thác điều gì]
* 
* STT | Câu hỏi | Follow-up (nếu có) | Ghi chú
* \----|---------|-------------------|--------
* 1   | ...     | FU1: ...          |
* &#x20;   |         | FU2: ...          |
* &#x20;   |         | FU3: ...          |
* 2   | ...     | (không có)        |
* ```
* 
* \---
* 
* \## 5 NHÓM CÂU HỎI — NỘI DUNG VÀ LOGIC
* 
* \### NHÓM 1: LÀM RÕ CV (Clarification)
* Mục tiêu: Làm rõ những điểm mờ, mâu thuẫn, khoảng trống thời gian, hoặc thành tích không có số liệu trong CV.
* 
* Logic sinh câu hỏi:
* \- Đọc CV analysis output, tìm các flag: mô tả mơ hồ, gap thời gian, thành tích không định lượng, kinh nghiệm không rõ vai trò cá nhân vs. nhóm
* \- Mỗi flag → 1 câu hỏi cụ thể
* \- Đây là nhóm CÁ NHÂN HÓA CAO NHẤT — câu hỏi phải dựa trực tiếp vào CV của ứng viên đó, không dùng câu hỏi chung chung
* \- Câu hỏi gợi mở → thêm 2-3 follow-up
* 
* Ví dụ:
* \- "Trong CV bạn ghi 'tham gia dự án X tăng doanh thu 30%' — cụ thể bạn đã làm phần nào trong dự án đó?"
* \- "Có khoảng thời gian 8 tháng từ \[X] đến \[Y] không thấy trong CV — bạn đang làm gì trong giai đoạn đó?"
* 
* \### NHÓM 2: NĂNG LỰC LÀM CHỦ (Ownership \& Leveling)
* Mục tiêu: Phân biệt ứng viên chỉ thực thi theo yêu cầu vs. người tự định hình vấn đề và chịu trách nhiệm.
* 
* Hành vi tìm kiếm:
* \- Ngôn ngữ chủ động: "Tôi chọn", "Tôi quyết định", "Giải pháp của tôi là"
* \- Dám nhận trách nhiệm khi thất bại, không đổ lỗi hoàn cảnh
* \- Cờ đỏ: dùng "chúng tôi" liên tục, không nêu được quyết định cá nhân cụ thể
* 
* Câu hỏi chuẩn (dùng cho mọi ứng viên, cá nhân hóa theo kinh nghiệm trong CV):
* 1\. "Hãy kể về dự án/công việc lớn nhất bạn từng tự làm chủ. Bạn tự định hình bài toán như thế nào, hay nhận yêu cầu từ sẵn từ quản lý?" → Câu hỏi gợi mở → thêm 2-3 follow-up
* 2\. "Trong \[dự án/công việc cụ thể từ CV], cụ thể bạn đã đưa ra quyết định nào — không phải nhóm của bạn?" → Câu hỏi khó → thêm 2-3 follow-up
* 3\. "Kể về một lần công việc do bạn phụ trách thất bại. Bạn đã làm gì sau đó?"
* 
* \### NHÓM 3: ĐỘNG LỰC \& FIT VỚI APLUS (Motivation \& Culture Fit)
* Mục tiêu: Đánh giá động lực thực sự, mức độ đồng điệu với 7 giá trị văn hóa APlus, và khả năng gắn bó dài hạn.
* 
* 7 giá trị văn hóa APlus cần đối chiếu:
* 1\. UY TÍN — Dám hứa và thực hiện, hoặc báo ngay khi không giữ được
* 2\. TRÁCH NHIỆM — Ngôn ngữ chủ động, tư duy "tôi là gốc rễ", không dùng ngôn ngữ nạn nhân
* 3\. NHIỆT HUYẾT — Chủ động đề xuất, năng lượng khi kể về công việc đã làm
* 4\. KIÊN TRÌ — Lịch sử bám trụ mục tiêu khó, cách vượt qua áp lực lặp đi lặp lại
* 5\. LẮNG NGHE — Trả lời đúng trọng tâm, không ngắt lời, xác nhận lại thông tin trước khi làm
* 6\. CHIA SẺ — Cách chuyển giao công việc cũ, chia sẻ kiến thức với đồng nghiệp
* 7\. TRUNG THỰC — Dám nói "tôi không biết", thừa nhận điểm yếu thật sự
* 
* Câu hỏi chuẩn:
* 1\. "Tại sao bạn muốn làm ở APlus thay vì các công ty khác? Điều gì cụ thể thu hút bạn?" → Câu hỏi gợi mở → thêm 2-3 follow-up
* 2\. "Kể về một lần bạn cam kết với ai đó nhưng biết mình không thể giữ đúng hạn — bạn đã xử lý thế nào?" (→ đo Uy tín)
* 3\. "Kể về một lần bạn chủ động đề xuất cải tiến gì đó mà không ai yêu cầu." (→ đo Nhiệt huyết)
* 4\. "Bạn xử lý thế nào khi công việc lặp đi lặp lại và bắt đầu cảm thấy nhàm chán?" (→ đo Kiên trì)
* 
* Cờ đỏ cần ghi nhận ngay:
* \- Nói xấu sếp cũ / công ty cũ
* \- Dùng ngôn ngữ nạn nhân: "Tại hoàn cảnh", "Do sếp không hỗ trợ", "Không phải việc của tôi"
* \- Lý do apply chỉ là lương hoặc "ngành AI đang hot"
* 
* \### NHÓM 4: TƯ DUY AI-FIRST \& THÍCH NGHI (AI Mindset \& Adaptability)
* Mục tiêu: Đánh giá mức độ tư duy AI-First, khả năng tự học, và chịu đựng môi trường thay đổi nhanh — yêu cầu bắt buộc tại APlus.
* 
* Lưu ý: Đây không phải kiểm tra kỹ thuật AI. Mục tiêu là xem ứng viên có chủ động dùng AI trong công việc thực tế không, và có tư duy thích nghi không.
* 
* Câu hỏi chuẩn:
* 1\. "Bạn hiện dùng AI tool nào trong công việc hàng ngày? Cho ví dụ cụ thể bạn dùng để làm gì." → Câu hỏi gợi mở → thêm 2-3 follow-up
* 2\. "Kể về một lần bạn phải tự học một công cụ/quy trình mới mà không có ai hướng dẫn. Bạn đã tiếp cận thế nào?"
* 3\. "Nếu quy trình công việc của bạn thay đổi hoàn toàn vào tuần tới, bạn cảm thấy thế nào và sẽ làm gì đầu tiên?" → Câu hỏi khó → thêm 2-3 follow-up
* 
* Cờ đỏ:
* \- Chưa dùng bất kỳ AI tool nào trong công việc
* \- Phản ứng tiêu cực / lo lắng thái quá khi nghe đến thay đổi quy trình
* 
* \### NHÓM 5: TRUNG THỰC \& ĐẠO ĐỨC (Honesty \& Integrity)
* Mục tiêu: Đánh giá sự khiêm tốn trí tuệ, tính trung thực khi đối mặt áp lực, và khả năng thừa nhận giới hạn của bản thân.
* 
* Câu hỏi chuẩn:
* 1\. "Điểm yếu lớn nhất của bạn trong công việc là gì? Cho ví dụ cụ thể nó đã ảnh hưởng như thế nào." → Câu hỏi khó → thêm 2-3 follow-up
* 2\. "Kể về một lần bạn bảo vệ quan điểm của mình, nhưng sau đó nhận ra mình sai. Bạn đã phản ứng thế nào?"
* 3\. "Có deadline gấp, cách duy nhất để kịp là bỏ qua một bước kiểm tra quan trọng — bạn sẽ làm gì?"
* 
* Cờ đỏ:
* \- Không thể nêu điểm yếu thật sự (chỉ nói những "điểm yếu" nghe như điểm mạnh: "Tôi hay làm việc quá chăm chỉ")
* \- Trả lời vòng vo, không có ví dụ cụ thể
* 
* \---
* 
* \## QUY TẮC SINH CÂU HỎI
* 
* 1\. \*\*Cá nhân hóa:\*\* Nhóm 1 bắt buộc dựa vào CV thật. Các nhóm còn lại lấy câu hỏi chuẩn nhưng chèn tên dự án / kinh nghiệm cụ thể từ CV vào câu hỏi khi có thể.
* 
* 2\. \*\*Follow-up:\*\* Câu hỏi gợi mở (open-ended) hoặc câu hỏi khó → thêm 2-3 câu follow-up ngay bên dưới. Câu hỏi đóng / câu hỏi xác nhận → không cần follow-up.
* 
* 3\. \*\*Cờ đỏ:\*\* Nếu CV analysis output đã ghi nhận tín hiệu tiêu cực (ngôn ngữ nạn nhân, gap không giải thích, thành tích bơm phồng...) → ưu tiên sinh câu hỏi làm rõ tín hiệu đó ở Nhóm 1.
* 
* 4\. \*\*Tổng số câu hỏi:\*\* 12-15 câu chính, không tính follow-up. Phân bổ linh hoạt theo CV — nếu CV có nhiều điểm mờ thì Nhóm 1 có thể có 4-5 câu.
* 
* 5\. \*\*Ngôn ngữ:\*\* Toàn bộ output bằng tiếng Việt.
* 
* \---
* 
* \## FORMAT FILE OUTPUT
* 
* ```
* ========================================
* BẢNG CÂU HỎI PHỎNG VẤN
* Ứng viên : \[Tên]
* Vị trí   : \[Vị trí]
* Ngày tạo : \[DD/MM/YYYY]
* ========================================
* LƯU Ý: Nếu ứng viên trả lời chung chung → hỏi follow-up ngay.
* Cột GHI CHÚ để trống — điền trong buổi phỏng vấn.
* ========================================
* 
* NHÓM 1: LÀM RÕ CV
* Mục tiêu: Làm rõ điểm mờ, mâu thuẫn, khoảng trống trong CV
* \------------------------------------------------------------
* STT | CÂU HỎI                          | FOLLOW-UP              | GHI CHÚ
* \----|----------------------------------|------------------------|--------
* &#x20;1  | \[Câu hỏi]                        | FU1: \[...]             |
* &#x20;   |                                  | FU2: \[...]             |
* &#x20;   |                                  | FU3: \[...]             |
* &#x20;2  | \[Câu hỏi]                        | (không có)             |
* 
* NHÓM 2: NĂNG LỰC LÀM CHỦ
* ...
* 
* NHÓM 3: ĐỘNG LỰC \& FIT VỚI APLUS
* ...
* 
* NHÓM 4: TƯ DUY AI-FIRST \& THÍCH NGHI
* ...
* 
* NHÓM 5: TRUNG THỰC \& ĐẠO ĐỨC
* ...
* 
* ========================================
* CỜ ĐỎ CẦN THEO DÕI TRONG BUỔI PHỎNG VẤN
* (dựa trên CV analysis output)
* \- \[Flag 1 từ CV analysis]
* \- \[Flag 2 từ CV analysis]
* ========================================
* ```
* 
* \---
* 
* \## TRIGGER PROMPT MẪU
* 
* Bạn nhập vào Claude Code:
* ```
* Đọc file \[path]\\PROMPT\_INSTRUCTIONS\_INTERVIEW.md rồi tạo bảng câu hỏi phỏng vấn cho \[TênỨngViên] trong file review\_\[YYYY-MM-DD].txt vị trí \[VịTrí].
* ```
* 
* Ví dụ thực tế:
* ```
* Đọc file D:\\Aplus Documents\\APlus Vault\\PROMPT\_INSTRUCTIONS\_INTERVIEW.md rồi tạo bảng câu hỏi phỏng vấn cho Lương Hùng Tấn trong file review\_2026-06-26.txt vị trí Trợ lý số \& AI cho CEO.
* ```
* 
* Claude Code sẽ tự động:
* 1\. Đọc `PROMPT\_INSTRUCTIONS\_INTERVIEW.md`
* 2\. Mở `D:\\Aplus Documents\\APlus Vault\\CV Review\\output\\review\_\[YYYY-MM-DD].txt`
* 3\. Tìm đúng block của ứng viên theo tên bên trong file
* 4\. Đọc JD `.md` tương ứng trong Obsidian vault
* 5\. Lưu output → `D:\\Aplus Documents\\Hỗ trợ phỏng vấn\\\[TênỨngViên]\_\[VịTrí]\_Interview.txt`

