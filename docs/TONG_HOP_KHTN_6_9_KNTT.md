# Tổng hợp thí nghiệm và kiến thức KHTN 6–9 Kết nối tri thức cho dự án SinHoLab

Tài liệu này tổng hợp hệ thống **thí nghiệm thực hành (trọng tâm)** và **lý thuyết căn bản (để tham khảo/mở rộng)** của chương trình **Khoa học tự nhiên (KHTN) lớp 6, 7, 8, 9 – Bộ sách Kết nối tri thức với cuộc sống (KNTT)**, tập trung vào hai phân môn chính của dự án **SinHoLab (AR LAB)** là **Hóa học** và **Vật lí** (kèm 3 bài thực hành Sinh–Hóa lớp 7 có sử dụng hóa chất/thuốc thử).

Cấu trúc mỗi khối lớp bám sát mẫu tài liệu chuẩn:
- **Phần 1: Bảng tổng hợp toàn bộ thí nghiệm** (STT, Phân môn, Bài học, Tên thí nghiệm, Hóa chất & Dụng cụ chuẩn bị, Cách tiến hành).
- **Phần 2: Kiến thức đi kèm với từng thí nghiệm** (Hiện tượng, phương trình hóa học / công thức vật lí, bản chất và ứng dụng).
- **Phần 3: Lý thuyết căn bản (để đó tham khảo/mở rộng)** — tóm tắt ngắn gọn các bài nền tảng hoặc bài không có thí nghiệm thực hành.

---

## Đối chiếu nhanh với dự án SinHoLab hiện tại (`js/curriculum.js`)

Khi đối chiếu danh mục trong `js/curriculum.js` với số bài chính thức của SGK **KHTN 6–9 Kết nối tri thức**, có một số điểm cần lưu ý để chuẩn hóa sau này:

| Khối | Trong `js/curriculum.js` hiện tại | Chuẩn SGK KHTN KNTT | Ghi chú cho dự án |
| :--- | :--- | :--- | :--- |
| **Lớp 6** | Bài 3 (Kính lúp & Kính hiển vi), Bài 8 (Các thể của chất) | **Bài 3** (Kính lúp), **Bài 4** (Kính hiển vi), **Bài 10** (Các thể của chất & sự chuyển thể) | Bài 5–8 SGK KNTT là phần **Đo lường** (chiều dài, khối lượng, thời gian, nhiệt độ). |
| **Lớp 7** | Bài 6 (Thử dẫn điện nước đường / nước muối), Bài 25 (Hô hấp), Bài 28–29 (Vận chuyển nước) | **Bài 6** không có TN ướt trong SGK; **Bài 24** (TH Quang hợp), **Bài 27** (TH Hô hấp), **Bài 32** (TH Vận chuyển nước) | TN dẫn điện Bài 6 nên gắn nhãn *Mở rộng minh họa*; cập nhật lại mã bài 24, 27, 32 cho đúng SGK KNTT. |
| **Lớp 8** | Bài 4 (BTKL), Bài 6 (Tốc độ), Bài 10 (Thang pH), Bài 11 (Oxide), Bài 12 (Muối) | **Bài 5** (BTKL), **Bài 7** (Tốc độ & xúc tác), **Bài 9** (Base & Thang pH), **Bài 10** (Oxide), **Bài 11** (Muối) | Số bài Hóa 8 trong `curriculum.js` đang bị lệch 1 số từ Bài 4 trở đi (do Bài 4 SGK là *Dung dịch và nồng độ*). |
| **Lớp 9** | Hóa học: Bài 18, 19, 23, 24, 26, 27, 29, 30, 31; Vật lí: Bài 11, 12 | **Khớp 100%** với SGK KHTN 9 KNTT | Có thể mở rộng thêm Vật lí 9: **Bài 5–9** (Quang học) và **Bài 14** (Cảm ứng điện từ). |

---

# KHỐI 6 — KHTN 6 KẾT NỐI TRI THỨC

## Phần 1: Tổng hợp thí nghiệm KHTN 6 Kết nối tri thức

| STT | Phân môn | Bài học | Tên thí nghiệm | Hóa chất & Dụng cụ chuẩn bị | Cách tiến hành |
| :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | Vật lí | Bài 5–8 | Thực hành đo chiều dài, khối lượng, thời gian, nhiệt độ | Thước thẳng (mm), cân đồng hồ/điện tử, đồng hồ bấm giây, nhiệt kế rượu/y tế, 3 cốc nước (lạnh, nguội, ấm). | Ước lượng đại lượng cần đo → chọn dụng cụ có GHĐ và ĐCNN phù hợp → đặt mắt vuông góc vạch chia để đọc và ghi kết quả (Bài 8: nhúng ngón tay cảm nhận rồi kiểm chứng bằng nhiệt kế). |
| 2 | Hóa học | Bài 10 | Tìm hiểu sự chuyển thể (nóng chảy, sôi, bay hơi, ngưng tụ) | Nến (paraffin) hoặc nước đá, nước cất, bát sứ/cốc thủy tinh, nhiệt kế, đèn cồn, giá đỡ. | Đun nóng chảy paraffin (hoặc nước đá) rồi để nguội quan sát rắn $\rightleftharpoons$ lỏng; đun sôi nước và đọc nhiệt kế thấy nhiệt độ giữ ổn định ở $100\,^\circ\text{C}$ khi đang sôi. |
| 3 | Hóa học | Bài 11 | Chứng minh không khí có hơi nước | 2 ống nghiệm có nút, nước pha màu, nước đá viên. | Cho nước đá vào ống nghiệm A, đậy nút; để ống B đối chứng ở nhiệt độ phòng. Quan sát bề mặt ngoài thành ống A thấy các giọt nước nhỏ ngưng tụ. |
| 4 | Hóa học | Bài 11 | Xác định % thể tích oxygen trong không khí | Chậu thủy tinh đựng nước (hoặc nước vôi trong), cây nến gắn đế nhựa, cốc thủy tinh hình trụ có vạch chia. | Đặt nến vào chậu nước, đốt nến rồi úp ngược cốc thủy tinh lên trên. Khi nến tắt, quan sát mực nước dâng lên trong cốc chiếm khoảng $1/5$ thể tích cốc. |
| 5 | Hóa học | Bài 11 *(Mở rộng SinHoLab)* | Thử tính chất duy trì sự cháy của khí oxygen | Bình khí oxygen ($\text{O}_2$), que đóm có tàn đỏ. | Mở nắp bình chứa khí $\text{O}_2$, đưa nhanh que đóm chỉ còn tàn đỏ vào bình và quan sát. |
| 6 | Hóa học | Bài 12 | Khảo sát tính dẫn điện / dẫn nhiệt của vật liệu | Mạch điện thử (pin, bóng đèn, dây nối); các mẫu kim loại, nhựa, gỗ, cao su, sứ; cốc nước nóng. | Lần lượt kẹp từng mẫu vật liệu vào mạch điện quan sát bóng đèn sáng/tắt; hoặc nhúng đồng thời thìa kim loại, nhựa, gỗ, sứ vào cốc nước nóng so sánh độ dẫn nhiệt. |
| 7 | Hóa học | Bài 13 | Tìm hiểu tính chất của đá vôi ($\text{CaCO}_3$) | Viên đá vôi, đinh sắt, dung dịch $\text{HCl}$ loãng (hoặc giấm ăn), ống hút nhỏ giọt, đĩa thủy tinh. | Dùng đinh sắt vạch lên bề mặt đá vôi kiểm tra độ cứng; sau đó nhỏ vài giọt dung dịch $\text{HCl}$ lên viên đá vôi và quan sát hiện tượng. |
| 8 | Hóa học | Bài 16 | Hòa tan chất rắn tạo dung dịch & phân biệt huyền phù | 3 ống nghiệm/cốc nước, muối ăn, đường, bột đá vôi (hoặc bột sắn dây), tinh thể thuốc tím $\text{KMnO}_4$, thìa. | Cho từng chất vào nước, khuấy/lắc đều 1–2 phút rồi để yên 2–3 phút và 30 phút. Quan sát độ đồng nhất, độ trong suốt và hiện tượng lắng cặn. |
| 9 | Hóa học | Bài 17 | Tách chất bằng phương pháp lọc | Hỗn hợp nước lẫn đất/cát, 2 cốc thủy tinh, phễu lọc, giấy lọc, giá đỡ. | Gấp giấy lọc đặt vào phễu, làm ướt nhẹ giấy lọc, rót từ từ hỗn hợp nước lẫn đất qua phễu lọc vào cốc hứng bên dưới. |
| 10 | Hóa học | Bài 17 | Tách chất bằng phương pháp cô cạn | Dung dịch nước muối ($\text{NaCl}$), bát sứ, đèn cồn, kiềng sắt, lưới tản nhiệt. | Rót dung dịch nước muối vào bát sứ, đun sôi nhẹ trên đèn cồn cho đến khi nước bay hơi hết, quan sát chất rắn còn lại dưới đáy bát. |
| 11 | Hóa học | Bài 17 | Tách chất bằng phương pháp chiết | Nước, dầu ăn, chai nhựa 500 mL, phễu chiết có khóa, giá đỡ, cốc hứng. | Lắc đều dầu ăn và nước, đổ vào phễu chiết, để yên cho tách thành 2 lớp rõ rệt. Mở khóa phễu chiết cho lớp nước ở dưới chảy hết vào cốc rồi khóa lại, giữ lớp dầu ăn ở trên. |
| 12 | Vật lí | Bài 40 | Nhận biết tác dụng của lực | Xe lăn, lò xo lá tròn, thanh nam châm, viên bi sắt. | Dùng tay đẩy/kéo xe lăn, ép lò xo lá tròn, đưa nam châm lại gần bi sắt để quan sát sự biến đổi chuyển động và biến dạng của vật. |
| 13 | Vật lí | Bài 42 | Khảo sát độ dãn của lò xo | Giá thí nghiệm, lò xo xoắn, thước thẳng chia tới mm, các quả nặng giống nhau (50 g). | Đo chiều dài tự nhiên $l_0$; lần lượt treo 1, 2, 3 quả nặng, đo chiều dài $l$ tương ứng và tính độ dãn $\Delta l = l - l_0$. |
| 14 | Vật lí | Bài 43 | Thực hành đo lực / trọng lượng bằng lực kế | Lực kế lò xo, các vật mẫu (hộp bút, sách, quả nặng). | Hiệu chỉnh kim lực kế về vạch 0, ước lượng trọng lượng vật, treo vật thẳng đứng vào móc lực kế và đọc số chỉ theo phương vuông góc. |
| 15 | Vật lí | Bài 45 | Khảo sát lực cản của nước | Lực kế, máng chứa nước (và máng không nước), 2 tấm cản có diện tích mặt cắt khác nhau. | Kéo vật chuyển động đều trong không khí và trong nước bằng lực kế; đổi tấm cản có diện tích lớn hơn và so sánh số chỉ lực kế. |

## Phần 2: Kiến thức đi kèm với từng thí nghiệm (KHTN 6)

- **Bài 5–8 (Đo lường)**: Đơn vị chuẩn SI gồm mét ($\text{m}$), kilôgam ($\text{kg}$), giây ($\text{s}$), độ C ($^\circ\text{C}$) / Kelvin ($\text{K}$). Sai số giảm thiểu khi chọn đúng GHĐ, ĐCNN và đặt mắt vuông góc.
- **Bài 10 (Chuyển thể)**: Nóng chảy (rắn $\to$ lỏng), đông đặc (lỏng $\to$ rắn), bay hơi (lỏng $\to$ hơi ở mọi nhiệt độ), sôi (bay hơi cả trong lòng và mặt thoáng ở nhiệt độ xác định — nước sôi ở $100\,^\circ\text{C}$), ngưng tụ (hơi $\to$ lỏng). Đây đều là **biến đổi vật lí** (không tạo chất mới).
- **Bài 11 (Oxygen & Không khí)**: Không khí là hỗn hợp gồm khoảng $78\%$ nitrogen, $21\%$ oxygen và $1\%$ các khí khác ($\text{CO}_2$, hơi nước, khí hiếm). Oxygen ($\text{O}_2$) duy trì sự hô hấp và sự cháy (làm bùng cháy que đóm tàn đỏ).
- **Bài 12–13 (Vật liệu & Đá vôi)**: Kim loại dẫn điện, dẫn nhiệt tốt; nhựa, gỗ, cao su, sứ cách điện/nhiệt. Đá vôi ($\text{CaCO}_3$) cứng vừa phải, tác dụng với acid ($\text{HCl}$/giấm ăn) sủi bọt khí $\text{CO}_2$: $\text{CaCO}_3 + 2\text{HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow$.
- **Bài 16–17 (Hỗn hợp & Tách chất)**:
  - **Dung dịch**: hỗn hợp đồng nhất của chất tan và dung môi (muối/đường/$\text{KMnO}_4$ trong nước).
  - **Huyền phù**: chất rắn không tan lơ lửng trong chất lỏng (nước phù sa, bột sắn dây) $\to$ tách bằng **lọc**.
  - **Nhũ tương**: chất lỏng không tan phân tán trong chất lỏng khác (dầu ăn và nước) $\to$ tách bằng **chiết**.
  - **Chất rắn không bay hơi tan trong nước** (nước muối) $\to$ tách bằng **cô cạn**.
- **Bài 40–45 (Lực)**: Lực có thể làm vật biến dạng hoặc thay đổi tốc độ/hướng chuyển động. Độ dãn lò xo $\Delta l = l - l_0$ tỉ lệ thuận với khối lượng vật treo (trong giới hạn đàn hồi). Trọng lượng $P = 10 \cdot m$ (đơn vị Newton, $\text{N}$). Lực cản của nước phụ thuộc diện tích mặt cản và hình dạng vật (ứng dụng thiết kế hình khí động học/thủy động học cho tàu thuyền, cá).

## Phần 3: Lý thuyết căn bản KHTN 6 (để tham khảo / mở rộng)

- **Bài 1–4**: KHTN nghiên cứu các sự vật, hiện tượng tự nhiên (Vật lí, Hóa học, Sinh học, Khoa học Trái Đất, Thiên văn học). Quy tắc an toàn phòng thực hành (biển cảnh báo hóa chất độc, dễ cháy, ăn mòn, điện cao áp). Cách sử dụng kính lúp (phóng đại $3\times$–$20\times$) và kính hiển vi quang học (phóng đại $40\times$–$3000\times$).
- **Bài 9, 14, 15**: Sự đa dạng của chất (tính chất vật lí & tính chất hóa học); Nhiên liệu (rắn, lỏng, khí) và sử dụng tiết kiệm, an toàn; Lương thực – thực phẩm (carbohydrate, protein, lipid, vitamin).
- **Bài 41, 44**: Biểu diễn lực bằng mũi tên (gốc tại điểm đặt, phương, chiều, độ dài tỉ lệ độ lớn). Lực ma sát (ma sát nghỉ, ma sát trượt, ma sát lăn) — khi nào có ích, khi nào có hại.
- **Bài 46–51 (Chương 9 – Năng lượng)**: Các dạng năng lượng (động năng, thế năng, nhiệt năng, điện năng, quang năng, hóa năng); Định luật bảo toàn năng lượng; Năng lượng hao phí; Năng lượng tái tạo (Mặt Trời, gió, thủy triều, sinh khối) và tiết kiệm năng lượng.

---

# KHỐI 7 — KHTN 7 KẾT NỐI TRI THỨC

## Phần 1: Tổng hợp thí nghiệm KHTN 7 Kết nối tri thức

| STT | Phân môn | Bài học | Tên thí nghiệm | Hóa chất & Dụng cụ chuẩn bị | Cách tiến hành |
| :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | Hóa học *(Mở rộng)* | Bài 6 *(Mở rộng SinHoLab)* | So sánh tính dẫn điện của hợp chất ion và cộng hóa trị | Cốc nước đường, cốc nước muối ăn ($\text{NaCl}$), bộ thử dẫn điện có đèn LED/bóng đèn. | Nhúng hai điện cực lần lượt vào cốc nước đường và cốc nước muối, quan sát đèn LED sáng hay tắt *(Lưu ý: SGK KNTT Bài 6 chỉ trình bày lý thuyết mô hình liên kết)*. |
| 2 | Vật lí | Bài 9 | Đo tốc độ bằng đồng hồ bấm giây & cổng quang điện | Ô tô đồ chơi / viên bi thép, máng nghiêng, thước thẳng, đồng hồ bấm giây; hoặc 2 cổng quang điện + đồng hồ đo thời gian hiện số. | Đo quãng đường $s$ giữa 2 vạch (hoặc 2 cổng quang điện), thả vật chuyển động, đo thời gian $t$ đi hết quãng đường (lặp lại 3 lần lấy trung bình) rồi tính $v = s/t$. |
| 3 | Vật lí | Bài 12 | Sóng âm và môi trường truyền âm | Đàn ghi-ta / âm thoa, búa cao su; hộp kín đựng đồng hồ báo thức, chậu nước. | Gảy dây đàn/gõ âm thoa quan sát sự rung động và lắng nghe âm; nhúng hộp kín có đồng hồ đang reo vào chậu nước để kiểm chứng âm truyền qua chất rắn, lỏng, khí. |
| 4 | Vật lí | Bài 13 | Khảo sát độ to và độ cao của âm | Thước thép đàn hồi gắn cố định một đầu trên mép bàn, trống, dùi trống. | Bật nhẹ và bật mạnh thước thép để so sánh biên độ dao động với độ to; thay đổi chiều dài phần thước nhô ra để so sánh tần số dao động với độ cao (trầm/bổng). |
| 5 | Vật lí | Bài 14 | Phản xạ âm và vật liệu cách âm | Hộp vật liệu cách âm, đồng hồ, tấm gỗ nhẵn, tấm gỗ sần sùi, tấm xốp mềm. | Đặt lần lượt từng tấm chắn phản xạ âm từ nguồn âm tới tai/cảm biến để so sánh vật phản xạ âm tốt (cứng, nhẵn) và vật hấp thụ âm tốt (mềm, xốp, gồ ghề). |
| 6 | Vật lí | Bài 15 | Năng lượng ánh sáng, tia sáng và vùng tối | Pin mặt trời nối điện kế, đèn pin, tấm bìa khoét lỗ nhỏ, vật cản sáng, màn chắn. | Chiếu đèn vào pin mặt trời quan sát kim điện kế lệch; chiếu đèn qua lỗ nhỏ tạo chùm sáng hẹp; đặt vật cản trước đèn quan sát vùng tối và vùng nửa tối trên màn. |
| 7 | Vật lí | Bài 16 | Kiểm chứng định luật phản xạ ánh sáng | Đèn chiếu tia sáng hẹp, gương phẳng, bảng chia độ gấp được làm 2 nửa. | Chiếu tia tới hợp với pháp tuyến góc $i$ ($20^\circ, 40^\circ, 60^\circ$), đo góc phản xạ $i'$ tương ứng; xoay nửa phải của bảng chia độ kiểm tra tia phản xạ nằm trong mặt phẳng tới. |
| 8 | Vật lí | Bài 17 | Khảo sát ảnh của vật qua gương phẳng | Tấm kính phẳng trong suốt (đóng vai trò gương), 2 cây nến giống nhau, thước thẳng, màn chắn. | Đặt nến A trước tấm kính, đặt nến B phía sau trùng khít với ảnh của A; đo khoảng cách từ A và B tới kính ($d = d'$); đặt màn chắn ở vị trí ảnh kiểm tra ảnh ảo. |
| 9 | Vật lí | Bài 18 *(File 1)* | Tính chất từ của nam châm (Kim nam châm tự do) | Kim nam châm đặt cân bằng trên mũi nhọn, 2 thanh nam châm thẳng, giá treo. | Đặt kim nam châm nằm cân bằng tự do, quan sát hướng chỉ Bắc–Nam; đẩy nhẹ cho kim quay rồi buông tay quan sát lại hướng khi cân bằng. Đưa 2 thanh nam châm lại gần nhau kiểm tra cực cùng tên đẩy, khác tên hút. |
| 10 | Vật lí | Bài 19 *(File 1)* | Thí nghiệm Oersted về từ trường của dòng điện | Nguồn điện, công tắc K, đoạn dây dẫn thẳng AB, kim nam châm đặt song song ngay dưới dây AB, điện kế. | Bố trí sao cho khi K mở, dây AB song song với kim nam châm đứng yên. Đóng khóa K cho dòng điện chạy qua AB và quan sát sự lệch của kim nam châm. |
| 11 | Vật lí | Bài 19 *(File 1)* | Tạo từ phổ của nam châm bằng mạt sắt | Thanh nam châm thẳng (hoặc chữ U), tấm nhựa trong/bìa mỏng, mạt sắt, giấy trắng. | B1: Đặt nam châm nằm ngang trên bàn → B2: Đặt tấm nhựa lên trên → B3: Rắc đều lớp mạt sắt mỏng → B4: Gõ nhẹ và đều vào tấm nhựa → B5: Quan sát hình ảnh từ phổ. |
| 12 | Vật lí | Bài 19 *(File 1)* | Vẽ đường sức từ và xác định chiều đường sức từ | Thanh nam châm thẳng, tấm nhựa đã tạo từ phổ, bút dạ, kim nam châm nhỏ. | Dùng bút tô dọc các đường mạt sắt nối từ cực này sang cực kia; đặt kim nam châm nhỏ tại nhiều vị trí trên cùng một đường sức từ và đánh dấu mũi tên theo chiều từ cực Nam đến cực Bắc của kim nam châm. |
| 13 | Vật lí | Bài 20 | Chế tạo nam châm điện đơn giản | Dây đồng cách điện quấn quanh ống nhựa, đinh sắt dài (lõi sắt non), nguồn pin, công tắc, kẹp giấy/đinh sắt nhỏ. | Đóng khóa K đưa đầu đinh sắt lại gần kẹp giấy (hút được); ngắt khóa K (kẹp giấy rơi xuống). Thử tăng số vòng dây hoặc số pin để quan sát lực hút mạnh lên. |
| 14 | Sinh–Hóa | Bài 24 | Thực hành: Chứng minh quang hợp ở cây xanh | Cây khoai lang, băng giấy đen, đèn 500 W, cồn $90^\circ$, đèn cồn, cốc nước nóng, **dung dịch iodine**; cành rong đuôi chó, phễu, ống nghiệm, que đóm tàn đỏ. | (1) Che một phần lá bằng băng đen, chiếu sáng, đun cách thủy lá trong cồn tẩy diệp lục, rửa sạch rồi nhỏ dung dịch iodine (phần không che hóa xanh tím). (2) Thu khí thoát ra từ rong đuôi chó khi chiếu sáng, thử bằng que đóm tàn đỏ (bùng cháy). |
| 15 | Sinh–Hóa | Bài 27 | Thực hành: Chứng minh hô hấp ở thực vật | Hạt đậu xanh/đỏ đang nảy mầm, 2 chuông thủy tinh A và B, cốc đựng **nước vôi trong** $\text{Ca(OH)}_2$, bông ẩm. | Đặt cốc nước vôi trong cùng đĩa hạt nảy mầm vào chuông A; chuông B chỉ có cốc nước vôi trong (đối chứng). Sau 1–2 giờ quan sát lớp váng trắng đục trên mặt cốc nước vôi trong ở chuông A. |
| 16 | Sinh–Hóa | Bài 32 | Thực hành: Thân vận chuyển nước và lá thoát hơi nước | 2 cốc nước pha màu (đỏ/xanh), cành hoa trắng / cây cần tây, dao mổ, kính lúp; 2 chậu cây (A ngắt hết lá, B nguyên lá), 2 túi nylon trong suốt. | Cắm hoa trắng vào cốc nước màu, quan sát cánh hoa đổi màu và cắt ngang thân soi bó mạch gỗ bằng kính lúp; trùm túi nylon lên chậu A và B, quan sát hơi nước đọng bên trong túi ở chậu B. |

## Phần 2: Kiến thức đi kèm với từng thí nghiệm (KHTN 7)

- **Bài 6 *(Mở rộng)***: Hợp chất ion (như $\text{NaCl}$) khi tan trong nước phân li thành ion tự do ($\text{Na}^+, \text{Cl}^-$) nên dẫn điện; hợp chất cộng hóa trị (như đường saccharose) tồn tại ở dạng phân tử trung hòa nên dung dịch không dẫn điện.
- **Bài 9 (Đo tốc độ)**: Tốc độ $v = \frac{s}{t}$ (đơn vị $\text{m/s}$ hoặc $\text{km/h}$; $1\,\text{m/s} = 3{,}6\,\text{km/h}$). Cổng quang điện kết hợp đồng hồ hiện số giúp loại bỏ sai số phản xạ tay người.
- **Bài 12–14 (Âm thanh)**: Nguồn âm là vật dao động; sóng âm truyền được trong rắn, lỏng, khí ($v_{\text{rắn}} > v_{\text{lỏng}} > v_{\text{khí}}$) và **không truyền được trong chân không**. Biên độ càng lớn $\to$ âm càng to ($\text{dB}$); tần số $f$ ($\text{Hz}$) càng lớn $\to$ âm càng bổng. Tiếng vang nghe được khi âm phản xạ tới tai chậm hơn âm trực tiếp ít nhất $1/15\,\text{s}$.
- **Bài 15–17 (Ánh sáng)**: Ánh sáng truyền thẳng trong môi trường trong suốt, đồng tính. **Định luật phản xạ ánh sáng**: tia phản xạ nằm trong mặt phẳng tới và góc phản xạ bằng góc tới ($i' = i$). Ảnh qua gương phẳng là ảnh ảo, không hứng được trên màn, có kích thước bằng vật và đối xứng với vật qua gương ($d' = d$).
- **Bài 18–20 (Từ học)**:
  - Kim nam châm tự do luôn định hướng Bắc–Nam địa lí (vì Trái Đất là một nam châm khổng lồ). Các cực cùng tên đẩy nhau, khác tên hút nhau.
  - **Thí nghiệm Oersted**: Vùng không gian bao quanh dây dẫn mang dòng điện có **từ trường** tác dụng lực từ lên kim nam châm.
  - **Từ phổ & Đường sức từ**: Nơi mạt sắt dày thì từ trường mạnh, nơi thưa thì từ trường yếu. Bên ngoài thanh nam châm, đường sức từ có chiều **đi ra từ cực Bắc (N) và đi vào cực Nam (S)**.
  - **Nam châm điện**: Có từ tính khi có dòng điện chạy qua, mất từ tính khi ngắt điện; lực từ tăng khi tăng cường độ dòng điện hoặc tăng số vòng dây.
- **Bài 24, 27, 32 (Thực hành Sinh–Hóa)**: Quang hợp tạo tinh bột (làm dung dịch iodine hóa xanh tím) và thải $\text{O}_2$ (làm bùng cháy tàn đóm). Hô hấp ở hạt nảy mầm thải $\text{CO}_2$ làm đục nước vôi trong: $\text{CO}_2 + \text{Ca(OH)}_2 \to \text{CaCO}_3\downarrow + \text{H}_2\text{O}$. Nước và muối khoáng vận chuyển theo chiều từ dưới lên qua mạch gỗ.

## Phần 3: Lý thuyết căn bản KHTN 7 (để tham khảo / mở rộng)

- **Bài 1**: Phương pháp tìm hiểu tự nhiên (quan sát $\to$ đặt câu hỏi $\to$ giả thuyết $\to$ kiểm chứng $\to$ kết luận) và kĩ năng khoa học.
- **Bài 2–4 (Hóa học)**: Cấu tạo nguyên tử (hạt nhân gồm proton $+$ và neutron không mang điện; vỏ gồm electron $-$); Khối lượng nguyên tử ($\text{amu}$); Nguyên tố hóa học; Bảng tuần hoàn (ô, chu kì, nhóm, phân biệt kim loại – phi kim – khí hiếm).
- **Bài 5–7 (Hóa học)**: Phân tử, đơn chất, hợp chất; Liên kết ion (cho–nhận electron giữa kim loại và phi kim) & Liên kết cộng hóa trị (dùng chung electron giữa các phi kim); Quy tắc hóa trị ($a \times x = b \times y$), lập công thức hóa học và tính % khối lượng nguyên tố.
- **Bài 8, 10, 11 (Vật lí)**: Đồ thị quãng đường – thời gian ($s$–$t$), tốc độ và an toàn giao thông (khoảng cách an toàn).

---

# KHỐI 8 — KHTN 8 KẾT NỐI TRI THỨC

## Phần 1: Tổng hợp thí nghiệm KHTN 8 Kết nối tri thức

### 1A. Phân môn Hóa học (Lớp 8)

| STT | Bài học | Tên thí nghiệm | Hóa chất & Dụng cụ chuẩn bị | Cách tiến hành |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Bài 1 | Làm quen thiết bị đo pH và dụng cụ phòng TN | Thiết bị đo pH, các mẫu nước (nước máy, nước mưa, nước chanh, nước vôi trong), ampe kế, vôn kế. | Nhúng đầu đo pH vào từng mẫu dung dịch, đọc giá trị hiển thị; quan sát giới hạn đo và độ chia nhỏ nhất của ampe kế, vôn kế. |
| 2 | Bài 2 | Phân biệt biến đổi vật lí và biến đổi hóa học ($\text{Fe} + \text{S}$) | Nước đá, cốc, đèn cồn; bột sắt ($\text{Fe}$) và bột lưu huỳnh ($\text{S}$) tỉ lệ khối lượng $7:4$, ống nghiệm chịu nhiệt, nam châm. | (1) Đun nước đá nóng chảy rồi sôi (biến đổi vật lí). (2) Trộn bột $\text{Fe} + \text{S}$ chia 2 phần: phần 1 đưa nam châm lại gần (hút $\text{Fe}$); phần 2 đun nóng mạnh trong ống nghiệm tới khi nóng đỏ, để nguội rồi thử lại bằng nam châm. |
| 3 | Bài 5 | Kiểm chứng Định luật bảo toàn khối lượng | Dung dịch $\text{BaCl}_2$, dung dịch $\text{Na}_2\text{SO}_4$, 2 cốc thủy tinh, cân điện tử. | Đặt cả 2 cốc chứa riêng 2 dung dịch lên cân điện tử, ghi tổng khối lượng $m_1$. Rót cốc này vào cốc kia rồi đặt cả 2 cốc lên cân, ghi tổng khối lượng $m_2$. |
| 4 | Bài 7 | Các yếu tố ảnh hưởng đến tốc độ phản ứng (4 TN) | (1) $\text{HCl}\ 0{,}1\,\text{M}$ và $1\,\text{M}$, 2 đinh sắt; (2) Viên C sủi, nước nóng/lạnh; (3) $\text{HCl}\ 0{,}1\,\text{M}$, đá vôi dạng viên & dạng bột; (4) $\text{H}_2\text{O}_2\ 3\%$, bột $\text{MnO}_2$. | Tiến hành song song từng cặp đối chứng: (1) so sánh nồng độ; (2) so sánh nhiệt độ; (3) so sánh diện tích bề mặt tiếp xúc; (4) so sánh có/không có chất xúc tác $\text{MnO}_2$ (có thể thử khí thoát ra bằng que đóm tàn đỏ). |
| 5 | Bài 8 | Tính chất hóa học của Acid | Dung dịch $\text{HCl}\ 1\,\text{M}$, giấy quỳ tím, mảnh kẽm ($\text{Zn}$), đinh sắt ($\text{Fe}$), ống nghiệm, ống nhỏ giọt. | (1) Nhỏ dung dịch $\text{HCl}$ lên giấy quỳ tím. (2) Cho lần lượt mảnh $\text{Zn}$ và đinh $\text{Fe}$ vào 2 ống nghiệm đựng $2\,\text{mL}$ dung dịch $\text{HCl}$. |
| 6 | Bài 9 | Tính chất hóa học của Base & Đo thang pH | Dung dịch $\text{NaOH}$ loãng, $\text{HCl}$ loãng, quỳ tím, phenolphthalein; giấy pH + bảng màu chuẩn, 6 mẫu dung dịch đời sống (chanh, giấm, nước lọc, nước ngọt, nước rửa bát, baking soda). | (1) Nhỏ $\text{NaOH}$ lên quỳ tím; cho vài giọt phenolphthalein vào $\text{NaOH}$ (hóa hồng) rồi nhỏ từ từ $\text{HCl}$ tới khi mất màu. (2) Nhỏ từng mẫu dung dịch lên giấy pH, đối chiếu bảng màu xác định giá trị pH. |
| 7 | Bài 10 | Tính chất hóa học của Oxide ($\text{CO}_2$ và $\text{CuO}$) | Đá vôi, $\text{HCl}\ 0{,}1\,\text{M}$, nước vôi trong $\text{Ca(OH)}_2$, ống dẫn chữ L; bột $\text{CuO}$, dung dịch $\text{H}_2\text{SO}_4$ loãng, ống nghiệm. | (1) Điều chế $\text{CO}_2$ từ đá vôi + $\text{HCl}$ dẫn qua nước vôi trong. (2) Cho một ít bột $\text{CuO}$ màu đen vào ống nghiệm, thêm $2\,\text{mL}$ dung dịch $\text{H}_2\text{SO}_4$ loãng, lắc nhẹ. |
| 8 | Bài 11 | Tính chất hóa học của Muối (4 ống nghiệm) | Dung dịch $\text{CuSO}_4$, đinh sắt sạch; $\text{BaCl}_2$, $\text{H}_2\text{SO}_4$ loãng, $\text{Na}_2\text{SO}_4$, $\text{NaOH}$ loãng; 4 ống nghiệm. | Ống 1: Ngâm đinh sắt vào $\text{CuSO}_4$. Ống 2: $\text{BaCl}_2 + \text{H}_2\text{SO}_4$. Ống 3: $\text{BaCl}_2 + \text{Na}_2\text{SO}_4$. Ống 4: $\text{CuSO}_4 + \text{NaOH}$. Quan sát kết tủa và sự đổi màu. |

### 1B. Phân môn Vật lí (Lớp 8)

| STT | Bài học | Tên thí nghiệm | Dụng cụ chuẩn bị | Cách tiến hành |
| :---: | :--- | :--- | :--- | :--- |
| 9 | Bài 13–14 | Thực hành xác định khối lượng riêng | Cân điện tử, thước đo mm, ống đong, bình tràn, khối gỗ hình hộp, nước, hòn sỏi/vật bất kì. | Đo khối lượng $m$ bằng cân điện tử; xác định thể tích $V$ (đo kích thước hình hộp, đọc ống đong hoặc dùng bình tràn); tính $D = m/V$ (lặp lại 3 lần lấy trung bình). |
| 10 | Bài 15 | Khảo sát áp suất trên một bề mặt | 2 khối sắt hình hộp chữ nhật giống nhau, khay nhựa trong đựng bột mịn/cát mịn. | Đặt 1 khối sắt nằm ngang, đặt chồng 2 khối sắt (tăng áp lực $F$), đặt dựng đứng 1 khối sắt (giảm diện tích $S$); đo độ lún vào lớp bột trong 3 trường hợp. |
| 11 | Bài 16 | Khảo sát áp suất chất lỏng | Bình trụ có lỗ đáy C và các lỗ A, B ở thành bình bịt màng cao su mỏng, nước. | Đổ nước vào bình, quan sát sự biến dạng (độ phồng ra ngoài) của các màng cao su ở đáy và thành bình theo độ sâu khác nhau. |
| 12 | Bài 17 | Kiểm chứng Lực đẩy Archimedes | Lực kế 2 N, quả nặng, bình tràn đựng đầy nước, cốc hứng, giá đỡ. | Đo trọng lượng vật ngoài không khí ($P_1$); nhúng chìm vật vào bình tràn, đọc số chỉ lực kế ($P_2$) và đo trọng lượng phần nước tràn ra ($P_{\text{nước}}$). So sánh $F_A = P_1 - P_2$ với $P_{\text{nước}}$. |
| 13 | Bài 18–19 | Tác dụng làm quay của lực (Moment lực) & Đòn bẩy | Thanh nhựa có lỗ cách đều, trục quay cố định, lực kế, các quả nặng có móc treo. | Treo quả nặng ở các vị trí khác nhau (thay đổi khoảng cách tới trục quay $d$ và độ lớn lực $F$) để khảo sát sự cân bằng và đổi hướng lực của đòn bẩy. |
| 14 | Bài 20 | Hiện tượng nhiễm điện do cọ xát | Đũa nhựa, đũa thủy tinh, mảnh len/lụa, giấy vụn, giá treo. | Cọ xát đũa nhựa vào mảnh len rồi đưa lại gần giấy vụn (hút); treo đũa nhựa đã cọ xát rồi đưa đũa nhựa/thủy tinh khác đã cọ xát lại gần để quan sát hút/đẩy. |
| 15 | Bài 22 *(File 1)* | Mắc mạch điện đơn giản | Nguồn pin, bóng đèn, công tắc K, dây nối. | Mắc nối tiếp pin, công tắc, bóng đèn thành mạch kín theo sơ đồ; kiểm tra các chốt nối và đóng công tắc K để đèn sáng. |
| 16 | Bài 23 *(File 1)* | Tác dụng nhiệt của dòng điện | Nguồn 9 V, dây nối, công tắc K, sợi dây hợp kim Nicrom ($\text{Ni–Cr}$) AB, vài mảnh giấy nhỏ, điện trở R bảo vệ. | Lắp mạch theo Hình 23.1 SGK, đặt các mảnh giấy vắt lên dây Nicrom AB. Đóng công tắc K và quan sát hiện tượng xảy ra với mảnh giấy. |
| 17 | Bài 23 *(File 1)* | Tác dụng phát sáng của dòng điện (Đèn LED) | Nguồn 3 V, đèn điốt phát quang D (đèn LED), điện trở R bảo vệ, công tắc K, dây nối. | Lắp mạch theo Hình 23.2, đóng K quan sát đèn LED. Sau đó đảo ngược hai đầu dây nối của đèn LED, đóng K và quan sát lại. |
| 18 | Bài 23 *(File 1)* | Tác dụng hóa học của dòng điện | Nguồn 6 V, bóng đèn pin D, công tắc K, bình đựng dung dịch $\text{CuSO}_4$, hai thỏi than (điện cực), dây nối. | Lắp mạch theo Hình 23.4, đóng K quan sát đèn D sáng; sau vài phút nhấc thỏi than nối với cực âm nguồn điện ra ngoài và quan sát lớp phủ trên bề mặt. |
| 19 | Bài 24–25 *(File 1)* | Khảo sát & Thực hành đo Cường độ dòng điện và Hiệu điện thế | Nguồn pin ($1{,}5\,\text{V}; 3\,\text{V}; 4{,}5\,\text{V}$), biến trở, ampe kế, vôn kế, bóng đèn $2{,}5\,\text{V}$, công tắc, dây nối. | (1) Đóng K, dịch chuyển con chạy biến trở, quan sát độ sáng bóng đèn và số chỉ ampe kế. (2) Lần lượt thay nguồn $1{,}5\,\text{V}; 3\,\text{V}; 4{,}5\,\text{V}$, giữ nguyên biến trở, đọc số chỉ vôn kế và ampe kế. |
| 20 | Bài 27 | Thực hành đo năng lượng nhiệt bằng joulemeter | Bình nhiệt lượng kế có dây đốt & que khuấy, nhiệt kế, joulemeter, nguồn 12 V, dây nối, nước sạch. | Cấp điện đun nước, khuấy đều và ghi số chỉ joulemeter khi nhiệt độ nước tăng thêm $3\,^\circ\text{C}, 6\,^\circ\text{C}, 9\,^\circ\text{C}$; lặp lại với khối lượng nước lớn hơn. |
| 21 | Bài 28–29 | Sự truyền nhiệt & Sự nở vì nhiệt | Thanh đồng gắn đinh sắt bằng sáp, đèn cồn; bộ thanh kim loại (nhôm, đồng, sắt); bình nước màu có ống thủy tinh xuyên nút. | (1) Đun một đầu thanh đồng quan sát thứ tự các đinh rơi xuống (dẫn nhiệt). (2) Nung nóng các thanh kim loại và nhúng bình nước màu vào nước nóng/lạnh quan sát sự nở dài và mực nước dâng/hạ. |

## Phần 2: Kiến thức đi kèm với từng thí nghiệm (KHTN 8)

### Hóa học 8
- **Bài 2 (Phản ứng hóa học)**: Biến đổi hóa học tạo ra chất mới. Đun nóng $\text{Fe}$ và $\text{S}$ tạo sắt(II) sulfide ($\text{FeS}$) màu xám đen, **không còn bị nam châm hút**: $\text{Fe} + \text{S} \xrightarrow{t^\circ} \text{FeS}$.
- **Bài 5 (Bảo toàn khối lượng)**: Tổng khối lượng các chất sản phẩm bằng tổng khối lượng các chất tham gia phản ứng: $m_{\text{BaCl}_2} + m_{\text{Na}_2\text{SO}_4} = m_{\text{BaSO}_4} + m_{\text{NaCl}}$. Phương trình: $\text{BaCl}_2 + \text{Na}_2\text{SO}_4 \to \text{BaSO}_4\downarrow + 2\text{NaCl}$.
- **Bài 7 (Tốc độ phản ứng)**: Tốc độ phản ứng tăng khi tăng nồng độ, tăng nhiệt độ, tăng diện tích bề mặt tiếp xúc hoặc dùng chất xúc tác phù hợp ($\text{MnO}_2$ tăng tốc phân hủy $2\text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{H}_2\text{O} + \text{O}_2\uparrow$, bản thân $\text{MnO}_2$ không bị tiêu hao sau phản ứng).
- **Bài 8 (Acid)**: Dung dịch acid làm quỳ tím hóa đỏ, tác dụng với nhiều kim loại (như $\text{Zn}, \text{Fe}, \text{Mg}, \text{Al}$) tạo muối và giải phóng khí $\text{H}_2$: $\text{Zn} + 2\text{HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow$; $\text{Fe} + 2\text{HCl} \to \text{FeCl}_2 + \text{H}_2\uparrow$.
- **Bài 9 (Base & Thang pH)**: Dung dịch base (kiềm) làm quỳ tím hóa xanh, phenolphthalein không màu hóa hồng; phản ứng trung hòa với acid tạo muối và nước ($\text{NaOH} + \text{HCl} \to \text{NaCl} + \text{H}_2\text{O}$). Thang pH từ 1–14: $\text{pH} < 7$ (acid), $\text{pH} = 7$ (trung tính), $\text{pH} > 7$ (base).
- **Bài 10 (Oxide)**:
  - Oxide acid tác dụng với dung dịch base tạo muối và nước: $\text{CO}_2 + \text{Ca(OH)}_2 \to \text{CaCO}_3\downarrow + \text{H}_2\text{O}$.
  - Oxide base tác dụng với dung dịch acid tạo muối và nước: $\text{CuO} + \text{H}_2\text{SO}_4 \to \text{CuSO}_4 + \text{H}_2\text{O}$ (dung dịch màu xanh lam).
- **Bài 11 (Muối)**:
  - Muối + Kim loại: $\text{Fe} + \text{CuSO}_4 \to \text{FeSO}_4 + \text{Cu}$ (lớp đồng đỏ bám ngoài đinh sắt).
  - Muối + Acid / Base / Muối (điều kiện phản ứng trao đổi: tạo kết tủa, chất khí hoặc nước):
    - $\text{BaCl}_2 + \text{H}_2\text{SO}_4 \to \text{BaSO}_4\downarrow (\text{trắng}) + 2\text{HCl}$
    - $\text{CuSO}_4 + 2\text{NaOH} \to \text{Cu(OH)}_2\downarrow (\text{xanh lam}) + \text{Na}_2\text{SO}_4$

### Vật lí 8
- **Bài 13–17 (Khối lượng riêng, Áp suất, Archimedes)**:
  - Khối lượng riêng: $D = \frac{m}{V}$ ($\text{kg/m}^3$ hoặc $\text{g/cm}^3$); Trọng lượng riêng: $d = 10D$.
  - Áp suất bề mặt: $p = \frac{F}{S}$ ($\text{Pa}$ hoặc $\text{N/m}^2$). Áp suất chất lỏng tác dụng theo mọi phương và tăng theo độ sâu.
  - Lực đẩy Archimedes: $F_A = d \cdot V$ (bằng trọng lượng phần chất lỏng bị vật chiếm chỗ). Vật nổi khi $d_{\text{vật}} < d_{\text{lỏng}}$.
- **Bài 18–19 (Moment lực & Đòn bẩy)**: Tác dụng làm quay phụ thuộc độ lớn lực và khoảng cách từ trục quay đến giá của lực. Đòn bẩy giúp thay đổi hướng và/hoặc được lợi về lực.
- **Bài 20–25 (Điện)**:
  - Có 2 loại điện tích (dương $+$, âm $-$); cùng dấu đẩy, trái dấu hút. Dòng điện là dòng chuyển dời có hướng của các hạt mang điện.
  - **Tác dụng của dòng điện**: Tác dụng nhiệt (dây Nicrom nóng đỏ đốt cháy giấy — ứng dụng bàn là, bếp điện); Tác dụng phát sáng (đèn LED chỉ cho dòng điện đi qua theo một chiều nhất định từ cực dương sang cực âm); Tác dụng hóa học (tách kim loại đồng màu đỏ bám vào thỏi than nối cực âm khi cho dòng điện qua dung dịch $\text{CuSO}_4$ — ứng dụng mạ điện).
  - **Cường độ dòng điện ($I$, đơn vị $\text{A}$)** đo bằng **ampe kế mắc nối tiếp** (số chỉ càng lớn $\to$ đèn sáng càng mạnh). **Hiệu điện thế ($U$, đơn vị $\text{V}$)** đo bằng **vôn kế mắc song song** (nguồn có $U$ càng lớn $\to$ tạo ra dòng điện có $I$ càng lớn).
- **Bài 27–29 (Nhiệt)**: Năng lượng nhiệt cần truyền cho vật tỉ lệ với khối lượng và độ tăng nhiệt độ. Ba hình thức truyền nhiệt: dẫn nhiệt (chất rắn), đối lưu (chất lỏng, khí), bức xạ nhiệt (truyền được trong chân không). Chất rắn, lỏng, khí nở ra khi nóng lên, co lại khi lạnh đi (khí nở nhiều nhất, rắn ít nhất).

## Phần 3: Lý thuyết căn bản KHTN 8 (để tham khảo / mở rộng)

- **Bài 3 (Mol & Tỉ khối)**: $1\text{ mol} = 6{,}022 \times 10^{23}$ hạt; $n = \frac{m}{M}$; thể tích mol khí ở điều kiện chuẩn ($25\,^\circ\text{C}, 1\text{ bar}$) là $24{,}79\,\text{L/mol}$ ($V = 24{,}79 \cdot n$); tỉ khối $d_{A/B} = \frac{M_A}{M_B}$.
- **Bài 4 (Dung dịch & Nồng độ)**: Độ tan $S = \frac{m_{\text{ct}}}{m_{\text{H}_2\text{O}}} \times 100$; Nồng độ phần trăm $C\% = \frac{m_{\text{ct}}}{m_{\text{dd}}} \times 100\%$; Nồng độ mol $C_M = \frac{n}{V}$.
- **Bài 6 (Tính theo PTHH)**: Tính lượng chất tham gia/sản phẩm theo tỉ lệ mol và hiệu suất phản ứng $H\% = \frac{m_{\text{TT}}}{m_{\text{LT}}} \times 100\%$.
- **Bài 12 (Phân bón hóa học)**: Phân đạm ($\text{N}$), phân lân ($\text{P}$), phân kali ($\text{K}$), phân NPK hỗn hợp, phân vi lượng và bảo vệ môi trường đất/nước.
- **Bài 21, 26**: Nguồn điện & vật dẫn/cách điện; Nội năng là tổng động năng và thế năng của các phân tử cấu tạo nên vật.

---

# KHỐI 9 — KHTN 9 KẾT NỐI TRI THỨC

## Phần 1: Tổng hợp thí nghiệm KHTN 9 Kết nối tri thức

### 1A. Phân môn Hóa học (Đủ 9 bài · 14 thí nghiệm chuẩn SGK KNTT)

| STT | Bài học & Vị trí SGK | Tên thí nghiệm | Hóa chất & Dụng cụ chuẩn bị | Cách tiến hành |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Bài 18 (HĐ tr.89) | Natri tác dụng với khí chlorine | Mẩu natri ($\text{Na}$), bình đựng khí chlorine ($\text{Cl}_2$, màu vàng lục), dụng cụ đun nóng. | Đun nóng chảy một mẩu natri rồi đưa nhanh vào bình đựng khí chlorine. |
| 2 | Bài 18 (HĐ tr.89) | Sắt tác dụng với khí chlorine | Dây sắt uốn hình lò xo, đèn cồn, bình đựng khí chlorine. | Đốt đầu dây sắt bằng đèn cồn đến nóng đỏ rồi đưa nhanh vào bình đựng khí chlorine. |
| 3 | Bài 19 (HĐ 1 tr.92) | Khảo sát phản ứng của $\text{Na, Fe, Cu}$ với nước | 1 mẩu natri bằng hạt đậu xanh, đinh sắt, dây đồng; 2 ống nghiệm đựng nước (1), (2); chậu thủy tinh đựng nước. | Cho mẩu natri vào chậu thủy tinh đựng nước; cho đinh sắt vào ống nghiệm (1) và dây đồng vào ống nghiệm (2). |
| 4 | Bài 19 (HĐ 2 tr.92) | Khảo sát phản ứng của $\text{Fe, Cu}$ với dung dịch acid | Đinh sắt, dây đồng; 2 ống nghiệm đựng cùng lượng dung dịch $\text{HCl}$ cùng nồng độ. | Cho đinh sắt và dây đồng vào từng ống nghiệm riêng biệt đựng dung dịch $\text{HCl}$. |
| 5 | Bài 19 (HĐ 1 tr.93) | So sánh mức độ hoạt động hóa học của $\text{Ag}$ và $\text{Cu}$ | Dây đồng uốn lò xo, dung dịch $\text{AgNO}_3\ 2\%$, ống nghiệm, panh. | Dùng panh kẹp dây đồng đã uốn hình lò xo đưa vào ống nghiệm chứa dung dịch $\text{AgNO}_3\ 2\%$. |
| 6 | Bài 23 (HĐ tr.109) | Tìm hiểu phản ứng cháy của butane | Bật lửa gas loại dài (chứa butane), bình tam giác chịu nhiệt sạch khô có nút, ống nghiệm đựng nước vôi trong. | Đưa đầu bật lửa vào miệng bình tam giác úp ngược, đánh lửa và giữ tới khi thành bình mờ đi thì dừng; quay xuôi bình, đổ nước vôi trong vào, đậy nút và lắc đều. |
| 7 | Bài 24 (HĐ tr.112) | Điều chế và thử tính chất của ethylene | Bình cầu có nhánh 250 mL đựng cồn $96^\circ$ và $\text{H}_2\text{SO}_4$ đặc (lắp theo Hình 24.1), ống dẫn đầu vuốt nhọn, ống dẫn chữ L, que đóm, ống nghiệm đựng nước bromine. | Đun nóng bình cầu tới khi khí ethylene sinh ra: đốt khí ở đầu ống vuốt nhọn bằng que đóm đang cháy; sau đó thay bằng ống chữ L dẫn khí qua ống nghiệm đựng nước bromine. |
| 8 | Bài 26 (HĐ 3 tr.119) | Tìm hiểu phản ứng cháy của ethylic alcohol | Ethylic alcohol (hoặc cồn $96^\circ$), bát sứ, que đóm dài. | Lấy khoảng $1\,\text{mL}$ ethylic alcohol (không lấy nhiều hơn) vào bát sứ và dùng que đóm dài để đốt cháy. |
| 9 | Bài 26 (HĐ tr.120) | Phản ứng giữa natri và ethylic alcohol | Ethylic alcohol tuyệt đối, kim loại natri, ống nghiệm, panh. | Cho khoảng $5\,\text{mL}$ ethylic alcohol tuyệt đối vào ống nghiệm; dùng panh kẹp mẩu natri bằng hạt ngô thả vào ống nghiệm. |
| 10 | Bài 27 (HĐ tr.124) | Tính chất hóa học của acetic acid (5 phép thử + mở rộng ester) | Dung dịch $\text{CH}_3\text{COOH}\ 10\%$, $\text{NaOH}\ 10\%$, mảnh $\text{Mg}$, bột $\text{CuO}$, đá vôi đập nhỏ, quỳ tím, phenolphthalein, đèn cồn, ống nghiệm, ống nhỏ giọt. | (1) Nhỏ acid lên quỳ tím; (2) $2\,\text{mL}$ acid + mảnh $\text{Mg}$; (3) $1/3$ thìa bột $\text{CuO}$ + $2\,\text{mL}$ acid đun nhẹ; (4) $1\,\text{mL}$ $\text{NaOH}\ 10\%$ + phenolphthalein, nhỏ từ từ acid tới mất màu; (5) Đá vôi đập nhỏ + acid. *(Mở rộng tr.125–126: đun acid + alcohol có $\text{H}_2\text{SO}_4$ đặc xúc tác tạo mùi thơm ester)*. |
| 11 | Bài 29 (HĐ tr.132) | Phản ứng tráng bạc của glucose | Dung dịch glucose $10\%$, $\text{AgNO}_3\ 1\%$, $\text{NH}_3\ 5\%$, cốc nước nóng ($70\text{–}80\,^\circ\text{C}$), ống nghiệm. | Cho $1\,\text{mL}$ $\text{AgNO}_3\ 1\%$ vào ống nghiệm; nhỏ từ từ $\text{NH}_3\ 5\%$ và lắc đều tới khi kết tủa tan hết; thêm $1\,\text{mL}$ glucose $10\%$, lắc đều; đặt ống vào cốc nước nóng ($70\text{–}80\,^\circ\text{C}$) và **để yên** khoảng 5 phút. |
| 12 | Bài 30 (HĐ 1 tr.136) | Phản ứng màu của hồ tinh bột với iodine | Dung dịch hồ tinh bột, dung dịch iodine, ống nghiệm. | Thêm $5\,\text{mL}$ hồ tinh bột vào ống nghiệm rồi nhỏ vài giọt dung dịch iodine vào. |
| 13 | Bài 30 (HĐ 2 tr.136) | Thủy phân tinh bột trong môi trường acid | Hồ tinh bột, $\text{HCl}\ 2\,\text{M}$, dung dịch iodine, 2 ống nghiệm (1), (2), cốc chịu nhiệt $100\,\text{mL}$, đèn cồn. | Cho $3\,\text{mL}$ hồ tinh bột vào mỗi ống; thêm $1\,\text{mL}$ $\text{HCl}\ 2\,\text{M}$ vào ống (1); đun cách thủy cả 2 ống trong cốc nước sôi khoảng 10 phút, để nguội rồi nhỏ vài giọt iodine vào cả 2 ống. |
| 14 | Bài 31 (HĐ tr.139) | Thí nghiệm về tính chất của protein | Lòng trắng trứng, dung dịch $\text{HCl}\ 1\,\text{M}$, 3 ống nghiệm, đèn cồn. | Lấy $2\,\text{mL}$ lòng trắng trứng vào mỗi ống: ống 1 thêm vài giọt $\text{HCl}\ 1\,\text{M}$; ống 2 hơ nóng nhẹ trên đèn cồn ~1 phút; ống 3 đun nóng mạnh trên ngọn lửa đèn cồn tới khi có mùi khét. |

### 1B. Phân môn Vật lí (Lớp 9)

| STT | Bài học | Tên thí nghiệm | Dụng cụ chuẩn bị | Cách tiến hành |
| :---: | :--- | :--- | :--- | :--- |
| 15 | Bài 5 | Khúc xạ ánh sáng (3 TN) | Bảng chia độ, bản bán trụ thủy tinh trong suốt, đèn 12 V–21 W có khe sáng hẹp, nguồn điện. | Chiếu tia sáng từ không khí vào bản bán trụ thủy tinh ở nhiều góc tới $i$ ($0^\circ, 20^\circ, 40^\circ, 60^\circ$), đo góc khúc xạ $r$, tính tỉ số $\sin i / \sin r$. |
| 16 | Bài 6 | Phản xạ toàn phần | Bảng chia độ, bản bán trụ thủy tinh, đèn chiếu khe sáng, nguồn điện. | Chiếu tia sáng truyền từ bản bán trụ thủy tinh ra không khí; tăng dần góc tới $i$ cho tới khi đạt góc tới hạn $i_{th}$ và quan sát tia khúc xạ biến mất hoàn toàn. |
| 17 | Bài 7 | Tán sắc ánh sáng qua lăng kính | Lăng kính thủy tinh đặt trên giá, đèn chiếu ánh sáng trắng có khe hẹp, màn hứng ảnh. | Chiếu chùm sáng trắng hẹp vào mặt bên lăng kính, hứng chùm tia ló trên màn để quan sát dải màu từ đỏ đến tím và độ lệch về phía đáy lăng kính. |
| 18 | Bài 8–9 | Khảo sát thấu kính & Thực hành đo tiêu cự TKHT | Nguồn sáng tia song song, thấu kính hội tụ (TKHT), thấu kính phân kì; giá quang học, vật sáng chữ F, màn ảnh, thước đo. | (Bài 8) Chiếu chùm song song qua TKHT và TKPK quan sát tia ló. (Bài 9 – Phương pháp Silbermann) Dịch chuyển vật và màn sao cho ảnh rõ nét cao bằng vật ($h' = h \Rightarrow d = d' = 2f$), đo $d, d'$ và tính $f = \frac{\bar{d}+\bar{d'}}{4}$. |
| 19 | Bài 11 *(File 1)* | Tìm hiểu tính chất của điện trở ($R_1, R_2, R_3$) | Nguồn DC 12 V, bóng đèn 2,5 V, 3 điện trở $R_1, R_2, R_3$, công tắc, dây nối. | Mắc $R_1$ nối tiếp bóng đèn theo Hình 11.1, đóng K quan sát độ sáng đèn; lần lượt thay $R_1$ bằng $R_2, R_3$ và so sánh độ sáng của đèn. |
| 20 | Bài 11 *(File 1)* | Định luật Ohm — Sự phụ thuộc của $I$ vào $U$ (Bảng 11.2) | Nguồn DC 12 V, biến trở $R_b$, ampe kế, vôn kế, điện trở $R$, công tắc, dây nối. | Mắc mạch theo Hình 11.2; đóng K, chỉnh biến trở để $U$ hai đầu đoạn mạch lần lượt là $0; 3; 6; 9; 12\,\text{V}$, ghi lại giá trị $I$ trên ampe kế tương ứng vào Bảng 11.2. |
| 21 | Bài 12 *(File 1)* | Đặc điểm đoạn mạch nối tiếp (Bảng 12.1) | Nguồn DC 12 V, 3 điện trở $R_1=6\,\Omega, R_2=10\,\Omega, R_3=16\,\Omega$, 2 ampe kế (GHĐ 3 A, ĐCNN 0,01 A), công tắc, dây nối. | Mắc nối tiếp từng cặp $(R_1, R_2)$, $(R_1, R_3)$, $(R_2, R_3)$ cùng 2 ampe kế $A_1, A_2$ theo Hình 12.2; đóng K đọc và so sánh số chỉ $I_1, I_2$ (mẫu: $0{,}75\,\text{A}; 0{,}54\,\text{A}; 0{,}46\,\text{A}$). |
| 22 | Bài 12 *(File 1)* | Đặc điểm đoạn mạch song song (Bảng 12.2) | Nguồn DC 6 V, 2 điện trở $R_1=10\,\Omega, R_2=6\,\Omega$, 3 ampe kế (GHĐ 3 A, ĐCNN 0,01 A), công tắc, dây nối. | Mắc song song $R_1, R_2$ cùng 3 ampe kế $A$ (mạch chính) và $A_1, A_2$ (2 nhánh) theo Hình 12.4; đóng K đọc giá trị (mẫu: $I=1{,}60\,\text{A}; I_1=0{,}60\,\text{A}; I_2=1{,}00\,\text{A}$). |
| 23 | Bài 14 | Cảm ứng điện từ & Tạo dòng điện xoay chiều (5 TN) | Thanh nam châm, nam châm điện, cuộn dây dẫn kín, điện kế / 2 đèn LED mắc song song ngược chiều, mô hình máy phát điện xoay chiều. | Đưa nam châm lại gần/ra xa cuộn dây; đóng/ngắt nam châm điện; quay nam châm trước cuộn dây gắn 2 đèn LED ngược chiều; làm biến dạng tiết diện cuộn dây trong từ trường và quan sát dòng điện cảm ứng. |

## Phần 2: Kiến thức đi kèm với từng thí nghiệm (KHTN 9)

### Hóa học 9
- **Bài 18 (Tính chất chung của kim loại)**: Kim loại có tính dẻo, dẫn điện, dẫn nhiệt, ánh kim; tác dụng với phi kim tạo muối:
  - $2\text{Na} + \text{Cl}_2 \xrightarrow{t^\circ} 2\text{NaCl}$ (tinh thể muối ăn màu trắng)
  - $2\text{Fe} + 3\text{Cl}_2 \xrightarrow{t^\circ} 2\text{FeCl}_3$ (muối màu nâu đỏ)
- **Bài 19 (Dãy hoạt động hóa học)**: Từ 3 TN suy ra $\text{Na} > \text{Fe} > \text{H} > \text{Cu} > \text{Ag}$. Dãy đầy đủ: **K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au**.
  - $2\text{Na} + 2\text{H}_2\text{O} \to 2\text{NaOH} + \text{H}_2\uparrow$ ($\text{Fe, Cu}$ không phản ứng nước thường).
  - $\text{Fe} + 2\text{HCl} \to \text{FeCl}_2 + \text{H}_2\uparrow$ ($\text{Cu}$ đứng sau $\text{H}$ nên không phản ứng).
  - $\text{Cu} + 2\text{AgNO}_3 \to \text{Cu(NO}_3)_2 + 2\text{Ag}$ (lớp bạc bám trên dây đồng, dung dịch chuyển xanh lam).
- **Bài 23 (Alkane)**: Hydrocarbon mạch hở chỉ có liên kết đơn ($\text{C}_n\text{H}_{2n+2}$). Cháy tỏa nhiều nhiệt tạo $\text{CO}_2$ và $\text{H}_2\text{O}$ (làm mờ thành bình và đục nước vôi trong):
  - $2\text{C}_4\text{H}_{10} + 13\text{O}_2 \xrightarrow{t^\circ} 8\text{CO}_2 + 10\text{H}_2\text{O}$
  - $\text{CO}_2 + \text{Ca(OH)}_2 \to \text{CaCO}_3\downarrow + \text{H}_2\text{O}$
- **Bài 24 (Alkene)**: Hydrocarbon có 1 liên kết đôi ($\text{C}_n\text{H}_{2n}, n \ge 2$). Ethylene ($\text{CH}_2=\text{CH}_2$) cháy sáng và làm mất màu nước bromine (phản ứng cộng):
  - $\text{C}_2\text{H}_4 + 3\text{O}_2 \xrightarrow{t^\circ} 2\text{CO}_2 + 2\text{H}_2\text{O}$
  - $\text{CH}_2=\text{CH}_2 + \text{Br}_2 \to \text{CH}_2\text{Br}-\text{CH}_2\text{Br}$
  - Ngoài ra có phản ứng cộng nước tạo ethylic alcohol và trùng hợp tạo nhựa PE.
- **Bài 26 (Ethylic alcohol – $\text{C}_2\text{H}_5\text{OH}$)**: Cháy ngọn lửa xanh lam tỏa nhiệt; phản ứng thế H ở nhóm $-\text{OH}$ với natri:
  - $\text{C}_2\text{H}_5\text{OH} + 3\text{O}_2 \xrightarrow{t^\circ} 2\text{CO}_2 + 3\text{H}_2\text{O}$
  - $\text{C}_2\text{H}_5\text{OH} + \text{Na} \to \text{C}_2\text{H}_5\text{ONa} + \frac{1}{2}\text{H}_2\uparrow$
  - *Lưu ý an toàn*: Không dùng bật lửa đốt trực tiếp cồn, không rót thêm cồn khi đang cháy.
- **Bài 27 (Acetic acid – $\text{CH}_3\text{COOH}$)**: Có nhóm $-\text{COOH}$ quyết định tính acid đầy đủ:
  1. Làm quỳ tím hóa đỏ.
  2. $2\text{CH}_3\text{COOH} + \text{Mg} \to (\text{CH}_3\text{COO})_2\text{Mg} + \text{H}_2\uparrow$
  3. $2\text{CH}_3\text{COOH} + \text{CuO} \xrightarrow{t^\circ} (\text{CH}_3\text{COO})_2\text{Cu} (\text{xanh lam}) + \text{H}_2\text{O}$
  4. $\text{CH}_3\text{COOH} + \text{NaOH} \to \text{CH}_3\text{COONa} + \text{H}_2\text{O}$ (mất màu hồng phenolphthalein)
  5. $2\text{CH}_3\text{COOH} + \text{CaCO}_3 \to (\text{CH}_3\text{COO})_2\text{Ca} + \text{CO}_2\uparrow + \text{H}_2\text{O}$ (ứng dụng dùng giấm tẩy cặn ấm đun nước)
  6. Phản ứng ester hóa với alcohol (xúc tác $\text{H}_2\text{SO}_4$ đặc, đun nóng) tạo ester mùi thơm.
- **Bài 29 (Glucose & Saccharose)**: Glucose ($\text{C}_6\text{H}_{12}\text{O}_6$) có phản ứng tráng bạc với $\text{AgNO}_3/\text{NH}_3$ ở $70\text{–}80\,^\circ\text{C}$ tạo lớp bạc sáng bám thành ống nghiệm (ứng dụng tráng gương soi). Saccharose ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$) không trực tiếp tráng bạc nhưng có phản ứng thủy phân tạo glucose.
- **Bài 30 (Tinh bột & Cellulose)**: Hồ tinh bột phản ứng với iodine tạo hợp chất màu **xanh tím**. Khi đun nóng có acid $\text{HCl}$ xúc tác, tinh bột bị thủy phân thành glucose nên không còn tạo màu xanh tím với iodine.
- **Bài 31 (Protein)**: Lòng trắng trứng bị **đông tụ** khi gặp acid ($\text{HCl}$) hoặc khi đun nóng nhẹ; khi đốt cháy mạnh bị phân hủy có **mùi khét** đặc trưng (giống mùi tóc/sừng cháy — dùng phân biệt tơ tằm/len tự nhiên với sợi nhân tạo).

### Vật lí 9
- **Bài 5–7 (Khúc xạ, Phản xạ toàn phần, Lăng kính)**:
  - Định luật khúc xạ: $\frac{\sin i}{\sin r} = \frac{n_2}{n_1} = \text{hằng số}$.
  - Điều kiện phản xạ toàn phần: ánh sáng truyền từ môi trường chiết quang hơn sang kém chiết quang hơn ($n_1 > n_2$) và $i \ge i_{th}$ với $\sin i_{th} = \frac{n_2}{n_1}$ (ứng dụng cáp quang).
  - Lăng kính tán sắc ánh sáng trắng thành dải màu cầu vồng (đỏ lệch ít nhất, tím lệch nhiều nhất).
- **Bài 8–9 (Thấu kính)**: TKHT có phần rìa mỏng hơn phần giữa (hội tụ chùm sáng song song tại tiêu điểm $F$); TKPK có phần rìa dày hơn (phân kì chùm sáng). Phương pháp Silbermann: khi ảnh thật cao bằng vật thì $d = d' = 2f \Rightarrow f = \frac{d + d'}{4}$.
- **Bài 11 (Điện trở & Định luật Ohm)**:
  - Điện trở $R$ đặc trưng cho mức độ cản trở dòng điện (đơn vị $\Omega$): $R = \rho \frac{l}{S}$.
  - **Định luật Ohm**: $I = \frac{U}{R}$ ($I$ tỉ lệ thuận với $U$ và tỉ lệ nghịch với $R$).
- **Bài 12 (Đoạn mạch nối tiếp & song song)**:
  - **Nối tiếp**: $I = I_1 = I_2 = \dots = I_n$; $U = U_1 + U_2 + \dots + U_n$; $R_{\text{tđ}} = R_1 + R_2 + \dots + R_n$.
  - **Song song**: $I = I_1 + I_2 + \dots + I_n$; $U = U_1 = U_2 = \dots = U_n$; $\frac{1}{R_{\text{tđ}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n}$.
- **Bài 14 (Cảm ứng điện từ)**: Điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín là **số đường sức từ xuyên qua tiết diện cuộn dây biến thiên**. Khi nam châm quay liên tục trước cuộn dây, chiều dòng điện cảm ứng đổi chiều luân phiên tạo ra **dòng điện xoay chiều** (2 đèn LED sáng luân phiên).

## Phần 3: Lý thuyết căn bản KHTN 9 (để tham khảo / mở rộng)

### Hóa học 9 (Các bài lý thuyết không có thí nghiệm phản ứng)
- **Bài 1**: Nhận biết dụng cụ (ống nghiệm, bình cầu, phễu chiết, nhiệt lượng kế, tiêu bản...) và quy tắc an toàn khi sử dụng hóa chất dễ bay hơi, độc hại, ăn mòn (như $\text{H}_2\text{SO}_4$ đặc).
- **Bài 20–21**: Tách kim loại (điện phân nóng chảy cho kim loại mạnh; nhiệt luyện bằng $\text{C}, \text{CO}, \text{H}_2$ cho kim loại trung bình) và hợp kim (gang, thép, duralumin); So sánh tính chất vật lí & hóa học giữa kim loại và phi kim ($\text{C}, \text{S}, \text{Cl}_2$).
- **Bài 22, 25, 28, 32**: Hợp chất hữu cơ (chứa carbon, trừ $\text{CO}, \text{CO}_2$, muối carbonate...); Nguồn nhiên liệu (dầu mỏ, khí thiên nhiên, than mỏ); Lipid (chất béo là triester của glycerol và acid béo, phản ứng xà phòng hóa); Polymer (chất dẻo, tơ, cao su và vấn đề ô nhiễm rác thải nhựa).
- **Bài 33–35**: Hóa học vỏ Trái Đất; Khai thác đá vôi & công nghiệp silicate (thủy tinh, gốm, xi măng); Nhiên liệu hóa thạch, hiệu ứng nhà kính và chu trình carbon.

### Vật lí 9 (Các bài lý thuyết bổ trợ)
- **Bài 2–4 (Chương 1 – Năng lượng cơ học)**: Động năng $W_{\text{đ}} = \frac{1}{2}mv^2$; Thế năng trọng trường $W_t = P \cdot h = 10mh$; Cơ năng $W = W_{\text{đ}} + W_t$; Công cơ học $A = F \cdot s$ ($\text{J}$); Công suất $\mathcal{P} = \frac{A}{t}$ ($\text{W}$).
- **Bài 10 (Kính lúp)**: Là thấu kính hội tụ có tiêu cự ngắn ($f < 25\,\text{cm}$), số bội giác $G = \frac{25}{f}$ ($f$ tính bằng $\text{cm}$), đặt vật trong khoảng $d < f$ để thu ảnh ảo cùng chiều, lớn hơn vật.
- **Bài 13 (Năng lượng điện & Công suất điện)**: Năng lượng điện $W = U \cdot I \cdot t$ ($\text{J}$ hoặc $\text{kWh}$); Công suất điện $\mathcal{P} = U \cdot I = I^2 R = \frac{U^2}{R}$ ($\text{W}$).
- **Bài 15 (Tác dụng dòng điện xoay chiều)**: Có tác dụng nhiệt, phát sáng, từ, sinh lí; ứng dụng truyền tải điện năng và thiết bị gia dụng.
- **Bài 16–17 (Năng lượng với cuộc sống)**: Vòng năng lượng trên Trái Đất; ưu/nhược điểm của năng lượng hóa thạch và các dạng năng lượng tái tạo (mặt trời, gió, nước, sinh khối, địa nhiệt).

---

## Nguồn trích dẫn & Đối chiếu

1. Bộ sách giáo khoa **Khoa học tự nhiên 6, 7, 8, 9 – Kết nối tri thức với cuộc sống** (NXB Giáo dục Việt Nam).
2. Tài liệu nội bộ dự án: *Tổng hợp thí nghiệm hóa học và kiến thức đi kèm trong chương trình KHTN 9 Kết nối tri thức* & *Tổng hợp thí nghiệm Vật lí KHTN 7, 8, 9*.
3. VietJack – Mục lục & hướng dẫn thực hành KHTN 6, 7, 8, 9 Kết nối tri thức:
   - https://vietjack.com/khoa-hoc-tu-nhien-6-kn/index.jsp
   - https://vietjack.com/khoa-hoc-tu-nhien-7-kn/index.jsp
   - https://vietjack.com/khoa-hoc-tu-nhien-8-kn/index.jsp
   - https://vietjack.com/khoa-hoc-tu-nhien-9-kn/index.jsp
4. LoiGiaiHay – SGK & Vở thực hành KHTN 6, 7, 8, 9 Kết nối tri thức:
   - https://loigiaihay.com/khoa-hoc-tu-nhien-lop-6-ket-noi-tri-thuc-voi-cuoc-song-c615.html
   - https://loigiaihay.com/sgk-khoa-hoc-tu-nhien-7-ket-noi-tri-thuc-c856.html
   - https://loigiaihay.com/sgk-khoa-hoc-tu-nhien-8-ket-noi-tri-thuc-c1378.html
   - https://loigiaihay.com/sgk-khoa-hoc-tu-nhien-9-ket-noi-tri-thuc-c1744.html
