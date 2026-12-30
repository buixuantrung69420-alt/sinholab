/* ==========================================================================
   SinHoLab — Companion POE, Intro & 3-Question Quiz Bank for 40 KHTN 6–9 Lessons
   Bám sát 100% docs/TONG_HOP_KHTN_6_9_KNTT.md
   ========================================================================== */

(function () {
  const NEW_LESSONS_META = {
    k6_b3_tn1: ['Quan sát gân lá bằng kính lúp cầm tay (3×–20×).', 'Kéo kính lúp đặt lên trên chiếc lá để phóng đại hệ gân lá.', 'Đường gân chính và gân phụ của lá hiện lên rõ nét.', 'Kính lúp giúp phóng đại chi tiết nhỏ khoảng 3× đến 20×.'],
    k6_b3_tn2: ['Lấy nét tế bào biểu bì vảy hành bằng kính hiển vi.', 'Bật đèn soi rồi chỉnh ốc sơ cấp và ốc vi cấp cho ảnh rõ nét.', 'Quan sát rõ từng tế bào xếp cạnh nhau cùng nhân tế bào.', 'Kính hiển vi quang học có độ phóng đại từ 40× đến 3000×.'],
    k6_b8_tn1: ['Khảo sát sự nóng chảy và đông đặc của paraffin.', 'Bật đèn cồn đun nóng chảy sáp paraffin (> 55 °C), sau đó tắt đèn để nguội.', 'Sáp rắn chảy lỏng khi đun nóng và đông đặc lại khi nguội.', 'Nóng chảy và đông đặc đều là biến đổi vật lí (không tạo chất mới).'],
    k6_b8_tn2: ['Đo nhiệt độ của nước trong suốt quá trình sôi.', 'Đun sôi cốc nước và theo dõi nhiệt kế khi bọt khí nổi mạnh.', 'Nhiệt độ tăng tới 100 °C rồi giữ nguyên ổn định khi sôi.', 'Ở áp suất thường, nước sôi ổn định ở 100 °C.'],
    k6_b11_kk_tn1: ['Chứng minh trong không khí có chứa hơi nước.', 'Thả viên nước đá vào ống nghiệm A và so sánh với ống B đối chứng.', 'Ngoài thành ống nghiệm A đọng nhiều giọt nước nhỏ.', 'Hơi nước trong không khí gặp lạnh sẽ ngưng tụ thành nước lỏng.'],
    k6_b11_kk_tn2: ['Xác định phần trăm thể tích oxygen trong không khí.', 'Đốt cây nến trong chậu nước rồi úp ngược cốc vạch chia lên.', 'Nến tắt khi hết O₂ và nước dâng lên khoảng 1/5 (20%) thể tích cốc.', 'Không khí gồm khoảng 78% N₂, 21% O₂ và 1% các khí khác.'],
    k6_b12_tn1: ['So sánh khả năng dẫn nhiệt của kim loại, nhựa, gỗ, sứ.', 'Nhúng đồng thời 4 thìa vật liệu khác nhau vào nước nóng.', 'Đầu thìa kim loại nóng lên rất nhanh, các thìa kia nóng rất chậm.', 'Kim loại dẫn nhiệt tốt; nhựa, gỗ, sứ dẫn nhiệt kém.'],
    k6_b12_tn2: ['So sánh khả năng dẫn điện của các vật liệu thông dụng.', 'Lần lượt kẹp đồng, nhựa, gỗ, cao su vào mạch điện thử.', 'Chỉ mẫu đồng (kim loại) làm bóng đèn sáng.', 'Kim loại dẫn điện; nhựa, gỗ, cao su là chất cách điện.'],
    k6_b13_tn1: ['Tìm hiểu độ cứng và tính chất hóa học của đá vôi CaCO₃.', 'Dùng đinh sắt vạch đá vôi rồi nhỏ giọt dung dịch HCl loãng.', 'Đinh để lại vết xước và đá vôi sủi bọt khí CO₂ mạnh khi gặp acid.', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑.'],
    k6_b15_tn1: ['Tách chất rắn không tan khỏi nước bằng phương pháp lọc.', 'Rót hỗn hợp nước lẫn cát từ từ qua phễu có giấy lọc.', 'Cát bị giữ lại trên giấy lọc, nước trong chảy xuống cốc hứng.', 'Phương pháp lọc tách chất rắn không tan khỏi chất lỏng.'],
    k6_b15_tn2: ['Tách hai chất lỏng không tan vào nhau bằng phương pháp chiết.', 'Mở khóa phễu chiết xả hết lớp nước phía dưới, khóa trước khi dầu chảy.', 'Thu được lớp nước ở cốc dưới và giữ nguyên lớp dầu ăn ở trên.', 'Phương pháp chiết tách hỗn hợp nhũ tương hai chất lỏng không tan.'],

    vl6_b5_8_tn1: ['Thực hành đo chiều dài vật bằng thước thẳng mm.', 'Kéo đầu trái bút chì căn đúng vạch 0 của thước.', 'Chiều dài cây bút chì đọc được là 12,4 cm.', 'Chọn thước đúng GHĐ, ĐCNN và đặt mắt vuông góc vạch chia.'],
    vl6_b5_8_tn2: ['Thực hành đo khối lượng bằng cân điện tử.', 'Bấm nút Về 0 rồi đặt vật mẫu lên mặt cân.', 'Cân hiển thị chính xác khối lượng 150,0 g.', 'Luôn hiệu chỉnh cân về vạch 0 trước khi đo để giảm sai số.'],
    vl6_b5_8_tn3: ['Thực hành đo thời gian bằng đồng hồ bấm giây.', 'Bấm Bắt đầu khi bi lăn qua vạch A và Dừng tại vạch B.', 'Ghi lại đúng thời gian chuyển động của viên bi.', 'Đơn vị chuẩn SI của thời gian là giây (s).'],
    vl6_b5_8_tn4: ['Đo nhiệt độ 3 cốc nước bằng nhiệt kế.', 'Nhúng bầu nhiệt kế lần lượt vào cốc lạnh, thường và ấm.', 'Nhiệt kế đo chính xác 10 °C, 26 °C và 52 °C.', 'Cảm giác tay không chính xác bằng việc đo trực tiếp bằng nhiệt kế.'],
    vl6_b40_tn1: ['Nhận biết tác dụng của lực lên các vật.', 'Lần lượt đẩy xe lăn, ép lò xo lá tròn và dùng nam châm hút bi sắt.', 'Lực làm xe tăng tốc, lò xo biến dạng và bi sắt bị hút lệch hướng.', 'Lực có thể làm vật biến dạng hoặc thay đổi tốc độ, hướng chuyển động.'],
    vl6_b42_tn1: ['Khảo sát sự phụ thuộc độ dãn lò xo vào khối lượng treo.', 'Treo lần lượt 1, 2 và 3 quả nặng 50 g rồi đọc bảng số liệu.', 'Δl tăng đều 2 cm → 4 cm → 6 cm theo số quả nặng.', 'Trong giới hạn đàn hồi, độ dãn Δl = l − l₀ tỉ lệ thuận với khối lượng treo.'],
    vl6_b43_tn1: ['Thực hành đo trọng lượng bằng lực kế lò xo.', 'Hiệu chỉnh lực kế về 0 N rồi treo lần lượt các vật mẫu.', 'Hộp bút 1,5 N, quả nặng 2,0 N, sách 3,0 N.', 'Trọng lượng P = 10 · m, đơn vị là Newton (N).'],
    vl6_b45_tn1: ['Khảo sát lực cản của nước và ảnh hưởng của diện tích cản.', 'Kéo tấm cản trong không khí, rồi kéo tấm nhỏ và tấm lớn trong nước.', 'Lực kéo trong nước lớn hơn hẳn không khí và tăng theo diện tích tấm cản.', 'Lực cản phụ thuộc môi trường, diện tích mặt cản và hình dạng vật.'],

    k7_b23_tn1: ['Chứng minh quang hợp tạo tinh bột nhờ ánh sáng.', 'Che băng giấy đen lên lá, chiếu sáng, tẩy diệp lục bằng cồn 90° rồi nhỏ Iodine.', 'Phần lá nhận ánh sáng hóa xanh tím, phần bị che giữ màu vàng nâu.', 'Quang hợp tạo tinh bột (làm thuốc thử Iodine chuyển xanh tím).'],
    k7_b23_tn2: ['Chứng minh quang hợp ở thực vật giải phóng khí O₂.', 'Bật đèn chiếu rong đuôi chó thu bọt khí rồi thử bằng que đóm tàn đỏ.', 'Que đóm tàn đỏ bùng cháy sáng khi đưa vào ống chứa khí thu được.', 'Quang hợp giải phóng khí Oxygen (O₂).'],
    k7_b28_tn1: ['Quan sát con đường vận chuyển nước qua mạch gỗ thân cây.', 'Cắm hai cành hoa trắng vào cốc nước pha màu đỏ và xanh.', 'Cánh hoa đổi sang màu tương ứng và bó mạch gỗ bị nhuộm màu.', 'Nước và muối khoáng đi từ dưới lên trên qua bó mạch gỗ.'],
    k7_b28_tn2: ['Chứng minh quá trình thoát hơi nước qua lá.', 'Trùm túi nylon lên chậu ngắt hết lá (A) và chậu nguyên lá (B).', 'Túi nylon chậu B đọng nhiều hơi nước, chậu A gần như khô.', 'Lá cây là cơ quan chủ yếu thực hiện thoát hơi nước.'],

    vl7_b9_tn1: ['Đo tốc độ chuyển động bằng 2 cổng quang điện.', 'Thả viên bi lăn qua 2 cổng quang điện 3 lần để tính trung bình.', 'Ghi nhận thời gian t và tính tốc độ trung bình v = s / t̄.', 'Công thức tốc độ: v = s / t (1 m/s = 3,6 km/h).'],
    vl7_b12_tn1: ['Tìm hiểu sóng âm và môi trường truyền âm.', 'Gõ âm thoa tạo sóng âm và nhúng hộp đồng hồ đang reo vào nước.', 'Âm thoa rung phát sóng và âm đồng hồ vẫn nghe được trong nước.', 'Sóng âm truyền trong rắn, lỏng, khí; không truyền trong chân không.'],
    vl7_b13_tn1: ['Khảo sát mối liên hệ biên độ – độ to và tần số – độ cao.', 'Bật thước thép mạnh hơn và thu ngắn chiều dài phần nhô ra.', 'Biên độ lớn làm âm to hơn; thước ngắn dao động nhanh hơn cho âm bổng.', 'Biên độ ↔ độ to (dB); tần số f (Hz) ↔ độ cao (trầm/bổng).'],
    vl7_b14_tn1: ['So sánh vật phản xạ âm và vật liệu cách âm.', 'Thử lần lượt tấm gỗ nhẵn, gỗ sần sùi và xốp mềm trước nguồn âm.', 'Gỗ nhẵn phản xạ 84 dB, xốp mềm hấp thụ âm tốt nên chỉ còn 34 dB.', 'Vật cứng, nhẵn phản xạ âm tốt; vật mềm, xốp hấp thụ âm tốt.'],
    vl7_b15_tn1: ['Khảo sát năng lượng ánh sáng và sự tạo thành vùng tối.', 'Bật đèn chiếu vào pin mặt trời, sau đó đặt vật cản vào giữa chùm sáng.', 'Điện kế lệch khi có ánh sáng; vật cản tạo vùng tối rõ rệt trên màn.', 'Ánh sáng mang năng lượng và truyền thẳng trong môi trường đồng tính.'],
    vl7_b16_tn1: ['Kiểm chứng định luật phản xạ ánh sáng.', 'Lần lượt chọn góc tới i = 20°, 40°, 60° và đọc góc phản xạ i′.', 'Trong mọi lần đo, góc phản xạ luôn bằng góc tới (i′ = i).', 'Định luật phản xạ: tia phản xạ nằm trong mặt phẳng tới và i′ = i.'],
    vl7_b17_tn1: ['Khảo sát ảnh ảo tạo bởi gương phẳng.', 'Kéo nến B trùng ảnh ảo nến A rồi đặt màn chắn kiểm chứng.', 'd′ = d = 14 cm và không hứng được ảnh trên màn chắn.', 'Ảnh qua gương phẳng là ảnh ảo, cao bằng vật và đối xứng qua gương.'],
    k7_b20_tn1: ['Chế tạo và khảo sát nam châm điện đơn giản.', 'Đóng công tắc K để hút kẹp giấy, sau đó tăng pin / số vòng dây.', 'Có dòng điện thì hút ghim sắt; tăng I hoặc số vòng thì lực hút mạnh hơn.', 'Nam châm điện mất từ tính khi ngắt điện, mạnh hơn khi tăng I hoặc vòng dây.'],

    k8_b1_ph_tn1: ['Làm quen thiết bị đo pH điện tử trong phòng thí nghiệm.', 'Lần lượt nhúng đầu đo pH vào nước chanh, mưa, máy và vôi trong.', 'Nước chanh pH 2,4; mưa 5,8; máy 7,0; vôi trong 11,8.', 'Thiết bị đo pH cho kết quả nhanh và chính xác độ acid/base của dung dịch.'],
    k8_b4_tn1: ['Kiểm chứng Định luật bảo toàn khối lượng.', 'Rót trộn dung dịch BaCl₂ và Na₂SO₄ ngay trên cân điện tử.', 'Tạo kết tủa trắng BaSO₄ nhưng tổng khối lượng vẫn giữ nguyên 185,0 g.', 'Tổng khối lượng sản phẩm bằng tổng khối lượng chất tham gia (m₁ = m₂).'],
    k8_b8_kl_tn1: ['Phản ứng giữa acid HCl loãng và kim loại kẽm (Zn).', 'Thả mảnh Zn vào ống nghiệm chứa dung dịch HCl 1 M.', 'Mảnh kẽm tan dần và sủi bọt khí H₂ không màu rất mạnh.', 'Zn + 2HCl → ZnCl₂ + H₂↑.'],
    k8_b8_kl_tn2: ['Phản ứng giữa acid HCl loãng và kim loại sắt (Fe).', 'Thả đinh sắt sạch vào ống nghiệm chứa dung dịch HCl 1 M.', 'Bọt khí H₂ thoát ra đều, dung dịch dần chuyển màu xanh lục nhạt.', 'Fe + 2HCl → FeCl₂ + H₂↑.'],
    k8_b10_tn1: ['Đo giá trị pH của các dung dịch quen thuộc trong đời sống.', 'Chạm thử ít nhất 4 mẫu: chanh, giấm, nước lọc, nước ngọt, baking soda, nước rửa bát.', 'Mỗi mẫu làm đổi màu giấy chỉ thị tương ứng một giá trị trên thang pH 1–14.', 'pH < 7: acid · pH = 7: trung tính · pH > 7: base (kiềm).'],
    k8_b11_tn1: ['Khảo sát tính chất hóa học của oxide acid (CO₂).', 'Bắt đầu sục khí CO₂ sinh ra từ CaCO₃ + HCl qua nước vôi trong.', 'Nước vôi trong xuất hiện vẩn đục trắng CaCO₃.', 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O.'],
    k8_b11_tn2: ['Khảo sát tính chất hóa học của oxide base (CuO).', 'Cho bột CuO màu đen tác dụng với dung dịch H₂SO₄ loãng.', 'Bột CuO tan dần tạo thành dung dịch CuSO₄ màu xanh lam.', 'CuO + H₂SO₄ → CuSO₄ + H₂O.'],
    k8_b12_tn1: ['Phản ứng giữa kim loại sắt và dung dịch muối CuSO₄.', 'Thả đinh sắt sạch vào ống nghiệm chứa dung dịch CuSO₄ xanh lam.', 'Lớp đồng đỏ bám ngoài đinh sắt, màu xanh dung dịch nhạt dần.', 'Fe + CuSO₄ → FeSO₄ + Cu.'],
    k8_b12_tn2: ['Phản ứng trao đổi giữa muối BaCl₂ và acid H₂SO₄.', 'Trộn dung dịch BaCl₂ với dung dịch H₂SO₄ loãng.', 'Lập tức xuất hiện kết tủa trắng mịn BaSO₄.', 'BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl.'],
    k8_b12_tn3: ['Phản ứng trao đổi giữa hai muối BaCl₂ và Na₂SO₄.', 'Trộn dung dịch BaCl₂ với dung dịch Na₂SO₄.', 'Xuất hiện kết tủa trắng BaSO₄ lắng xuống đáy ống nghiệm.', 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl.'],
    k8_b12_tn4: ['Phản ứng trao đổi giữa muối CuSO₄ và base NaOH.', 'Trộn dung dịch CuSO₄ với dung dịch NaOH loãng.', 'Xuất hiện kết tủa xanh lam đặc trưng Cu(OH)₂.', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.'],

    vl8_b13_14_tn1: ['Thực hành xác định khối lượng riêng D = m / V.', 'Cân khối lượng m = 270 g và đo thể tích nước tràn V = 100 cm³.', 'Tính được khối lượng riêng D = 2,7 g/cm³ (đặc trưng của nhôm).', 'Khối lượng riêng D = m / V (kg/m³ hoặc g/cm³).'],
    vl8_b15_tn1: ['Khảo sát các yếu tố ảnh hưởng đến áp suất bề mặt.', 'Thử đặt 1 khối nằm ngang, chồng 2 khối và dựng đứng 1 khối trên bột mịn.', 'Độ lún tăng mạnh khi tăng áp lực F hoặc giảm diện tích bị ép S.', 'Áp suất p = F / S (đơn vị Pascal, Pa).'],
    vl8_b16_tn1: ['Khảo sát đặc điểm của áp suất chất lỏng.', 'Đổ đầy nước vào bình có 3 màng cao su ở các độ sâu khác nhau.', 'Màng cao su càng ở sâu thì càng phồng mạnh ra ngoài.', 'Áp suất chất lỏng tác dụng theo mọi phương và tăng theo độ sâu.'],
    vl8_b17_tn1: ['Kiểm chứng định luật về lực đẩy Archimedes.', 'Đo trọng lượng ngoài không khí P₁, trong nước P₂ và nước tràn Pₙ.', 'Fₐ = P₁ − P₂ = 0,5 N đúng bằng trọng lượng phần nước tràn ra.', 'Lực đẩy Archimedes Fₐ = d · V.'],
    vl8_b18_19_tn1: ['Khảo sát điều kiện cân bằng của đòn bẩy (moment lực).', 'Dịch chuyển quả nặng 1 N ở bên phải tới vị trí thanh nằm ngang.', 'Đòn bẩy cân bằng đúng tại vạch 4 (2 N × 2 = 1 N × 4).', 'Quy tắc cân bằng đòn bẩy: F₁ · d₁ = F₂ · d₂.'],
    vl8_b20_tn1: ['Quan sát hiện tượng nhiễm điện do cọ xát.', 'Cọ xát đũa nhựa vào mảnh len rồi đưa lại gần mảnh giấy vụn.', 'Đũa nhựa hút được các mảnh giấy nhẹ và đẩy đũa cùng dấu.', 'Có 2 loại điện tích (+, −); cùng dấu đẩy, trái dấu hút.'],
    vl8_b27_tn1: ['Thực hành đo năng lượng nhiệt bằng joulemeter.', 'Bật nguồn 12 V đun nóng nước tăng thêm 9 °C và đọc số chỉ Q.', 'Nhiệt độ tăng 9 °C cần cung cấp khoảng 7560 J năng lượng nhiệt.', 'Năng lượng nhiệt truyền vào tỉ lệ với khối lượng và độ tăng nhiệt độ.'],
    vl8_b28_29_tn1: ['Khảo sát sự dẫn nhiệt dọc theo thanh kim loại.', 'Bật đèn cồn đun một đầu thanh đồng có gắn 4 đinh sắt bằng sáp.', 'Sáp nóng chảy dần khiến các đinh rơi lần lượt từ gần lửa ra xa (1→4).', 'Nhiệt năng được truyền dần từ đầu nóng sang đầu lạnh bằng dẫn nhiệt.'],
    vl8_b28_29_tn2: ['Khảo sát sự nở vì nhiệt của chất lỏng.', 'Nhúng bình nước màu có ống nhỏ lần lượt vào nước nóng và nước lạnh.', 'Nước nóng làm mực nước dâng lên cao; nước lạnh làm mực hạ xuống.', 'Chất lỏng nở ra khi nóng lên và co lại khi lạnh đi.'],

    vl9_b5_tn1: ['Khảo sát định luật khúc xạ ánh sáng.', 'Lần lượt chọn góc tới i = 20°, 40°, 60° chiếu vào bản bán trụ thủy tinh.', 'Tia sáng gãy khúc khi vào thủy tinh; tỉ số sin i / sin r luôn bằng 1,50.', 'Định luật khúc xạ: sin i / sin r = n₂ / n₁ = hằng số.'],
    vl9_b6_tn1: ['Khảo sát hiện tượng phản xạ toàn phần.', 'Tăng dần góc tới i chiếu từ thủy tinh ra không khí vượt 41,8°.', 'Khi i ≥ 42°, tia khúc xạ biến mất hoàn toàn và chỉ còn tia phản xạ.', 'Điều kiện PXTP: n₁ > n₂ và i ≥ iₜₕ (ứng dụng cáp quang).'],
    vl9_b7_tn1: ['Quan sát sự tán sắc ánh sáng trắng qua lăng kính.', 'Bật nguồn sáng trắng khe hẹp và đặt lăng kính thủy tinh vào chùm tia.', 'Trên màn xuất hiện dải màu liên tục từ đỏ đến tím.', 'Lăng kính tách ánh sáng trắng thành nhiều ánh sáng màu khác nhau.'],
    vl9_b8_9_tn1: ['Phân biệt thấu kính hội tụ (TKHT) và thấu kính phân kì (TKPK).', 'Chiếu chùm sáng song song lần lượt qua TKHT và TKPK.', 'TKHT cho chùm ló hội tụ tại tiêu điểm; TKPK cho chùm ló loe rộng.', 'TKHT có rìa mỏng hơn giữa; TKPK có rìa dày hơn giữa.'],
    vl9_b8_9_tn2: ['Đo tiêu cự TKHT theo phương pháp Silbermann.', 'Điều chỉnh khoảng cách vật d tới đúng vị trí cho ảnh cao bằng vật.', 'Tại d = d′ = 20 cm thì h′ = h, suy ra tiêu cự f = 10 cm.', 'Phương pháp Silbermann: f = (d + d′) / 4.'],
    vl9_b14_tn1: ['Tìm hiểu điều kiện xuất hiện dòng điện cảm ứng.', 'Kéo thanh nam châm di chuyển ra vào trong cuộn dây dẫn kín.', 'Kim điện kế G chỉ lệch khi nam châm đang chuyển động.', 'Dòng điện cảm ứng xuất hiện khi số đường sức từ qua cuộn dây biến thiên.'],
    vl9_b14_tn2: ['Khảo sát mô hình máy phát dòng điện xoay chiều (AC).', 'Bật quay nam châm trước cuộn dây nối 2 đèn LED ngược chiều.', 'Hai đèn LED đỏ và xanh chớp sáng luân phiên liên tục.', 'Nam châm quay liên tục tạo ra dòng điện đổi chiều luân phiên (AC).']
  };

  // Bộ câu hỏi chuẩn gồm 3 câu/bài cho đủ 40 bài học KHTN 6–9 (bao phủ toàn bộ TN trong bài)
  const EXTRA_QUIZ_BANK = {
    k6_b3: {
      conclusion: 'Kính lúp cầm tay có độ phóng đại 3×–20× dùng quan sát vật nhỏ như gân lá; kính hiển vi quang học có độ phóng đại 40×–3000× giúp nhìn rõ tế bào vảy hành khi chỉnh ốc sơ cấp và vi cấp.',
      questions: [
        {
          q: 'Trong Hoạt động 1, dùng kính lúp cầm tay (3×–20×) đặt phía trên chiếc lá giúp quan sát rõ bộ phận nào nhất?',
          options: [
            'Hệ thống gân chính và gân phụ trên bề mặt lá.',
            'Cấu trúc nhân nguyên tử bên trong diệp lục.',
            'Từng phân tử nước đang bay hơi.',
            'Các ion khoáng hòa tan trong không khí.'
          ],
          correct: 0,
          explain: 'Kính lúp có độ phóng đại 3×–20× giúp phóng to các chi tiết nhỏ nhìn được bằng mắt thường như gân lá, côn trùng nhỏ.'
        },
        {
          q: 'Trong Hoạt động 2, khi quan sát tiêu bản tế bào biểu bì vảy hành dưới kính hiển vi quang học, thao tác nào cho ảnh rõ nét?',
          options: [
            'Bật đèn soi, xoay ốc sơ cấp để tìm vùng tiêu bản rồi chỉnh chậm ốc vi cấp để lấy nét.',
            'Tháo bỏ hoàn toàn vật kính và thị kính.',
            'Chỉ xoay gương phản chiếu khi đèn tắt.',
            'Đặt kính lúp trực tiếp lên màn hình điện thoại.'
          ],
          correct: 0,
          explain: 'Kính hiển vi quang học (40×–3000×) dùng ốc sơ cấp chỉnh thô và ốc vi cấp lấy nét tinh để thấy rõ vách và nhân tế bào.'
        },
        {
          q: 'Khi bảo quản và mang kính hiển vi quang học trong phòng thực hành, cần thực hiện đúng quy tắc nào?',
          options: [
            'Một tay cầm thân kính, một tay đỡ chân đế; lau sạch thấu kính bằng giấy chuyên dụng sau khi dùng.',
            'Cầm một tay vào ống thị kính xách đi.',
            'Dùng khăn nhám hoặc giấy ráp lau mặt vật kính.',
            'Để kính sát ngọn lửa đèn cồn cho khô.'
          ],
          correct: 0,
          explain: 'Phải giữ chắc cả thân và chân đế để tránh rơi vỡ thấu kính đắt tiền.'
        }
      ]
    },

    k6_b8: {
      conclusion: 'Nóng chảy, đông đặc, bay hơi, sôi và ngưng tụ là các quá trình chuyển thể (biến đổi vật lí). Ở áp suất thường, nước sôi ổn định ở 100 °C.',
      questions: [
        {
          q: 'Trong Thí nghiệm 1, khi đun nóng sáp paraffin rồi tắt đèn cồn để nguội, quá trình chuyển thể nào đã diễn ra liên tiếp?',
          options: [
            'Nóng chảy (rắn → lỏng) khi đun nóng, rồi đông đặc (lỏng → rắn) khi nguội đi.',
            'Sôi rồi thăng hoa thành chất khí hoàn toàn.',
            'Biến đổi hóa học tạo thành chất mới không cháy.',
            'Ngưng tụ từ chất khí thành chất rắn.'
          ],
          correct: 0,
          explain: 'Paraffin chảy lỏng khi nhận nhiệt và đông đặc lại khi tỏa nhiệt; bản chất sáp không đổi (biến đổi vật lí).'
        },
        {
          q: 'Trong Thí nghiệm 2, khi đun sôi nước cất ở áp suất thường, nhiệt độ hiển thị trên nhiệt kế có đặc điểm gì?',
          options: [
            'Tăng lên 100 °C rồi giữ nguyên ổn định ở 100 °C trong suốt thời gian nước đang sôi.',
            'Tiếp tục tăng vọt lên 150 °C và 200 °C khi nước đang sôi.',
            'Giảm dần từ 100 °C về 0 °C.',
            'Dao động ngẫu nhiên giữa 40 °C và 80 °C.'
          ],
          correct: 0,
          explain: 'Trong suốt thời gian sôi, nhiệt độ của chất lỏng nguyên chất không đổi (nước sôi ở 100 °C).'
        },
        {
          q: 'Hiện tượng hơi nước từ biển bay lên gặp lạnh tạo thành mây và mưa là sự kết hợp của hai quá trình nào?',
          options: [
            'Sự bay hơi và sự ngưng tụ.',
            'Sự nóng chảy và sự cháy.',
            'Sự đông đặc và phản ứng hóa học.',
            'Sự hòa tan và sự lọc.'
          ],
          correct: 0,
          explain: 'Nước lỏng bay hơi thành hơi nước, lên cao gặp lạnh ngưng tụ thành các giọt nước nhỏ tạo mây và mưa.'
        }
      ]
    },

    k6_b11_kk: {
      conclusion: 'Không khí chứa khoảng 78% nitrogen, 21% oxygen và 1% các khí khác (CO₂, hơi nước, khí hiếm). Hơi nước gặp lạnh ngưng tụ thành giọt; nến cháy hết O₂ làm nước dâng chiếm khoảng 1/5 thể tích.',
      questions: [
        {
          q: 'Trong Thí nghiệm 1 (Bài 11), vì sao mặt ngoài ống nghiệm A chứa nước đá lại đọng nhiều giọt nước nhỏ trong khi ống B đối chứng không có?',
          options: [
            'Do hơi nước có sẵn trong không khí gặp thành ống lạnh đã ngưng tụ thành nước lỏng.',
            'Do nước đá thấm xuyên qua thành thủy tinh.',
            'Do khí nitrogen hóa lỏng ngay ở 0 °C.',
            'Do không khí chỉ chứa khí oxygen.'
          ],
          correct: 0,
          explain: 'Hiện tượng sương đọng ngoài thành ống chứng tỏ trong không khí luôn có chứa hơi nước.'
        },
        {
          q: 'Trong Thí nghiệm 2, khi đốt nến trong chậu nước rồi úp ngược cốc thủy tinh có vạch chia lên, vì sao mực nước dâng lên khoảng 1/5 thể tích cốc?',
          options: [
            'Vì nến cháy đã tiêu thụ hết khí oxygen chiếm khoảng 21% (≈ 1/5) thể tích không khí trong cốc.',
            'Vì nến sinh ra thêm thật nhiều oxygen.',
            'Vì khí nitrogen chiếm khoảng 1/5 thể tích không khí.',
            'Vì nước bị đun sôi nên tràn ngược lên trên.'
          ],
          correct: 0,
          explain: 'Oxygen chiếm ~21% thể tích không khí; khi O₂ hết, nến tắt và áp suất ngoài đẩy nước vào chiếm chỗ khoảng 1/5 thể tích cốc.'
        },
        {
          q: 'Biện pháp nào góp phần giữ không khí sạch và bảo vệ nguồn oxygen trong tự nhiên?',
          options: [
            'Trồng nhiều cây xanh, hạn chế đốt rác/rơm rạ và ưu tiên giao thông xanh.',
            'Đốt nhiều nhiên liệu hóa thạch trong phòng kín.',
            'Chặt phá rừng để tăng diện tích đường nhựa.',
            'Thải khí thải công nghiệp chưa xử lí trực tiếp ra môi trường.'
          ],
          correct: 0,
          explain: 'Cây xanh quang hợp hấp thụ CO₂ và thải O₂ giúp điều hòa và làm sạch bầu không khí.'
        }
      ]
    },

    k6_b12: {
      conclusion: 'Kim loại (như đồng, thép) dẫn nhiệt tốt và dẫn điện tốt; các vật liệu phi kim loại như nhựa, gỗ, cao su, sứ dẫn nhiệt kém và cách điện.',
      questions: [
        {
          q: 'Trong Thí nghiệm 1 (nhúng đồng thời thìa kim loại, nhựa, gỗ, sứ vào nước nóng), đầu chiếc thìa nào nóng lên nhanh nhất?',
          options: [
            'Thìa kim loại (vì kim loại dẫn nhiệt tốt nhất).',
            'Thìa nhựa (vì nhựa dễ truyền nhiệt).',
            'Thìa gỗ khô.',
            'Thìa sứ.'
          ],
          correct: 0,
          explain: 'Kim loại dẫn nhiệt tốt nên nhiệt từ nước nóng truyền nhanh dọc theo cán thìa kim loại.'
        },
        {
          q: 'Trong Thí nghiệm 2, khi kẹp lần lượt mẫu đồng, nhựa, gỗ và cao su vào mạch điện thử có pin và bóng đèn, mẫu nào làm đèn sáng?',
          options: [
            'Chỉ mẫu đồng (kim loại) làm đèn sáng vì đồng dẫn điện.',
            'Cả bốn mẫu đều làm bóng đèn sáng.',
            'Chỉ mẫu cao su làm bóng đèn sáng.',
            'Chỉ mẫu gỗ khô làm bóng đèn sáng.'
          ],
          correct: 0,
          explain: 'Kim loại là vật dẫn điện; nhựa, gỗ khô và cao su là vật cách điện.'
        },
        {
          q: 'Dựa vào tính dẫn điện và dẫn nhiệt của vật liệu, vì sao dây điện gia đình có lõi đồng nhưng vỏ bọc bằng nhựa hoặc cao su?',
          options: [
            'Lõi đồng dẫn điện tốt, còn vỏ nhựa/cao su cách điện giúp bảo vệ an toàn cho người sử dụng.',
            'Vì nhựa dẫn điện tốt hơn đồng.',
            'Vì đồng là chất cách điện hoàn toàn.',
            'Để dây điện dễ bị nóng chảy khi sử dụng.'
          ],
          correct: 0,
          explain: 'Ứng dụng kết hợp vật dẫn điện (lõi đồng) và vật cách điện (vỏ nhựa/cao su), tương tự cán chảo bằng nhựa/gỗ để cách nhiệt.'
        }
      ]
    },

    k6_b13: {
      conclusion: 'Đá vôi (CaCO₃) có độ cứng trung bình (bị đinh sắt vạch xước) và tác dụng với dung dịch acid (HCl hoặc giấm ăn) giải phóng khí CO₂.',
      questions: [
        {
          q: 'Khi dùng đinh sắt vạch lên mẫu đá vôi rồi nhỏ vài giọt HCl loãng lên bề mặt, hiện tượng quan sát được là gì?',
          options: [
            'Đinh sắt để lại vết xước trên đá vôi và bề mặt đá vôi sủi bọt khí mạnh.',
            'Đá vôi làm gãy đinh sắt và không phản ứng với HCl.',
            'Đá vôi chuyển sang màu xanh lam.',
            'Đá vôi phát sáng trong bóng tối.'
          ],
          correct: 0,
          explain: 'Đá vôi mềm hơn sắt nên bị xước và phản ứng với HCl sinh ra nhiều bọt khí CO₂.'
        },
        {
          q: 'Phương trình hóa học biểu diễn phản ứng của thành phần chính trong đá vôi (CaCO₃) với dung dịch HCl là gì?',
          options: [
            'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑',
            'CaCO₃ + HCl → CaO + H₂↑',
            'CaCO₃ + 2HCl → Ca(OH)₂ + Cl₂↑',
            'CaCO₃ + H₂O → Ca(OH)₂ + CO₂↑'
          ],
          correct: 0,
          explain: 'Đá vôi CaCO₃ tác dụng với dung dịch acid HCl tạo muối CaCl₂, nước và khí carbon dioxide.'
        },
        {
          q: 'Nguyên liệu đá vôi trong tự nhiên được dùng chủ yếu vào những ngành sản xuất nào?',
          options: [
            'Sản xuất vôi sống, xi măng, vật liệu xây dựng và làm đá rải đường.',
            'Làm nhiên liệu đốt cho tàu hỏa.',
            'Chế tạo lõi dây dẫn điện thay đồng.',
            'Làm chất chỉ thị màu pH.'
          ],
          correct: 0,
          explain: 'Đá vôi là nguyên liệu quan trọng để nung vôi, sản xuất xi măng và vật liệu xây dựng.'
        }
      ]
    },

    k6_b15: {
      conclusion: 'Phương pháp lọc dùng phễu và giấy lọc để tách chất rắn không tan khỏi chất lỏng (cát/bùn khỏi nước); phương pháp chiết dùng phễu chiết tách hai chất lỏng không tan vào nhau (dầu ăn và nước).',
      questions: [
        {
          q: 'Trong Thí nghiệm 1 (Bài 17), khi rót hỗn hợp nước lẫn cát qua phễu có lót giấy lọc, kết quả thu được là gì?',
          options: [
            'Cát bị giữ lại trên giấy lọc, nước sạch chảy qua lỗ giấy lọc xuống cốc hứng.',
            'Cả cát và nước đều đi xuyên qua giấy lọc.',
            'Nước bị giữ lại trên giấy, cát rơi xuống cốc.',
            'Cát tan biến hoàn toàn thành dung dịch trong suốt.'
          ],
          correct: 0,
          explain: 'Các hạt cát có kích thước lớn hơn lỗ giấy lọc nên bị giữ lại, còn phân tử nước chảy xuống dưới.'
        },
        {
          q: 'Trong Thí nghiệm 2, khi tách hỗn hợp dầu ăn và nước bằng phễu chiết, thao tác khóa van đúng kĩ thuật là gì?',
          options: [
            'Để hỗn hợp tách 2 lớp, mở khóa xả hết lớp nước ở dưới vào cốc rồi đóng khóa ngay khi ranh giới chạm van.',
            'Mở khóa cho cả nước và dầu chảy hết xuống cùng một cốc.',
            'Lắc liên tục trong lúc mở khóa phễu chiết.',
            'Đổ hỗn hợp qua giấy lọc rồi đun sôi.'
          ],
          correct: 0,
          explain: 'Dầu ăn nhẹ hơn nổi lên trên, nước nặng hơn ở dưới nên mở khóa rút lớp nước ở dưới trước.'
        },
        {
          q: 'Hỗn hợp nào là huyền phù và hỗn hợp nào là nhũ tương trong thực tế?',
          options: [
            'Nước phù sa là huyền phù (rắn lơ lửng trong lỏng); nước trộn dầu ăn là nhũ tương (lỏng phân tán trong lỏng).',
            'Nước muối là huyền phù; nước đường là nhũ tương.',
            'Dầu ăn + nước là huyền phù; cát + nước là nhũ tương.',
            'Cả hai đều là dung dịch đồng nhất.'
          ],
          correct: 0,
          explain: 'Huyền phù gồm hạt rắn không tan trong lỏng (tách bằng lọc); nhũ tương gồm chất lỏng không tan trong chất lỏng khác (tách bằng chiết).'
        }
      ]
    },

    vl6_b5_8: {
      conclusion: 'Đơn vị chuẩn SI gồm mét (m), kilôgam (kg), giây (s), độ C (°C)/Kelvin (K). Để đo chính xác cần chọn dụng cụ có GHĐ, ĐCNN phù hợp, hiệu chỉnh về vạch 0 và đặt mắt vuông góc vạch chia.',
      questions: [
        {
          q: 'Khi thực hành đo chiều dài bút chì bằng thước mm (HĐ 1) và đo khối lượng bằng cân điện tử (HĐ 2), thao tác bắt buộc trước và trong khi đo là gì?',
          options: [
            'Đặt một đầu vật đúng vạch 0, đặt mắt vuông góc vạch chia (với thước); bấm Về 0 trước khi đặt vật (với cân).',
            'Nhìn nghiêng từ một phía cho dễ đọc số lớn hơn.',
            'Đặt vật lên cân trước rồi mới bật nguồn và không cần về 0.',
            'Chọn thước có giới hạn đo nhỏ hơn chiều dài bút chì.'
          ],
          correct: 0,
          explain: 'Căn đúng vạch 0 và đặt mắt vuông góc tránh sai số thị sai; hiệu chỉnh cân về 0 giúp loại bỏ sai số ban đầu.'
        },
        {
          q: 'Trong Hoạt động 3 và 4, công cụ đo thời gian chuyển động và dụng cụ kiểm chứng nhiệt độ 3 cốc nước lần lượt là gì?',
          options: [
            'Đồng hồ bấm giây (đơn vị chuẩn s) và nhiệt kế (đơn vị °C).',
            'Lực kế lò xo và ampe kế.',
            'Thước cuộn và cân đĩa.',
            'Kính lúp và phễu chiết.'
          ],
          correct: 0,
          explain: 'Đồng hồ bấm giây đo khoảng thời gian chính xác đến phần giây; nhiệt kế đo nhiệt độ chính xác hơn cảm giác tay.'
        },
        {
          q: 'Vì sao ở Bài 8 không nên dùng tay để đánh giá nhiệt độ chính xác của 3 cốc nước (lạnh, nguội, ấm)?',
          options: [
            'Vì cảm giác nóng lạnh của tay phụ thuộc vào trạng thái trước đó của tay nên dễ đánh giá sai.',
            'Vì nước ấm luôn có nhiệt độ thấp hơn nước đá.',
            'Vì da tay đo được chính xác đến 0,1 °C.',
            'Vì nhiệt kế không đo được nước ấm.'
          ],
          correct: 0,
          explain: 'Cảm giác tay chỉ mang tính tương đối; muốn biết giá trị chính xác phải dùng nhiệt kế.'
        }
      ]
    },

    vl6_b40: {
      conclusion: 'Tác dụng đẩy hoặc kéo của vật này lên vật khác gọi là lực. Lực có thể làm vật bị biến dạng hoặc thay đổi tốc độ, hướng chuyển động.',
      questions: [
        {
          q: 'Khi đẩy xe lăn, ép lò xo lá tròn và đưa nam châm lại gần bi sắt đang lăn, các kết quả quan sát được là gì?',
          options: [
            'Xe lăn thay đổi tốc độ, lò xo bị biến dạng và bi sắt bị đổi hướng chuyển động.',
            'Cả ba vật đều đứng yên bất động.',
            'Chỉ có lò xo đổi màu sắc.',
            'Bi sắt tự bay hơi.'
          ],
          correct: 0,
          explain: 'Thí nghiệm cho thấy lực gây ra biến dạng (lò xo) hoặc thay đổi tốc độ/hướng chuyển động (xe lăn, bi sắt).'
        },
        {
          q: 'Lực hút của nam châm tác dụng lên viên bi sắt thuộc loại lực nào?',
          options: [
            'Lực không tiếp xúc (vì nam châm hút được bi sắt từ khoảng cách nhất định).',
            'Lực tiếp xúc trực tiếp bằng dây kéo.',
            'Lực ma sát nghỉ.',
            'Lực cản của không khí.'
          ],
          correct: 0,
          explain: 'Lực từ và lực hấp dẫn có thể tác dụng từ xa mà không cần hai vật chạm trực tiếp vào nhau.'
        },
        {
          q: 'Ví dụ nào trong đời sống thể hiện lực vừa làm biến dạng vừa làm thay đổi chuyển động của vật?',
          options: [
            'Chân cầu thủ sút vào quả bóng đang nằm yên làm bóng bẹp nhẹ và bay vọt đi.',
            'Quyển sách nằm yên trên mặt bàn.',
            'Nước đá tan thành nước lỏng.',
            'Bật công tắc cho đèn sáng.'
          ],
          correct: 0,
          explain: 'Khi sút bóng, lực tác dụng làm quả bóng hơi biến dạng tại điểm chạm đồng thời tăng tốc bay đi.'
        }
      ]
    },

    vl6_b42: {
      conclusion: 'Trong giới hạn đàn hồi, độ dãn của lò xo Δl = l − l₀ tỉ lệ thuận với khối lượng vật treo.',
      questions: [
        {
          q: 'Nếu lò xo có chiều dài tự nhiên l₀ = 10 cm, khi treo 1 quả nặng 50 g thì dài l = 12 cm; nếu treo 3 quả nặng giống nhau (150 g) trong giới hạn đàn hồi thì lò xo dài bao nhiêu?',
          options: [
            '16 cm (vì độ dãn Δl tăng gấp 3 lần: 3 × 2 = 6 cm).',
            '12 cm.',
            '36 cm.',
            '14 cm.'
          ],
          correct: 0,
          explain: '1 quả nặng làm lò xo dãn Δl = 12 − 10 = 2 cm; 3 quả nặng làm dãn 3 × 2 = 6 cm ⇒ l = 10 + 6 = 16 cm.'
        },
        {
          q: 'Công thức tính độ dãn của lò xo khi biết chiều dài tự nhiên l₀ và chiều dài khi treo vật l là gì?',
          options: [
            'Δl = l − l₀',
            'Δl = l + l₀',
            'Δl = l₀ / l',
            'Δl = l · l₀'
          ],
          correct: 0,
          explain: 'Độ dãn bằng hiệu giữa chiều dài lúc biến dạng và chiều dài ban đầu: Δl = l − l₀.'
        },
        {
          q: 'Điều gì xảy ra nếu treo vật quá nặng vượt quá giới hạn đàn hồi của lò xo?',
          options: [
            'Lò xo bị dãn vĩnh viễn và không trở về chiều dài tự nhiên l₀ ban đầu khi tháo vật.',
            'Lò xo tự co ngắn lại hơn lúc đầu.',
            'Lò xo vẫn giữ nguyên tính chất tỉ lệ thuận mãi mãi.',
            'Lò xo biến thành nam châm vĩnh cửu.'
          ],
          correct: 0,
          explain: 'Tính chất độ dãn tỉ lệ thuận với lực kéo chỉ đúng trong giới hạn đàn hồi của lò xo.'
        }
      ]
    },

    vl6_b43: {
      conclusion: 'Lực kế dùng để đo lực (đơn vị Newton, N). Trọng lượng P của một vật có khối lượng m (kg) liên hệ qua hệ thức P = 10 · m.',
      questions: [
        {
          q: 'Trước khi móc vật vào lực kế lò xo để đo trọng lượng, bước hiệu chỉnh bắt buộc là gì?',
          options: [
            'Điều chỉnh cho kim chỉ thị nằm đúng vạch số 0 N khi chưa treo vật.',
            'Kéo giãn hết cỡ lò xo rồi mới đo.',
            'Đặt lực kế nằm ngang trên mặt bàn và nhìn nghiêng.',
            'Nhúng chìm lực kế vào nước nóng.'
          ],
          correct: 0,
          explain: 'Hiệu chỉnh về vạch 0 N và cầm lực kế thẳng đứng, đặt mắt vuông góc với bảng chia để đọc chính xác.'
        },
        {
          q: 'Một quả nặng có khối lượng m = 200 g (0,2 kg) thì trọng lượng P đo được trên lực kế xấp xỉ bằng bao nhiêu?',
          options: [
            '2,0 N (vì P = 10 · m = 10 × 0,2 = 2,0 N).',
            '200 N.',
            '0,2 N.',
            '20 N.'
          ],
          correct: 0,
          explain: 'Đổi m = 200 g = 0,2 kg; trọng lượng P = 10 · m = 2,0 N.'
        },
        {
          q: 'Đơn vị đo lực chuẩn trong hệ đo lường SI và kí hiệu của đơn vị đó là gì?',
          options: [
            'Newton, kí hiệu là N.',
            'Kilôgam, kí hiệu là kg.',
            'Mét, kí hiệu là m.',
            'Jun, kí hiệu là J.'
          ],
          correct: 0,
          explain: 'Khối lượng đo bằng kg, còn lực và trọng lượng đo bằng Newton (N).'
        }
      ]
    },

    vl6_b45: {
      conclusion: 'Nước tác dụng lực cản ngược chiều chuyển động của vật. Lực cản càng lớn khi diện tích mặt cản càng lớn và phụ thuộc vào hình dạng vật.',
      questions: [
        {
          q: 'Khi kéo cùng một tấm cản chuyển động đều trong không khí và trong nước bằng lực kế, kết quả so sánh số chỉ lực kế như thế nào?',
          options: [
            'Số chỉ lực kế khi kéo trong nước lớn hơn hẳn khi kéo trong không khí.',
            'Số chỉ lực kế trong nước bằng 0 N.',
            'Hai số chỉ luôn bằng nhau tuyệt đối.',
            'Kéo trong không khí khó hơn nhiều so với trong nước.'
          ],
          correct: 0,
          explain: 'Môi trường nước gây lực cản lớn hơn rất nhiều so với không khí.'
        },
        {
          q: 'Khi giữ nguyên tốc độ kéo trong nước nhưng thay tấm cản có diện tích mặt cắt nhỏ bằng tấm có diện tích lớn hơn, lực cản thay đổi thế nào?',
          options: [
            'Lực cản tăng lên rõ rệt (số chỉ lực kế tăng).',
            'Lực cản giảm về 0.',
            'Lực cản không phụ thuộc diện tích mặt cản.',
            'Tấm lớn tự nổi và kéo lực kế ngược lại.'
          ],
          correct: 0,
          explain: 'Diện tích mặt cản càng lớn thì lực cản của nước tác dụng lên vật càng mạnh.'
        },
        {
          q: 'Tại sao phần mũi của tàu thủy, tàu ngầm và ô tô đua thường được thiết kế thuôn nhọn (khí/thủy động học)?',
          options: [
            'Để giảm tối đa diện tích cản và lực cản của nước hoặc không khí, giúp di chuyển nhanh và tiết kiệm nhiên liệu.',
            'Để tăng lực cản giúp tàu chạy chậm lại.',
            'Chỉ để trang trí cho đẹp mắt mà không ảnh hưởng chuyển động.',
            'Để tăng khối lượng riêng của tàu.'
          ],
          correct: 0,
          explain: 'Hình dáng thuôn nhọn giúp dòng nước/không khí lướt êm, giảm lực cản.'
        }
      ]
    },

    k7_b20: {
      conclusion: 'Nam châm điện gồm cuộn dây dẫn quấn quanh lõi sắt non nối nguồn điện: có từ tính khi đóng mạch, mất từ tính khi ngắt mạch; lực hút tăng khi tăng cường độ dòng điện hoặc tăng số vòng dây.',
      questions: [
        {
          q: 'Khi đóng công tắc K cho dòng điện chạy qua cuộn dây quấn quanh đinh sắt non rồi ngắt công tắc K, hiện tượng với các kẹp giấy là gì?',
          options: [
            'Đóng K: đinh sắt hút chặt các kẹp giấy; ngắt K: đinh sắt mất từ tính nên kẹp giấy rơi xuống.',
            'Ngắt K thì hút mạnh hơn đóng K.',
            'Đinh sắt giữ kẹp giấy mãi mãi ngay cả khi tháo pin.',
            'Cuộn dây không bao giờ hút được kẹp giấy.'
          ],
          correct: 0,
          explain: 'Ưu điểm nổi bật của nam châm điện là bật/tắt được từ tính bằng công tắc điện.'
        },
        {
          q: 'Để nam châm điện hút được nhiều kẹp giấy hơn (tăng lực từ), em có thể điều chỉnh yếu tố nào?',
          options: [
            'Tăng cường độ dòng điện (tăng số pin) hoặc tăng số vòng dây quấn trên lõi sắt.',
            'Tháo bỏ lõi sắt non và giảm số vòng dây.',
            'Ngắt bớt một cực của nguồn pin.',
            'Thay dây đồng bằng sợi chỉ nhựa cách điện.'
          ],
          correct: 0,
          explain: 'Lực từ của nam châm điện tăng khi tăng dòng điện I hoặc tăng số vòng dây N.'
        },
        {
          q: 'Vì sao các cần cẩu bốc dỡ sắt thép phế liệu trong cảng biển thường dùng nam châm điện thay cho nam châm vĩnh cửu?',
          options: [
            'Vì có thể đóng điện để nâng khối sắt nặng và ngắt điện để thả sắt xuống đúng vị trí mong muốn.',
            'Vì nam châm điện không cần nguồn điện.',
            'Vì nam châm vĩnh cửu không hút được sắt.',
            'Vì nam châm điện nhẹ hơn không khí.'
          ],
          correct: 0,
          explain: 'Khả năng điều khiển lực hút và bật/tắt linh hoạt giúp nam châm điện rất hữu ích trong công nghiệp và rơle điện.'
        }
      ]
    },

    k7_b23: {
      conclusion: 'Quang hợp ở cây xanh cần ánh sáng để tổng hợp tinh bột (làm dung dịch iodine hóa xanh tím) và giải phóng khí oxygen O₂ (làm bùng cháy que đóm còn tàn đỏ).',
      questions: [
        {
          q: 'Trong Thí nghiệm 1 (che một phần lá bằng băng giấy đen, tẩy diệp lục bằng cồn 90° rồi nhỏ iodine), phần nào của lá chuyển màu xanh tím?',
          options: [
            'Phần lá không bị che (nhận được ánh sáng) chuyển màu xanh tím; phần bị che không hóa xanh tím.',
            'Chỉ phần bị che băng đen hóa xanh tím.',
            'Cả chiếc lá biến thành màu trắng tinh.',
            'Không phần nào đổi màu.'
          ],
          correct: 0,
          explain: 'Ánh sáng giúp lá quang hợp tạo tinh bột; thuốc thử iodine làm tinh bột chuyển màu xanh tím.'
        },
        {
          q: 'Trong Thí nghiệm 2 (thu khí thoát ra từ cành rong đuôi chó khi chiếu sáng), đưa que đóm còn tàn đỏ vào ống nghiệm thấy hiện tượng gì?',
          options: [
            'Que đóm tàn đỏ bùng cháy sáng rực, chứng tỏ quang hợp thải ra khí oxygen (O₂).',
            'Que đóm tắt ngay lập tức do có nhiều CO₂.',
            'Ống nghiệm xuất hiện kết tủa trắng CaCO₃.',
            'Nước trong ống nghiệm sôi lên.'
          ],
          correct: 0,
          explain: 'Quang hợp ở thực vật thủy sinh giải phóng khí O₂ duy trì sự cháy.'
        },
        {
          q: 'Trong Thí nghiệm 1, vì sao phải đun cách thủy lá cây trong cồn 90° trước khi nhỏ dung dịch iodine?',
          options: [
            'Để hòa tan và tẩy hết chất diệp lục màu xanh, giúp quan sát rõ màu xanh tím của tinh bột với iodine; đun cách thủy để tránh cồn bắt lửa trực tiếp.',
            'Để làm lá cây biến thành tinh bột.',
            'Để đốt cháy hoàn toàn gân lá.',
            'Vì cồn phản ứng với giấy đen tạo khí O₂.'
          ],
          correct: 0,
          explain: 'Diệp lục tan trong cồn nóng và không đun cồn trực tiếp trên lửa để đảm bảo an toàn cháy nổ.'
        }
      ]
    },

    k7_b28: {
      conclusion: 'Nước và muối khoáng được vận chuyển từ rễ lên thân và lá qua bó mạch gỗ; lá cây thực hiện quá trình thoát hơi nước ra môi trường.',
      questions: [
        {
          q: 'Trong Thí nghiệm 1 (cắm cành hoa trắng vào cốc nước pha màu đỏ và xanh), quan sát cánh hoa và lát cắt ngang thân cho thấy điều gì?',
          options: [
            'Cánh hoa chuyển sang màu tương ứng và bó mạch gỗ trên lát cắt thân bị nhuộm màu.',
            'Cánh hoa giữ nguyên màu trắng, chỉ rễ đổi màu.',
            'Nước màu chảy ngược từ cánh hoa xuống cốc.',
            'Vỏ ngoài của thân đổi màu còn mạch gỗ vẫn trắng.'
          ],
          correct: 0,
          explain: 'Mạch gỗ là con đường vận chuyển nước và muối khoáng từ dưới lên trên tới lá và hoa.'
        },
        {
          q: 'Trong Thí nghiệm 2 (trùm túi nylon lên chậu A ngắt hết lá và chậu B nguyên lá), hiện tượng nào xảy ra sau một thời gian?',
          options: [
            'Mặt trong túi nylon ở chậu B (còn lá) đọng nhiều giọt nước, còn túi ở chậu A gần như khô.',
            'Túi ở chậu A đọng nhiều nước hơn chậu B.',
            'Cả hai túi đều hoàn toàn khô ráo.',
            'Cả hai chậu đều ngập đầy nước lỏng.'
          ],
          correct: 0,
          explain: 'Lá cây là cơ quan chủ yếu thực hiện quá trình thoát hơi nước qua khí khổng.'
        },
        {
          q: 'Khi đánh cây đi trồng ở nơi mới, vì sao người làm vườn thường tỉa bớt lá của cây?',
          options: [
            'Để giảm quá trình thoát hơi nước qua lá khi rễ chưa hồi phục hút nước, giúp cây không bị héo chết.',
            'Để cây ngừng hẳn quang hợp mãi mãi.',
            'Để tăng khối lượng nước thoát ra ngoài.',
            'Để mạch gỗ ngừng hoạt động.'
          ],
          correct: 0,
          explain: 'Giảm diện tích lá làm giảm thoát hơi nước, giữ cân bằng nước trong thời gian đầu rễ mới bén đất.'
        }
      ]
    },

    k8_b1_ph: {
      conclusion: 'Thiết bị đo pH điện tử cho biết nhanh và chính xác giá trị pH của dung dịch; trước khi dùng đồng hồ đo (ampe kế, vôn kế) cần đọc đúng GHĐ và ĐCNN.',
      questions: [
        {
          q: 'Khi nhúng đầu đo pH điện tử vào nước chanh, nước mưa, nước máy và nước vôi trong, kết quả nào đúng quy luật khoa học?',
          options: [
            'Nước chanh có pH < 7 (acid); nước máy xấp xỉ pH = 7 (trung tính); nước vôi trong có pH > 7 (base).',
            'Nước chanh có pH > 11 và nước vôi trong có pH = 2.',
            'Cả bốn mẫu đều có pH = 7,0.',
            'Máy đo pH chỉ đo được nước tinh khiết.'
          ],
          correct: 0,
          explain: 'Nước chanh chứa acid (pH ~ 2,4), nước mưa hơi chua (~ 5,8), nước máy trung tính (~ 7,0) và nước vôi trong là kiềm (~ 11,8).'
        },
        {
          q: 'Khi sử dụng ampe kế hoặc vôn kế trong phòng thực hành, hai thông số kĩ thuật đầu tiên cần kiểm tra trên mặt đồng hồ là gì?',
          options: [
            'Giới hạn đo (GHĐ) và độ chia nhỏ nhất (ĐCNN).',
            'Khối lượng riêng và nhiệt độ sôi.',
            'Độ phóng đại và tiêu cự.',
            'Màu sắc vỏ nhựa của dây dẫn.'
          ],
          correct: 0,
          explain: 'Biết GHĐ tránh làm hỏng đồng hồ khi đo vượt mức; biết ĐCNN giúp đọc số đo chính xác.'
        },
        {
          q: 'Thao tác nào giúp giữ bền đầu dò của máy đo pH điện tử giữa các lần đo nhiều dung dịch khác nhau?',
          options: [
            'Rửa sạch đầu dò bằng nước cất và thấm khô nhẹ trước khi nhúng sang mẫu dung dịch tiếp theo.',
            'Nhúng thẳng từ nước chanh sang nước vôi trong mà không rửa.',
            'Lau mạnh đầu dò thủy tinh bằng giấy nhám.',
            'Hơ đầu dò trực tiếp trên ngọn lửa đèn cồn.'
          ],
          correct: 0,
          explain: 'Rửa bằng nước cất giúp loại bỏ dung dịch cũ bám trên điện cực, tránh sai số lẫn tạp chất.'
        }
      ]
    },

    k8_b4: {
      conclusion: 'Định luật bảo toàn khối lượng: Trong một phản ứng hóa học, tổng khối lượng của các chất sản phẩm bằng tổng khối lượng của các chất tham gia phản ứng (m₁ = m₂).',
      questions: [
        {
          q: 'Khi rót trộn dung dịch BaCl₂ vào dung dịch Na₂SO₄ ngay trên đĩa cân điện tử (ban đầu chỉ 185,0 g), hiện tượng và số chỉ cân sau phản ứng ra sao?',
          options: [
            'Xuất hiện kết tủa trắng BaSO₄ nhưng số chỉ trên cân điện tử vẫn giữ nguyên 185,0 g.',
            'Khối lượng tăng lên gấp đôi thành 370,0 g vì sinh thêm chất rắn.',
            'Khối lượng giảm về 0 g.',
            'Kết tủa màu xanh lam và cân giảm 20 g.'
          ],
          correct: 0,
          explain: 'Dù tạo chất kết tủa mới nhưng tổng số nguyên tử của mỗi nguyên tố không đổi nên tổng khối lượng bảo toàn (m₁ = m₂).'
        },
        {
          q: 'Phương trình hóa học và biểu thức định luật bảo toàn khối lượng đúng cho thí nghiệm trên là gì?',
          options: [
            'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl; m(BaCl₂) + m(Na₂SO₄) = m(BaSO₄) + m(NaCl).',
            'BaCl₂ + Na₂SO₄ → BaSO₄↓ + NaCl; m(sản phẩm) > m(tham gia).',
            'BaCl₂ + Na₂SO₄ → BaO + Na₂S; m(sản phẩm) < m(tham gia).',
            'BaCl₂ + H₂O → Ba(OH)₂ + HCl.'
          ],
          correct: 0,
          explain: 'Phản ứng tạo kết tủa trắng BaSO₄ và muối NaCl tan; tổng khối lượng chất tham gia bằng tổng khối lượng sản phẩm.'
        },
        {
          q: 'Nếu đốt cháy một tờ giấy ngoài không khí thấy khối lượng tro còn lại nhẹ hơn tờ giấy ban đầu, điều này có vi phạm định luật bảo toàn khối lượng không?',
          options: [
            'Không, vì đã bỏ qua khối lượng khí O₂ tham gia phản ứng và khí CO₂, hơi nước H₂O bay vào không khí.',
            'Có, vì khối lượng luôn bị mất đi khi đốt cháy.',
            'Có, vì phản ứng cháy không tuân theo bảo toàn khối lượng.',
            'Không, vì tờ giấy không hề thay đổi khối lượng.'
          ],
          correct: 0,
          explain: 'Khi tính cả khối lượng O₂ phản ứng và các sản phẩm khí CO₂, H₂O thoát ra thì tổng khối lượng vẫn hoàn toàn bằng nhau.'
        }
      ]
    },

    k8_b8_kl: {
      conclusion: 'Dung dịch acid loãng (HCl) tác dụng với các kim loại hoạt động như kẽm (Zn) và sắt (Fe) tạo ra muối và giải phóng khí hydrogen (H₂).',
      questions: [
        {
          q: 'Khi thả mảnh kẽm (Zn) ở TN 1 và đinh sắt (Fe) ở TN 2 vào hai ống nghiệm đựng dung dịch HCl 1 M, hiện tượng chung dễ thấy nhất là gì?',
          options: [
            'Kim loại tan dần và đều có bọt khí không màu (H₂) thoát ra; dung dịch FeCl₂ chuyển xanh lục nhạt.',
            'Không có phản ứng nào xảy ra ở cả hai ống.',
            'Xuất hiện kết tủa màu đỏ gạch ở cả hai ống.',
            'Cả hai ống đều hóa màu xanh lam đậm của muối đồng.'
          ],
          correct: 0,
          explain: 'Cả Zn và Fe đều đứng trước H trong dãy hoạt động nên tác dụng với HCl loãng giải phóng khí H₂.'
        },
        {
          q: 'Cặp phương trình hóa học đúng cho hai thí nghiệm Zn + HCl và Fe + HCl là gì?',
          options: [
            'Zn + 2HCl → ZnCl₂ + H₂↑ và Fe + 2HCl → FeCl₂ + H₂↑',
            'Zn + HCl → ZnCl + H↑ và 2Fe + 6HCl → 2FeCl₃ + 3H₂↑',
            'Zn + 2HCl → ZnO + Cl₂↑ và Fe + 2HCl → FeO + Cl₂↑',
            'Zn + HCl → ZnH + Cl₂ và Fe + HCl → FeH + Cl₂'
          ],
          correct: 0,
          explain: 'Acid HCl phản ứng với kim loại Zn, Fe tạo muối chloride hóa trị II (ZnCl₂, FeCl₂) và giải phóng khí H₂.'
        },
        {
          q: 'Tại sao không nên dùng các nồi, xoong kim loại (như nhôm, sắt) để nấu hoặc ngâm dưa chua, giấm ăn lâu ngày?',
          options: [
            'Vì acid trong thức ăn chua sẽ phản ứng ăn mòn kim loại, làm hỏng dụng cụ và hòa tan muối kim loại vào thức ăn.',
            'Vì acid làm kim loại dày thêm.',
            'Vì nồi kim loại làm giấm mất hoàn toàn vị chua ngay lập tức.',
            'Vì giấm ăn làm kim loại bốc cháy.'
          ],
          correct: 0,
          explain: 'Các acid hữu cơ trong thực phẩm cũng phản ứng chậm với kim loại hoạt động, gây ăn mòn và mất an toàn vệ sinh.'
        }
      ]
    },

    k8_b10: {
      conclusion: 'Thang pH từ 1 đến 14 dùng đo độ acid – base: pH < 7 là môi trường acid, pH = 7 là trung tính, pH > 7 là môi trường base (kiềm).',
      questions: [
        {
          q: 'Khi nhỏ 6 mẫu dung dịch đời sống lên giấy chỉ thị vạn năng rồi so bảng màu pH 1–14, nhóm nào sau đây có pH < 7?',
          options: [
            'Nước chanh, giấm ăn và nước ngọt có gas.',
            'Nước lọc tinh khiết và dung dịch NaOH.',
            'Nước rửa bát và dung dịch baking soda.',
            'Nước vôi trong Ca(OH)₂.'
          ],
          correct: 0,
          explain: 'Nước chanh, giấm ăn, nước ngọt có gas đều có tính acid nên giá trị pH nhỏ hơn 7.'
        },
        {
          q: 'Ý nghĩa của các khoảng giá trị trên thang pH 1–14 là gì?',
          options: [
            'pH < 7: môi trường acid (càng nhỏ acid càng mạnh); pH = 7: trung tính; pH > 7: môi trường base (càng lớn kiềm càng mạnh).',
            'pH < 7: môi trường base; pH > 7: môi trường acid.',
            'pH = 1 là trung tính.',
            'Mọi dung dịch trong suốt đều có pH = 14.'
          ],
          correct: 0,
          explain: 'Thang pH chuẩn giúp định lượng nhanh tính acid, trung tính hay kiềm của dung dịch.'
        },
        {
          q: 'Trong nông nghiệp, khi đất trồng bị chua (pH đất quá thấp, nhiều acid), người nông dân thường bón chất nào để cải tạo đất?',
          options: [
            'Bón vôi bột (CaO hoặc CaCO₃) để trung hòa bớt acid, nâng pH đất lên mức thích hợp.',
            'Tưới thêm dung dịch HCl loãng.',
            'Tưới thật nhiều giấm ăn.',
            'Bón thêm muối ăn NaCl.'
          ],
          correct: 0,
          explain: 'Vôi có tính kiềm giúp khử chua cho đất, đưa pH về gần khoảng trung tính thích hợp cho cây trồng.'
        }
      ]
    },

    k8_b11: {
      conclusion: 'Oxide acid (CO₂) tác dụng với dung dịch base Ca(OH)₂ tạo kết tủa trắng CaCO₃; Oxide base (CuO) tác dụng với dung dịch acid H₂SO₄ tạo dung dịch muối CuSO₄ xanh lam.',
      questions: [
        {
          q: 'Trong Thí nghiệm 1 (sục khí CO₂ vào nước vôi trong) và Thí nghiệm 2 (bột CuO đen + H₂SO₄ loãng), hiện tượng lần lượt ở hai ống nghiệm là gì?',
          options: [
            'Ống 1 xuất hiện vẩn đục trắng CaCO₃; ống 2 bột đen CuO tan dần tạo dung dịch xanh lam CuSO₄.',
            'Ống 1 tạo dung dịch xanh lam; ống 2 sủi bọt khí CO₂.',
            'Cả hai ống đều xuất hiện kết tủa màu đen.',
            'Cả hai ống đều mất màu hoàn toàn.'
          ],
          correct: 0,
          explain: 'CO₂ phản ứng với Ca(OH)₂ tạo kết tủa trắng CaCO₃; CuO là oxide base tan trong acid H₂SO₄ tạo dung dịch CuSO₄ màu xanh lam.'
        },
        {
          q: 'Cặp phương trình hóa học đúng cho hai thí nghiệm ở Bài 10 là gì?',
          options: [
            'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O và CuO + H₂SO₄ → CuSO₄ + H₂O',
            'CO₂ + Ca(OH)₂ → CaO + H₂CO₃ và CuO + H₂SO₄ → CuS + H₂O',
            'CO₂ + H₂O → CaCO₃ và CuO + H₂O → Cu(OH)₂',
            '2CO₂ + Ca(OH)₂ → CaC₂ + 3O₂ và CuO + H₂ → Cu + H₂O'
          ],
          correct: 0,
          explain: 'Oxide acid + base → muối + nước; oxide base + acid → muối + nước.'
        },
        {
          q: 'Dựa vào tính chất của oxide acid và oxide base, hiện tượng nào dùng để nhận biết khí CO₂ trong phòng thí nghiệm?',
          options: [
            'Dẫn khí qua dung dịch nước vôi trong Ca(OH)₂ dư thấy xuất hiện kết tủa trắng đục.',
            'Đưa que đóm còn tàn đỏ vào bình chứa khí thấy bùng cháy.',
            'Nhỏ dung dịch phenolphthalein thấy hóa hồng.',
            'Cho dây đồng vào bình khí thấy có lớp bạc bám.'
          ],
          correct: 0,
          explain: 'Phản ứng CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O tạo vẩn đục trắng đặc trưng dùng để nhận biết khí CO₂.'
        }
      ]
    },

    k8_b12: {
      conclusion: 'Muối có thể tác dụng với kim loại (Fe + CuSO₄ → FeSO₄ + Cu), với acid (BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl), với muối khác (BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl) và với base (CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄).',
      questions: [
        {
          q: 'Trong Ống 1 (Fe + CuSO₄) và Ống 4 (CuSO₄ + NaOH), màu sắc quan sát được khác nhau như thế nào?',
          options: [
            'Ống 1: lớp đồng màu đỏ bám ngoài đinh sắt, màu xanh dung dịch nhạt dần; Ống 4: xuất hiện kết tủa xanh lam Cu(OH)₂.',
            'Ống 1: tạo kết tủa trắng BaSO₄; Ống 4: không phản ứng.',
            'Cả hai ống đều tạo kết tủa trắng mịn.',
            'Ống 1: đinh sắt tan ra tạo khí H₂; Ống 4: hóa màu hồng.'
          ],
          correct: 0,
          explain: 'Ống 1: Fe đẩy Cu ra khỏi muối (Fe + CuSO₄ → FeSO₄ + Cu); Ống 4: CuSO₄ + 2NaOH → Cu(OH)₂↓ (xanh lam) + Na₂SO₄.'
        },
        {
          q: 'Ở Ống 2 (BaCl₂ + H₂SO₄ loãng) và Ống 3 (BaCl₂ + Na₂SO₄), chất kết tủa trắng giống nhau tạo thành là gì?',
          options: [
            'Barium sulfate (BaSO₄↓), một chất kết tủa trắng không tan trong nước và acid.',
            'Copper(II) hydroxide Cu(OH)₂.',
            'Calcium carbonate CaCO₃.',
            'Sodium chloride NaCl.'
          ],
          correct: 0,
          explain: 'Cả hai phản ứng trao đổi đều tạo kết tủa trắng BaSO₄↓ (BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl; BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl).'
        },
        {
          q: 'Điều kiện để phản ứng trao đổi giữa hai dung dịch (muối + acid, muối + muối, muối + base) xảy ra được là gì?',
          options: [
            'Sản phẩm tạo thành phải có ít nhất một chất kết tủa (↓), chất khí (↑) hoặc nước (H₂O).',
            'Cả hai chất sản phẩm đều phải là kim loại nặng.',
            'Phải luôn đun nóng trên 500 °C.',
            'Chỉ cần trộn hai dung dịch muối bất kì luôn xảy ra phản ứng.'
          ],
          correct: 0,
          explain: 'Phản ứng trao đổi chỉ xảy ra khi tạo thành chất không tan (kết tủa), chất bay hơi (khí) hoặc chất điện li yếu (như nước).'
        }
      ]
    },

    vl7_b9: {
      conclusion: 'Tốc độ chuyển động đo bằng quãng đường đi được trong một đơn vị thời gian: v = s / t (1 m/s = 3,6 km/h). Cổng quang điện giúp đo chính xác thời gian t.',
      questions: [
        {
          q: 'Trong thí nghiệm đo tốc độ viên bi qua 2 cổng quang điện cách nhau s = 0,60 m, nếu thời gian trung bình đo được sau 3 lần là t̄ = 0,50 s thì tốc độ trung bình bằng bao nhiêu?',
          options: [
            '1,2 m/s (tức 4,32 km/h).',
            '0,30 m/s.',
            '2,0 m/s.',
            '0,83 m/s.'
          ],
          correct: 0,
          explain: 'v = s / t̄ = 0,60 / 0,50 = 1,2 m/s; đổi sang km/h: 1,2 × 3,6 = 4,32 km/h.'
        },
        {
          q: 'Vì sao dùng 2 cổng quang điện kết hợp đồng hồ đo thời gian hiện số lại chính xác hơn dùng đồng hồ bấm giây cầm tay?',
          options: [
            'Vì loại bỏ được sai số do phản xạ bấm tay chậm của người đo.',
            'Vì cổng quang điện làm viên bi lăn nhanh hơn.',
            'Vì đồng hồ bấm giây không đo được đơn vị giây.',
            'Vì cổng quang điện tự tăng quãng đường s.'
          ],
          correct: 0,
          explain: 'Cảm biến quang điện tự động kích hoạt đếm và dừng thời gian ngay khoảnh khắc vật chắn tia hồng ngoại.'
        },
        {
          q: 'Một ô tô chạy trên cao tốc với tốc độ 72 km/h. Đổi sang đơn vị m/s thì tốc độ đó bằng bao nhiêu?',
          options: [
            '20 m/s.',
            '7,2 m/s.',
            '259,2 m/s.',
            '36 m/s.'
          ],
          correct: 0,
          explain: 'Vì 1 m/s = 3,6 km/h nên 72 km/h = 72 / 3,6 = 20 m/s.'
        }
      ]
    },

    vl7_b12: {
      conclusion: 'Nguồn âm là vật dao động. Sóng âm truyền qua chất rắn, chất lỏng, chất khí (v rắn > v lỏng > v khí) và không truyền qua chân không.',
      questions: [
        {
          q: 'Khi gõ âm thoa và nhúng hộp kín chứa đồng hồ đang reo vào chậu nước, ta rút ra được kết luận gì?',
          options: [
            'Vật phát âm đều dao động và sóng âm truyền được qua môi trường rắn, lỏng, khí.',
            'Âm thanh chỉ truyền được trong không khí, không truyền trong nước.',
            'Nguồn âm đứng yên không cần dao động.',
            'Sóng âm truyền nhanh nhất trong chân không.'
          ],
          correct: 0,
          explain: 'Âm thoa rung phát âm và tiếng chuông đồng hồ vẫn truyền qua thành hộp, nước và không khí tới tai.'
        },
        {
          q: 'So sánh tốc độ truyền âm trong ba môi trường chất rắn, chất lỏng và chất khí, thứ tự đúng là gì?',
          options: [
            'v(rắn) > v(lỏng) > v(khí); sóng âm không truyền được trong chân không.',
            'v(khí) > v(lỏng) > v(rắn).',
            'v(lỏng) > v(rắn) > v(khí).',
            'Tốc độ truyền âm bằng nhau ở mọi môi trường kể cả chân không.'
          ],
          correct: 0,
          explain: 'Các hạt vật chất trong chất rắn liên kết sát nhau nhất nên truyền dao động âm nhanh nhất.'
        },
        {
          q: 'Tại sao các phi hành gia khi đi bộ ngoài khoảng không vũ trụ (môi trường chân không) không thể nói chuyện trực tiếp với nhau bằng âm thanh bình thường?',
          options: [
            'Vì trong chân không không có hạt vật chất để truyền sóng âm nên phải dùng bộ đàm sóng vô tuyến.',
            'Vì trong vũ trụ âm thanh truyền quá nhanh.',
            'Vì dây thanh quản không rung được khi mặc đồ bảo hộ.',
            'Vì ánh sáng cản trở sóng âm.'
          ],
          correct: 0,
          explain: 'Sóng âm là sóng cơ học, cần môi trường vật chất (rắn, lỏng, khí) để lan truyền.'
        }
      ]
    },

    vl7_b13: {
      conclusion: 'Biên độ dao động càng lớn thì âm phát ra càng to (dB); tần số dao động f (Hz) càng lớn thì âm phát ra càng cao (bổng).',
      questions: [
        {
          q: 'Khi bật thước thép đàn hồi mạnh hơn (không đổi chiều dài nhô ra), âm nghe được thay đổi thế nào và do đại lượng nào tăng?',
          options: [
            'Âm nghe to hơn vì biên độ dao động của thước lớn hơn.',
            'Âm nghe nhỏ hơn vì tần số giảm.',
            'Âm bổng hơn hẳn dù biên độ giữ nguyên.',
            'Thước ngừng dao động ngay lập tức.'
          ],
          correct: 0,
          explain: 'Độ to của âm (đơn vị decibel, dB) phụ thuộc vào biên độ dao động của nguồn âm.'
        },
        {
          q: 'Khi thu ngắn phần thước thép nhô ra khỏi mép bàn rồi bật nhẹ, thước dao động như thế nào và phát ra âm ra sao?',
          options: [
            'Thước dao động nhanh hơn (tần số f lớn hơn) nên phát ra âm cao hơn (âm bổng).',
            'Thước dao động chậm hơn (tần số giảm) cho âm trầm hơn.',
            'Tần số dao động không thay đổi.',
            'Đơn vị của tần số là mét (m).'
          ],
          correct: 0,
          explain: 'Tần số f là số dao động trong 1 giây (Hz); f càng lớn thì âm càng cao (bổng), f càng nhỏ thì âm càng trầm.'
        },
        {
          q: 'Một dây đàn thực hiện được 880 dao động trong 2 giây. Tần số dao động của dây đàn bằng bao nhiêu?',
          options: [
            '440 Hz.',
            '1760 Hz.',
            '880 Hz.',
            '220 Hz.'
          ],
          correct: 0,
          explain: 'Tần số f = số dao động / thời gian = 880 / 2 = 440 Hz.'
        }
      ]
    },

    vl7_b14: {
      conclusion: 'Vật cứng, bề mặt nhẵn phản xạ âm tốt (dễ gây tiếng vang); vật mềm, xốp, bề mặt gồ ghề hấp thụ âm tốt (dùng làm vật liệu cách âm).',
      questions: [
        {
          q: 'Khi thử đặt tấm gỗ nhẵn, tấm gỗ sần sùi và tấm xốp mềm trước nguồn âm, tấm nào phản xạ âm tốt nhất và tấm nào hấp thụ âm tốt nhất?',
          options: [
            'Gỗ nhẵn phản xạ âm tốt nhất (84 dB); xốp mềm hấp thụ âm tốt nhất (34 dB).',
            'Xốp mềm phản xạ âm tốt nhất.',
            'Cả ba tấm đều cho cùng mức âm 84 dB.',
            'Gỗ nhẵn hấp thụ hoàn toàn 100% âm thanh.'
          ],
          correct: 0,
          explain: 'Vật cứng và phẳng phản xạ âm mạnh; vật mềm, xốp nhiều lỗ rỗng tiêu tán năng lượng âm tốt.'
        },
        {
          q: 'Điều kiện để tai người phân biệt được tiếng vang với âm phát ra trực tiếp là gì?',
          options: [
            'Âm phản xạ truyền đến tai chậm hơn âm trực tiếp ít nhất 1/15 giây.',
            'Âm phản xạ đến tai cùng lúc với âm trực tiếp.',
            'Khoảng cách tới vật phản xạ nhỏ hơn 1 mét.',
            'Chỉ có tiếng vang trong môi trường chân không.'
          ],
          correct: 0,
          explain: 'Nếu âm phản xạ đến chậm hơn âm trực tiếp ≥ 1/15 s, tai nghe tách biệt thành tiếng vang.'
        },
        {
          q: 'Để chống tiếng ồn và giảm tiếng vang trong rạp chiếu phim, phòng thu âm, người ta thường thiết kế tường như thế nào?',
          options: [
            'Ốp các vật liệu mềm, xốp, rèm nhung hoặc tấm tiêu âm gồ ghề.',
            'Làm toàn bộ tường bằng kính phẳng và đá hoa cương bóng.',
            'Lắp nhiều tấm kim loại mỏng trống rỗng.',
            'Mở toang tất cả cửa sổ ra đường lớn.'
          ],
          correct: 0,
          explain: 'Vật liệu mềm, xốp, bề mặt gồ ghề hấp thụ âm tốt giúp giảm vang và cách âm hiệu quả.'
        }
      ]
    },

    vl7_b15: {
      conclusion: 'Ánh sáng là một dạng năng lượng và truyền theo đường thẳng trong môi trường trong suốt, đồng tính; vật cản sáng tạo ra vùng tối và vùng nửa tối.',
      questions: [
        {
          q: 'Khi bật đèn chiếu vào tấm pin mặt trời nối với điện kế, kim điện kế bị lệch chứng tỏ điều gì?',
          options: [
            'Ánh sáng mang năng lượng (quang năng chuyển hóa thành điện năng).',
            'Ánh sáng không mang năng lượng.',
            'Điện kế tự hoạt động không cần ánh sáng.',
            'Pin mặt trời tạo ra năng lượng từ bóng tối.'
          ],
          correct: 0,
          explain: 'Pin mặt trời hấp thụ năng lượng ánh sáng tạo ra dòng điện làm lệch kim điện kế.'
        },
        {
          q: 'Khi đặt một vật cản sáng (không cho ánh sáng truyền qua) trước nguồn sáng điểm và màn chắn, hiện tượng gì xuất hiện trên màn?',
          options: [
            'Một vùng tối rõ nét phía sau vật cản vì ánh sáng truyền thẳng không vòng qua được.',
            'Ánh sáng uốn cong hoàn toàn sau vật cản không có bóng.',
            'Màn chắn sáng rực đồng đều tại mọi điểm.',
            'Chỉ xuất hiện cầu vồng 7 màu.'
          ],
          correct: 0,
          explain: 'Trong môi trường trong suốt và đồng tính, ánh sáng truyền theo đường thẳng.'
        },
        {
          q: 'Hiện tượng nhật thực toàn phần xảy ra khi nào trên Trái Đất?',
          options: [
            'Khi Mặt Trăng nằm thẳng hàng giữa Mặt Trời và Trái Đất, vùng bóng tối của Mặt Trăng phủ xuống một khu vực trên Trái Đất.',
            'Khi Trái Đất nằm giữa Mặt Trời và Mặt Trăng.',
            'Khi Mặt Trăng tự tắt hết ánh sáng.',
            'Vào mọi đêm rằm hàng tháng.'
          ],
          correct: 0,
          explain: 'Nhật thực là minh chứng tự nhiên cho định luật truyền thẳng của ánh sáng và sự tạo thành vùng tối.'
        }
      ]
    },

    vl7_b16: {
      conclusion: 'Định luật phản xạ ánh sáng: Tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến tại điểm tới; góc phản xạ bằng góc tới (i′ = i).',
      questions: [
        {
          q: 'Khi chiếu tia sáng tới gương phẳng lần lượt với các góc tới i = 20°, 40°, 60° (so với pháp tuyến), giá trị góc phản xạ i′ đo được là bao nhiêu?',
          options: [
            'Lần lượt bằng 20°, 40°, 60° (luôn có i′ = i).',
            'Luôn gấp đôi góc tới: 40°, 80°, 120°.',
            'Luôn bằng 90° trong mọi trường hợp.',
            'Bằng một nửa góc tới.'
          ],
          correct: 0,
          explain: 'Theo định luật phản xạ ánh sáng, góc phản xạ luôn bằng góc tới: i′ = i.'
        },
        {
          q: 'Khi xoay nửa phải của bảng chia độ lệch ra khỏi mặt phẳng chứa tia tới và pháp tuyến, ta còn hứng được tia phản xạ trên nửa bảng đó không?',
          options: [
            'Không, chứng tỏ tia phản xạ luôn nằm trong mặt phẳng tới.',
            'Có, tia phản xạ vẫn hiện rõ ở mọi góc xoay.',
            'Tia phản xạ tự biến thành tia khúc xạ.',
            'Gương ngừng phản xạ ánh sáng.'
          ],
          correct: 0,
          explain: 'Thí nghiệm xoay bảng chia độ kiểm chứng nội dung thứ nhất của định luật phản xạ: tia phản xạ nằm trong mặt phẳng tới.'
        },
        {
          q: 'Nếu một tia sáng chiếu vuông góc với mặt gương phẳng (góc hợp với mặt gương là 90°) thì góc tới i và góc phản xạ i′ bằng bao nhiêu?',
          options: [
            'i = 0° và i′ = 0° (tia phản xạ dội ngược lại theo đúng đường cũ).',
            'i = 90° và i′ = 90°.',
            'i = 45° và i′ = 45°.',
            'Không có tia phản xạ.'
          ],
          correct: 0,
          explain: 'Góc tới là góc hợp bởi tia tới và đường pháp tuyến (vuông góc mặt gương), nên tia chiếu vuông góc mặt gương trùng pháp tuyến ⇒ i = i′ = 0°.'
        }
      ]
    },

    vl7_b17: {
      conclusion: 'Ảnh của một vật tạo bởi gương phẳng là ảnh ảo (không hứng được trên màn chắn), cùng chiều, có độ lớn bằng vật và khoảng cách từ ảnh đến gương bằng khoảng cách từ vật đến gương (d′ = d).',
      questions: [
        {
          q: 'Trong thí nghiệm với tấm kính phẳng trong suốt và 2 cây nến giống nhau, khi đặt nến B trùng khít vào vị trí ảnh của nến A rồi đặt màn chắn tại đó, kết quả là gì?',
          options: [
            'd′ = d = 14 cm và không hứng được ảnh trên màn chắn (chứng tỏ ảnh ảo, cao bằng vật).',
            'Hứng được ảnh rõ nét trên màn chắn và ảnh nhỏ hơn vật.',
            'Ảnh nằm cách gương gấp đôi khoảng cách vật (d′ = 2d).',
            'Ảnh bị lộn ngược so với cây nến A.'
          ],
          correct: 0,
          explain: 'Ảnh qua gương phẳng là ảnh ảo, cao bằng vật và đối xứng với vật qua mặt phẳng gương.'
        },
        {
          q: 'Một học sinh đứng cách một gương phẳng thẳng đứng 1,2 m. Khoảng cách từ học sinh đó đến ảnh của chính mình trong gương bằng bao nhiêu?',
          options: [
            '2,4 m.',
            '1,2 m.',
            '0,6 m.',
            '3,6 m.'
          ],
          correct: 0,
          explain: 'Khoảng cách từ vật đến gương d = 1,2 m ⇒ từ ảnh đến gương d′ = 1,2 m ⇒ khoảng cách từ vật tới ảnh là d + d′ = 2,4 m.'
        },
        {
          q: 'Vì sao trước đầu xe cứu thương (AMBULANCE), chữ thường được in ngược theo chiều ngang?',
          options: [
            'Để tài xế xe phía trước nhìn qua gương chiếu hậu (gương phẳng) đọc thuận đúng chữ AMBULANCE và nhường đường kịp thời.',
            'Để tiết kiệm sơn in.',
            'Vì gương phẳng làm lộn ngược từ trên xuống dưới.',
            'Vì gương phẳng luôn phóng đại chữ gấp 10 lần.'
          ],
          correct: 0,
          explain: 'Ảnh qua gương phẳng đối xứng với vật qua mặt gương (trái–phải đảo ngược), nên chữ in ngược sẽ hiện thuận trong gương.'
        }
      ]
    },

    vl8_b13_14: {
      conclusion: 'Khối lượng riêng của một chất được xác định bằng khối lượng của một đơn vị thể tích chất đó: D = m / V (kg/m³ hoặc g/cm³); trọng lượng riêng d = 10D.',
      questions: [
        {
          q: 'Một khối kim loại có khối lượng đo trên cân điện tử là m = 270 g và làm tràn thể tích nước V = 100 cm³ trong bình tràn. Khối lượng riêng của khối đó bằng bao nhiêu?',
          options: [
            '2,7 g/cm³ (tức 2700 kg/m³ — đặc trưng của nhôm).',
            '27000 g/cm³.',
            '0,37 g/cm³.',
            '2,7 kg/m³.'
          ],
          correct: 0,
          explain: 'Áp dụng D = m / V = 270 / 100 = 2,7 g/cm³ = 2700 kg/m³.'
        },
        {
          q: 'Để đo thể tích một hòn sỏi nhỏ có hình dạng bất kì không thấm nước, dụng cụ nào thích hợp nhất?',
          options: [
            'Ống đong (bình chia độ) chứa nước hoặc bình tràn kết hợp ống đong.',
            'Chỉ dùng thước thẳng đo một cạnh.',
            'Dùng nhiệt kế thủy ngân.',
            'Dùng ampe kế.'
          ],
          correct: 0,
          explain: 'Vật rắn có hình dạng bất kì chìm trong nước sẽ chiếm thể tích đúng bằng phần thể tích nước dâng lên hoặc tràn ra.'
        },
        {
          q: 'Khi đổ dầu ăn vào cốc nước lọc, dầu ăn nổi lên trên mặt nước vì nguyên nhân nào?',
          options: [
            'Vì khối lượng riêng của dầu ăn (~0,8 g/cm³) nhỏ hơn khối lượng riêng của nước (1,0 g/cm³).',
            'Vì dầu ăn nặng hơn nước.',
            'Vì dầu ăn có thể tích bằng 0.',
            'Vì nhiệt độ sôi của dầu ăn thấp hơn 0 °C.'
          ],
          correct: 0,
          explain: 'Chất lỏng có khối lượng riêng nhỏ hơn sẽ nổi lên trên chất lỏng có khối lượng riêng lớn hơn khi không tan vào nhau.'
        }
      ]
    },

    vl8_b15: {
      conclusion: 'Áp suất trên một bề mặt bằng độ lớn áp lực chia cho diện tích bị ép: p = F / S (đơn vị Pascal, Pa = N/m²). Tăng áp lực hoặc giảm diện tích bị ép đều làm tăng áp suất.',
      questions: [
        {
          q: 'Khi thử đặt 1 khối sắt nằm ngang, chồng 2 khối sắt và dựng đứng 1 khối sắt trên khay bột mịn, trường hợp nào tạo vết lún sâu nhất?',
          options: [
            'Đặt chồng 2 khối (tăng áp lực F) và dựng đứng khối (giảm diện tích bị ép S) làm độ lún tăng mạnh nhất.',
            'Đặt 1 khối nằm ngang luôn lún sâu nhất.',
            'Cả ba cách đặt đều cho độ lún y hệt nhau.',
            'Giảm diện tích bị ép làm áp suất giảm về 0.'
          ],
          correct: 0,
          explain: 'Theo công thức p = F / S, áp suất tỉ lệ thuận với áp lực F và tỉ lệ nghịch với diện tích bị ép S.'
        },
        {
          q: 'Một khối sắt nặng F = 20 N đặt lên mặt bàn với diện tích tiếp xúc S = 0,01 m². Áp suất khối sắt tác dụng lên mặt bàn bằng bao nhiêu?',
          options: [
            '2000 Pa.',
            '0,2 Pa.',
            '200 Pa.',
            '20 Pa.'
          ],
          correct: 0,
          explain: 'p = F / S = 20 / 0,01 = 2000 N/m² = 2000 Pa.'
        },
        {
          q: 'Tại sao lưỡi dao, đầu đinh được mài rất nhọn, còn quai cặp sách hay bánh xe máy cày đi ruộng lại làm bản rộng?',
          options: [
            'Dao, đinh giảm S để tăng áp suất giúp cắt/đóng dễ dàng; quai cặp, bánh xe tăng S để giảm áp suất tránh đau vai hoặc lún bùn.',
            'Dao mài nhọn để giảm áp suất.',
            'Bánh xe bản rộng để tăng áp suất cho lún sâu hơn.',
            'Chỉ do thói quen thẩm mĩ, không liên quan đến áp suất.'
          ],
          correct: 0,
          explain: 'Đời sống vận dụng linh hoạt công thức p = F / S để tăng áp suất khi cần xuyên/cắt và giảm áp suất khi cần chống lún.'
        }
      ]
    },

    vl8_b16: {
      conclusion: 'Chất lỏng gây ra áp suất không chỉ lên đáy bình mà còn lên thành bình và mọi vật ở trong lòng chất lỏng theo mọi phương; áp suất tăng theo độ sâu.',
      questions: [
        {
          q: 'Khi đổ đầy nước vào bình trụ có lỗ đáy C và các lỗ thành bình A, B bịt màng cao su ở độ sâu khác nhau, hiện tượng quan sát được là gì?',
          options: [
            'Cả 3 màng cao su đều phồng ra ngoài, màng ở vị trí càng sâu thì phồng càng mạnh.',
            'Chỉ màng đáy C phồng, hai màng thành bình phẳng nguyên.',
            'Các màng bị hút lõm vào trong bình.',
            'Màng ở sát mặt thoáng phồng to nhất.'
          ],
          correct: 0,
          explain: 'Áp suất chất lỏng tác dụng theo mọi phương và càng xuống sâu thì áp suất càng lớn.'
        },
        {
          q: 'Trong bình thông nhau chứa cùng một chất lỏng đứng yên, mực chất lỏng ở các nhánh có đặc điểm gì?',
          options: [
            'Luôn nằm ở cùng một độ cao.',
            'Nhánh to luôn cao hơn nhánh nhỏ.',
            'Nhánh nhỏ luôn cao gấp đôi nhánh to.',
            'Nước chảy sang một nhánh duy nhất.'
          ],
          correct: 0,
          explain: 'Tại cùng độ sâu trong một chất lỏng đứng yên thì áp suất bằng nhau nên các mặt thoáng ngang bằng nhau.'
        },
        {
          q: 'Vì sao thân các con đập chắn nước thủy điện và bộ đồ lặn biển sâu phải được thiết kế rất dày và chắc chắn ở phần đáy?',
          options: [
            'Vì áp suất nước tăng rất lớn theo độ sâu nên phần đáy phải chịu lực ép mạnh nhất.',
            'Vì ở sát mặt nước áp suất lớn hơn đáy.',
            'Vì nước ở đáy nhẹ hơn nước ở trên mặt.',
            'Để giảm thể tích hồ chứa.'
          ],
          correct: 0,
          explain: 'Đập chắn xây chân rộng và dày hơn mặt đập để chống chịu áp suất cực đại của nước ở dưới sâu.'
        }
      ]
    },

    vl8_b17: {
      conclusion: 'Lực đẩy Archimedes tác dụng lên vật nhúng trong chất lỏng hướng thẳng đứng từ dưới lên và có độ lớn bằng trọng lượng phần chất lỏng bị vật chiếm chỗ: Fₐ = d · V = P₁ − P₂.',
      questions: [
        {
          q: 'Trong thí nghiệm kiểm chứng định luật Archimedes, nếu trọng lượng ngoài không khí là P₁ = 1,50 N, khi nhúng chìm số chỉ lực kế là P₂ = 1,00 N thì lực đẩy Fₐ và trọng lượng nước tràn Pₙ có giá trị nào?',
          options: [
            'Fₐ = P₁ − P₂ = 0,50 N và đúng bằng trọng lượng phần nước tràn ra (Pₙ = 0,50 N).',
            'Fₐ = 2,50 N.',
            'Fₐ = 1,00 N và Pₙ = 1,50 N.',
            'Fₐ = 0 N.'
          ],
          correct: 0,
          explain: 'Fₐ = P₁ − P₂ = 1,50 − 1,00 = 0,50 N, bằng đúng trọng lượng lượng chất lỏng bị vật chiếm chỗ.'
        },
        {
          q: 'Công thức tính độ lớn lực đẩy Archimedes và điều kiện để một vật nổi lên mặt thoáng chất lỏng là gì?',
          options: [
            'Fₐ = d · V; vật nổi khi trọng lượng riêng vật nhỏ hơn chất lỏng (d_vật < d_lỏng) hay Fₐ > P.',
            'Fₐ = m / V; vật nổi khi d_vật > d_lỏng.',
            'Fₐ = F / S; vật luôn chìm khi thả vào nước.',
            'Fₐ = P₁ + P₂.'
          ],
          correct: 0,
          explain: 'Trong đó d là trọng lượng riêng của chất lỏng (N/m³) và V là thể tích phần chất lỏng bị vật chiếm chỗ (m³).'
        },
        {
          q: 'Tại sao một con tàu thủy làm bằng thép (có khối lượng riêng lớn hơn nước) vẫn nổi được trên mặt biển?',
          options: [
            'Vì tàu được thiết kế dạng vỏ rỗng lớn, thể tích nước bị chiếm chỗ lớn khiến lực đẩy Archimedes cân bằng với trọng lượng toàn tàu.',
            'Vì thép nhẹ hơn nước.',
            'Vì nước biển có trọng lượng riêng bằng 0.',
            'Vì tàu có nam châm đẩy Trái Đất.'
          ],
          correct: 0,
          explain: 'Khoang rỗng làm khối lượng riêng trung bình của cả con tàu nhỏ hơn nước biển nên tàu nổi.'
        }
      ]
    },

    vl8_b18_19: {
      conclusion: 'Tác dụng làm quay (moment lực) phụ thuộc độ lớn lực F và khoảng cách d từ trục quay đến giá của lực. Đòn bẩy cân bằng khi F₁ · d₁ = F₂ · d₂.',
      questions: [
        {
          q: 'Khi treo quả nặng F₁ = 2 N ở vạch số 2 bên trái trục quay, phải treo quả nặng F₂ = 1 N ở vạch nào bên phải để thanh đòn bẩy cân bằng nằm ngang?',
          options: [
            'Vạch số 4 (vì F₁ · d₁ = 2 × 2 = 4 và F₂ · d₂ = 1 × 4 = 4).',
            'Vạch số 2.',
            'Vạch số 1.',
            'Vạch số 8.'
          ],
          correct: 0,
          explain: 'Theo quy tắc cân bằng đòn bẩy F₁ · d₁ = F₂ · d₂ ⇒ 2 × 2 = 1 × d₂ ⇒ d₂ = 4.'
        },
        {
          q: 'Tác dụng làm quay của một lực lên vật có trục quay cố định (moment lực) phụ thuộc vào hai yếu tố nào?',
          options: [
            'Độ lớn của lực và khoảng cách từ trục quay đến giá của lực (cánh tay đòn).',
            'Màu sắc và nhiệt độ của vật.',
            'Chỉ phụ thuộc vào khối lượng riêng của thanh.',
            'Thời gian tác dụng của lực.'
          ],
          correct: 0,
          explain: 'Lực càng lớn và đặt càng xa trục quay thì tác dụng làm quay càng mạnh.'
        },
        {
          q: 'Để mở một cánh cửa nặng nhẹ nhàng nhất hoặc dùng xà beng bẩy hòn đá lớn đỡ tốn sức nhất, ta cần đặt lực ở đâu?',
          options: [
            'Đặt tay nắm hoặc điểm tựa sao cho khoảng cách từ trục quay đến điểm đặt lực lớn nhất có thể.',
            'Đẩy ngay sát bản lề cửa.',
            'Đẩy song song vào bản lề.',
            'Rút ngắn tối đa tay đòn.'
          ],
          correct: 0,
          explain: 'Tăng cánh tay đòn d giúp chỉ cần lực F nhỏ hơn nhiều vẫn tạo được moment làm quay đủ lớn.'
        }
      ]
    },

    vl8_b20: {
      conclusion: 'Nhiều vật sau khi cọ xát có khả năng hút các vật nhẹ (nhiễm điện). Có hai loại điện tích là điện tích dương (+) và điện tích âm (−); các điện tích cùng dấu đẩy nhau, trái dấu hút nhau.',
      questions: [
        {
          q: 'Khi cọ xát đũa nhựa vào mảnh len khô rồi đưa lại gần các mảnh giấy vụn, hiện tượng xảy ra là gì?',
          options: [
            'Đũa nhựa bị nhiễm điện nên hút được các mảnh giấy vụn nhẹ.',
            'Đũa nhựa đẩy các mảnh giấy vụn ra xa.',
            'Các mảnh giấy vụn bốc cháy.',
            'Không có hiện tượng gì.'
          ],
          correct: 0,
          explain: 'Vật bị nhiễm điện do cọ xát có khả năng hút các vật nhẹ (như giấy vụn, tóc, bụi).'
        },
        {
          q: 'Khi đưa hai thanh nhựa giống nhau đều đã cọ xát vào len lại gần nhau, tương tác giữa chúng như thế nào?',
          options: [
            'Chúng đẩy nhau vì cả hai nhiễm điện tích cùng dấu (cùng loại điện tích).',
            'Chúng hút chặt vào nhau.',
            'Một thanh bốc cháy.',
            'Không tương tác gì.'
          ],
          correct: 0,
          explain: 'Hai vật nhiễm điện cùng loại (cùng dấu) đẩy nhau; khác loại (trái dấu) hút nhau.'
        },
        {
          q: 'Tại sao sau đuôi các xe bồn chở xăng dầu thường có một đoạn dây xích sắt thả quét xuống mặt đường?',
          options: [
            'Để dẫn điện tích sinh ra do ma sát xuống đất, phòng tránh tia lửa điện gây cháy nổ xăng dầu.',
            'Để làm xe chạy chậm lại.',
            'Để hút các mảnh giấy trên đường.',
            'Để đo tốc độ của xe.'
          ],
          correct: 0,
          explain: 'Ma sát khi xe chạy dễ làm bồn xe nhiễm điện; dây xích nối đất giúp trung hòa điện tích kịp thời, đảm bảo an toàn cháy nổ.'
        }
      ]
    },

    vl8_b27: {
      conclusion: 'Năng lượng nhiệt truyền vào vật tỉ lệ thuận với khối lượng của vật và độ tăng nhiệt độ của nó; thiết bị joulemeter dùng để đo trực tiếp năng lượng điện chuyển thành nhiệt lượng (J).',
      questions: [
        {
          q: 'Trong thí nghiệm dùng nguồn 12 V cấp cho dây đốt đun nước trong bình nhiệt lượng kế, đồng hồ joulemeter đo đại lượng nào?',
          options: [
            'Năng lượng nhiệt (nhiệt lượng) Q cung cấp cho nước, tính bằng đơn vị Jun (J).',
            'Khối lượng riêng của nước.',
            'Cường độ ánh sáng.',
            'Độ pH của nước.'
          ],
          correct: 0,
          explain: 'Joulemeter đo trực tiếp điện năng tiêu thụ chuyển hóa thành năng lượng nhiệt truyền cho nước.'
        },
        {
          q: 'Khi tăng gấp đôi độ tăng nhiệt độ của cùng một lượng nước (ví dụ từ +3 °C lên +6 °C và +9 °C) và giữ đều việc khuấy, số chỉ trên joulemeter thay đổi thế nào?',
          options: [
            'Số chỉ Q tăng tỉ lệ thuận với độ tăng nhiệt độ (gấp 2 lần, gấp 3 lần).',
            'Số chỉ Q giữ nguyên không đổi.',
            'Số chỉ Q giảm đi một nửa.',
            'Nhiệt độ tăng nhưng Q bằng 0 J.'
          ],
          correct: 0,
          explain: 'Năng lượng nhiệt truyền cho vật tỉ lệ thuận với khối lượng m và độ tăng nhiệt độ Δt.'
        },
        {
          q: 'Trong thí nghiệm trên, tác dụng của que khuấy đặt trong bình nhiệt lượng kế và việc đậy nắp bình là gì?',
          options: [
            'Khuấy để nhiệt phân bố đều khắp lượng nước và đậy nắp để hạn chế thất thoát nhiệt ra môi trường.',
            'Để làm nước nguội nhanh hơn.',
            'Để tăng khối lượng nước trong bình.',
            'Để đo tốc độ bay hơi.'
          ],
          correct: 0,
          explain: 'Phân bố đều nhiệt và cách nhiệt tốt giúp phép đo nhiệt lượng bằng joulemeter và nhiệt kế chính xác.'
        }
      ]
    },

    vl8_b28_29: {
      conclusion: 'Nhiệt truyền dọc thanh rắn từ đầu nóng sang đầu lạnh bằng dẫn nhiệt. Các chất rắn, lỏng, khí đều nở ra khi nóng lên và co lại khi lạnh đi.',
      questions: [
        {
          q: 'Trong Thí nghiệm 1 (đun một đầu thanh đồng có gắn 4 đinh sắt bằng sáp theo thứ tự 1→4 từ gần lửa ra xa), các đinh rơi theo thứ tự nào?',
          options: [
            'Rơi lần lượt từ gần nguồn lửa ra xa (1 → 2 → 3 → 4) chứng tỏ nhiệt truyền dần bằng dẫn nhiệt.',
            'Cả 4 đinh rơi xuống cùng một khoảnh khắc.',
            'Đinh 4 (xa lửa nhất) rơi trước tiên.',
            'Không đinh nào bị rơi dù đun rất lâu.'
          ],
          correct: 0,
          explain: 'Nhiệt năng được truyền dần dọc theo thanh đồng từ đầu nóng sang đầu lạnh làm sáp nóng chảy lần lượt.'
        },
        {
          q: 'Trong Thí nghiệm 2 (nhúng bình nước màu có ống thủy tinh nhỏ vào nước nóng rồi chuyển sang nước lạnh), mực nước màu trong ống thay đổi ra sao?',
          options: [
            'Nhúng nước nóng: mực nước dâng lên cao (nở ra); nhúng nước lạnh: mực nước hạ xuống (co lại).',
            'Nhúng nước nóng mực nước tụt xuống.',
            'Mực nước không thay đổi ở mọi nhiệt độ.',
            'Ống thủy tinh phát sáng màu xanh.'
          ],
          correct: 0,
          explain: 'Chất lỏng nở ra khi nóng lên và co lại khi lạnh đi (nguyên lí chế tạo nhiệt kế chất lỏng).'
        },
        {
          q: 'Tại sao khi lắp đường ray xe lửa, giữa hai thanh ray người ta luôn chừa một khe hở nhỏ, còn dây điện trên cột lại không căng quá thẳng?',
          options: [
            'Để tránh hiện tượng thanh ray cong vênh khi trời nóng (nở dài) và tránh đứt dây điện khi trời rét (co lại).',
            'Để tiết kiệm thép và dây đồng.',
            'Để làm tăng lực cản của gió.',
            'Vì chất rắn không bị ảnh hưởng bởi nhiệt độ.'
          ],
          correct: 0,
          explain: 'Sự giãn nở vì nhiệt của chất rắn tạo lực rất lớn nếu bị ngăn cản, nên cần khe hở giãn nở.'
        }
      ]
    },

    vl9_b5: {
      conclusion: 'Hiện tượng khúc xạ ánh sáng xảy ra khi tia sáng truyền xiên góc qua mặt phân cách hai môi trường trong suốt khác nhau: tỉ số sin i / sin r = n₂ / n₁ = hằng số.',
      questions: [
        {
          q: 'Khi chiếu tia sáng từ không khí vào bản bán trụ thủy tinh ở các góc tới i = 20°, 40°, 60°, so sánh góc khúc xạ r với góc tới i như thế nào?',
          options: [
            'Tia sáng bị gãy khúc tại mặt phân cách và góc khúc xạ r luôn nhỏ hơn góc tới i.',
            'Góc khúc xạ r luôn lớn hơn góc tới i.',
            'Tia sáng luôn đi thẳng không đổi hướng ở mọi góc i.',
            'Không có tia sáng nào đi vào trong thủy tinh.'
          ],
          correct: 0,
          explain: 'Khi truyền từ môi trường chiết suất nhỏ (không khí) sang môi trường chiết suất lớn (thủy tinh), tia khúc xạ lệch gần pháp tuyến hơn (r < i).'
        },
        {
          q: 'Biểu thức đúng của Định luật khúc xạ ánh sáng với bản bán trụ thủy tinh chiết suất n ≈ 1,50 (trong không khí n₁ ≈ 1) là gì?',
          options: [
            'sin i / sin r = n₂ / n₁ = 1,50 (hằng số với cặp môi trường đã cho).',
            'i + r = 90°.',
            'i / r = 1,50.',
            'sin i · sin r = 1.'
          ],
          correct: 0,
          explain: 'Định luật khúc xạ ánh sáng: tỉ số giữa sin góc tới và sin góc khúc xạ là một hằng số bằng n₂ / n₁.'
        },
        {
          q: 'Vì sao khi nhìn một chiếc đũa cắm xiên trong cốc nước trong suốt hoặc nhìn đáy bể bơi, ta thấy đũa như bị gãy khúc và đáy bể có vẻ nông hơn thực tế?',
          options: [
            'Do hiện tượng khúc xạ ánh sáng khi tia sáng từ phần chìm trong nước truyền ra không khí tới mắt.',
            'Do nước làm uốn cong thật chiếc đũa gỗ.',
            'Do phản xạ toàn phần làm đáy bể biến mất.',
            'Do mắt bị ảo giác màu sắc.'
          ],
          correct: 0,
          explain: 'Tia sáng từ nước ra không khí bị khúc xạ lệch xa pháp tuyến nên mắt nhìn theo đường kéo dài thấy ảnh nâng lên gần mặt nước hơn.'
        }
      ]
    },

    vl9_b6: {
      conclusion: 'Phản xạ toàn phần xảy ra khi ánh sáng truyền từ môi trường chiết quang hơn sang kém chiết quang hơn (n₁ > n₂) và góc tới i ≥ iₜₕ (với sin iₜₕ = n₂ / n₁).',
      questions: [
        {
          q: 'Khi chiếu tia sáng từ bản bán trụ thủy tinh (n = 1,5) ra không khí và tăng dần góc tới i vượt qua góc tới hạn iₜₕ ≈ 41,8°, hiện tượng nào xảy ra?',
          options: [
            'Tia khúc xạ biến mất hoàn toàn, toàn bộ chùm sáng bị phản xạ trở lại thủy tinh (phản xạ toàn phần).',
            'Tia phản xạ biến mất, chỉ còn tia khúc xạ.',
            'Ánh sáng đổi sang màu tím.',
            'Bản thủy tinh vỡ nát.'
          ],
          correct: 0,
          explain: 'Khi i ≥ iₜₕ, không còn tia khúc xạ ló ra không khí mà xảy ra hiện tượng phản xạ toàn phần.'
        },
        {
          q: 'Hai điều kiện bắt buộc để xảy ra hiện tượng phản xạ toàn phần là gì?',
          options: [
            'n₁ > n₂ (truyền từ môi trường chiết quang hơn sang kém chiết quang hơn) và góc tới i ≥ iₜₕ (sin iₜₕ = n₂ / n₁).',
            'n₁ < n₂ và i = 0°.',
            'Chiếu từ không khí vào thủy tinh với i = 20°.',
            'Mặt phân cách phải phủ sơn đen hoàn toàn.'
          ],
          correct: 0,
          explain: 'Thiếu một trong hai điều kiện (như chiếu từ không khí vào nước) thì không thể xảy ra phản xạ toàn phần.'
        },
        {
          q: 'Công nghệ truyền thông tin tốc độ cao nào ứng dụng trực tiếp hiện tượng phản xạ toàn phần?',
          options: [
            'Cáp quang (dẫn tia sáng truyền đi xa dọc theo lõi thủy tinh/nhựa dẻo trong y học nội soi và Internet).',
            'Dây đồng truyền dòng điện xoay chiều.',
            'Kính lúp cầm tay.',
            'Nhiệt kế rượu.'
          ],
          correct: 0,
          explain: 'Tia sáng phản xạ toàn phần liên tiếp bên trong lõi cáp quang giúp truyền tín hiệu nhanh và ít suy hao.'
        }
      ]
    },

    vl9_b7: {
      conclusion: 'Lăng kính tách chùm ánh sáng trắng hẹp thành dải màu liên tục từ đỏ đến tím (tán sắc ánh sáng), trong đó tia đỏ lệch ít nhất và tia tím lệch nhiều nhất về phía đáy lăng kính.',
      questions: [
        {
          q: 'Khi chiếu chùm ánh sáng trắng khe hẹp đi qua lăng kính thủy tinh, trên màn hứng ảnh xuất hiện hiện tượng gì?',
          options: [
            'Một dải màu cầu vồng liên tục từ đỏ, cam, vàng, lục, lam, chàm đến tím.',
            'Chùm sáng vẫn hoàn toàn trắng như ban đầu.',
            'Màn hứng tối đen hoàn toàn.',
            'Chỉ có hai vạch màu trắng và đen.'
          ],
          correct: 0,
          explain: 'Ánh sáng trắng là hỗn hợp của nhiều ánh sáng màu; lăng kính tách các màu này ra gọi là sự tán sắc ánh sáng.'
        },
        {
          q: 'Trong dải quang phổ tán sắc qua lăng kính, tia sáng màu nào bị lệch về phía đáy lăng kính ít nhất và tia nào lệch nhiều nhất?',
          options: [
            'Tia đỏ lệch ít nhất, tia tím lệch nhiều nhất.',
            'Tia tím lệch ít nhất, tia đỏ lệch nhiều nhất.',
            'Mọi màu sắc đều có góc lệch bằng nhau.',
            'Tia màu lục không bị lệch.'
          ],
          correct: 0,
          explain: 'Chiết suất của thủy tinh đối với ánh sáng đỏ nhỏ nhất và đối với ánh sáng tím lớn nhất.'
        },
        {
          q: 'Hiện tượng thiên nhiên kì thú nào được giải thích chủ yếu bằng sự khúc xạ và tán sắc ánh sáng Mặt Trời qua các giọt nước mưa?',
          options: [
            'Cầu vồng bảy sắc sau cơn mưa.',
            'Nhật thực toàn phần.',
            'Sấm sét trong giông bão.',
            'Thủy triều lên xuống.'
          ],
          correct: 0,
          explain: 'Các giọt nước mưa đóng vai trò như những lăng kính nhỏ tán sắc ánh sáng Mặt Trời tạo nên cầu vồng.'
        }
      ]
    },

    vl9_b8_9: {
      conclusion: 'TKHT có rìa mỏng làm hội tụ chùm tia song song tại tiêu điểm F; TKPK có rìa dày làm phân kì chùm tia. Theo phương pháp Silbermann, khi ảnh thật cao bằng vật (h′ = h) thì d = d′ = 2f ⇒ f = (d + d′) / 4.',
      questions: [
        {
          q: 'Trong Thí nghiệm 1 (Bài 8), khi chiếu chùm tia sáng song song lần lượt qua thấu kính hội tụ (TKHT) và thấu kính phân kì (TKPK), chùm tia ló có đặc điểm gì?',
          options: [
            'Qua TKHT (rìa mỏng hơn giữa): chùm tia ló hội tụ tại tiêu điểm F; qua TKPK (rìa dày hơn giữa): chùm tia ló loe rộng ra.',
            'Cả hai thấu kính đều làm chùm tia hội tụ tại F.',
            'TKPK làm chùm tia hội tụ, còn TKHT làm phân kì.',
            'Tia sáng truyền thẳng không đổi hướng qua mép cả hai thấu kính.'
          ],
          correct: 0,
          explain: 'Nhận biết qua hình dạng (TKHT rìa mỏng, TKPK rìa dày) và đường truyền chùm tia ló.'
        },
        {
          q: 'Trong Thí nghiệm 2 (Bài 9 – Phương pháp Silbermann), khi điều chỉnh vật sáng chữ F và màn để thu ảnh thật rõ nét cao bằng vật (h′ = h) tại d = d′ = 20 cm, tiêu cự f của TKHT bằng bao nhiêu?',
          options: [
            'f = (d + d′) / 4 = (20 + 20) / 4 = 10 cm.',
            'f = 20 cm.',
            'f = 40 cm.',
            'f = 5 cm.'
          ],
          correct: 0,
          explain: 'Khi ảnh thật cao bằng vật thì d = d′ = 2f ⇒ f = (d + d′) / 4 = 10 cm.'
        },
        {
          q: 'TKHT và TKPK được ứng dụng phổ biến nhất trong loại kính mắt y tế nào?',
          options: [
            'TKHT dùng làm kính lão (chữa viễn thị) và kính lúp; TKPK dùng làm kính chữa tật cận thị.',
            'TKPK dùng làm kính lúp phóng đại.',
            'Cả cận thị và viễn thị đều chỉ dùng gương phẳng.',
            'TKHT không dùng trong máy ảnh và kính thiên văn.'
          ],
          correct: 0,
          explain: 'Kính phân kì giúp người cận thị nhìn rõ vật ở xa; kính hội tụ giúp hỗ trợ viễn thị/lão thị và tạo ảnh phóng đại ở kính lúp.'
        }
      ]
    },

    vl9_b14: {
      conclusion: 'Dòng điện cảm ứng xuất hiện trong cuộn dây dẫn kín khi số đường sức từ xuyên qua tiết diện cuộn dây biến thiên. Khi nam châm quay liên tục trước cuộn dây, chiều dòng điện đổi chiều luân phiên tạo thành dòng điện xoay chiều (AC).',
      questions: [
        {
          q: 'Trong Thí nghiệm 1, khi thanh nam châm được giữ đứng yên hoàn toàn bên trong lòng cuộn dây dẫn kín thì kim điện kế G có bị lệch không? Tại sao?',
          options: [
            'Không lệch, vì số đường sức từ xuyên qua tiết diện cuộn dây không biến thiên (chỉ lệch khi nam châm chuyển động ra/vào).',
            'Lệch mạnh nhất khi nam châm đứng yên.',
            'Kim điện kế quay tròn liên tục.',
            'Nam châm đứng yên tạo dòng điện lớn hơn khi chuyển động.'
          ],
          correct: 0,
          explain: 'Điều kiện xuất hiện dòng điện cảm ứng là số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín phải biến thiên.'
        },
        {
          q: 'Trong Thí nghiệm 2 (quay nam châm trước cuộn dây nối với 2 đèn LED mắc song song ngược chiều), vì sao hai đèn LED đỏ và xanh lại chớp sáng luân phiên?',
          options: [
            'Vì nam châm quay làm số đường sức từ tăng giảm liên tục, tạo dòng điện cảm ứng đổi chiều luân phiên (dòng xoay chiều AC).',
            'Vì hai đèn LED bị chập mạch pin.',
            'Vì dòng điện một chiều chạy qua cả hai đèn cùng lúc.',
            'Vì từ trường tự biến mất vĩnh viễn.'
          ],
          correct: 0,
          explain: 'Mỗi đèn LED chỉ cho dòng điện đi qua theo một chiều, nên việc sáng luân phiên chứng tỏ dòng điện đã đổi chiều liên tục.'
        },
        {
          q: 'Ứng dụng công nghiệp quy mô lớn nhất của hiện tượng cảm ứng điện từ là gì?',
          options: [
            'Chế tạo máy phát điện xoay chiều trong các nhà máy thủy điện, nhiệt điện, điện gió.',
            'Chế tạo pin hóa học một chiều.',
            'Chế tạo lực kế lò xo.',
            'Tách muối ăn khỏi nước biển.'
          ],
          correct: 0,
          explain: 'Mọi máy phát điện xoay chiều và đinamô xe đạp đều hoạt động dựa trên hiện tượng cảm ứng điện từ.'
        }
      ]
    }
  };

  Object.keys(NEW_LESSONS_META).forEach(key => {
    const [goal, doing, obs, outcome] = NEW_LESSONS_META[key];
    if (!EXP_INTRO_BANK[key]) {
      EXP_INTRO_BANK[key] = { goal, doing, outcome };
    }
    if (!POE_BANK[key]) {
      const lowerGoal = goal ? (goal.charAt(0).toLowerCase() + goal.slice(1)) : '';
      POE_BANK[key] = {
        question: `Em dự đoán hiện tượng gì xảy ra khi ${lowerGoal}`,
        options: [
          obs,
          'Không có bất kì hiện tượng hay thay đổi nào xảy ra.',
          'Kết quả xảy ra ngược lại hoàn toàn với quy luật khoa học.'
        ],
        correct: 0,
        observation: obs,
        explain: outcome
      };
    }
  });

  // Đăng ký QUIZ_BANK đầy đủ 3 câu hỏi chuyên sâu cho toàn bộ 40 bài học
  const lessons = CURRICULUM.labLessons;
  lessons.forEach((lesson, idx) => {
    const qk = lesson.experiments && lesson.experiments[0] && lesson.experiments[0].quizKey;
    if (!qk || QUIZ_BANK[qk]) return;
    const firstKey = `${lesson.id}_${lesson.experiments[0].id}`;
    const meta = NEW_LESSONS_META[firstKey];
    const extra = EXTRA_QUIZ_BANK[qk];
    if (!meta || !extra) return;
    const nextLesson = lessons.slice(idx + 1).find(l => (l.subject || 'chem') === (lesson.subject || 'chem') && l.status === 'ready');
    QUIZ_BANK[qk] = {
      subtitle: `${lesson.code}: ${lesson.title}`,
      conclusion: extra.conclusion || meta[3],
      nextAction: nextLesson
        ? { lesson: nextLesson.id, exp: nextLesson.experiments[0].id, label: `Sang ${nextLesson.code}: ${nextLesson.title}` }
        : null,
      questions: extra.questions
    };
  });
})();
