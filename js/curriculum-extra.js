/* ==========================================================================
   SinHoLab — Companion POE, Quiz & Intro Bank for 40 New KHTN 6–9 Lessons
   Auto-generated to align 100% with docs/TONG_HOP_KHTN_6_9_KNTT.md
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
    vl6_b5_8_tn2: ['Thực hành đo khối lượng bằng cân điện tử.', 'Bấm nút Tare (Về 0) rồi đặt vật mẫu lên mặt cân.', 'Cân hiển thị chính xác khối lượng 150,0 g.', 'Luôn hiệu chỉnh cân về vạch 0 trước khi đo để giảm sai số.'],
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
    k8_b10_tn1: ['Đo giá trị pH của các dung dịch quen thuộc trong đời sống.', 'Chạm thử ít nhất 4 mẫu: chanh, giấm, nước ngọt, nước lọc, baking soda, nước rửa bát.', 'Mỗi mẫu làm đổi màu giấy chỉ thị tương ứng một giá trị trên thang pH 1–14.', 'pH < 7: acid · pH = 7: trung tính · pH > 7: base (kiềm).'],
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

  Object.keys(NEW_LESSONS_META).forEach(key => {
    const [goal, doing, obs, outcome] = NEW_LESSONS_META[key];
    if (!EXP_INTRO_BANK[key]) {
      EXP_INTRO_BANK[key] = { goal, doing, outcome };
    }
    if (!POE_BANK[key]) {
      POE_BANK[key] = {
        question: `Dự đoán hiện tượng chính khi thực hiện: ${goal}`,
        options: [
          obs,
          'Không có bất kỳ hiện tượng hay thay đổi nào xảy ra.',
          'Kết quả xảy ra ngược lại hoàn toàn với quy luật khoa học.'
        ],
        correct: 0,
        observation: obs,
        explain: outcome
      };
    }
  });

  // Register QUIZ_BANK entries for all 40 newly enabled lessons
  const lessons = CURRICULUM.labLessons;
  lessons.forEach((lesson, idx) => {
    const qk = lesson.experiments && lesson.experiments[0] && lesson.experiments[0].quizKey;
    if (!qk || QUIZ_BANK[qk]) return;
    const firstKey = `${lesson.id}_${lesson.experiments[0].id}`;
    const meta = NEW_LESSONS_META[firstKey];
    if (!meta) return;
    const nextLesson = lessons.slice(idx + 1).find(l => (l.subject || 'chem') === (lesson.subject || 'chem') && l.status === 'ready');
    QUIZ_BANK[qk] = {
      subtitle: `${lesson.code}: ${lesson.title}`,
      conclusion: meta[3],
      nextAction: nextLesson
        ? { lesson: nextLesson.id, exp: nextLesson.experiments[0].id, label: `Sang ${nextLesson.code}: ${nextLesson.title}` }
        : null,
      questions: [
        {
          q: `Hiện tượng chính nào đã được quan sát trong thí nghiệm "${lesson.title}"?`,
          options: [
            meta[2],
            'Không xảy ra thay đổi nào khi thực hiện đúng các bước.',
            'Tất cả các dụng cụ đều cho cùng một kết quả giống nhau.',
            'Chưa thể kết luận được từ thí nghiệm.'
          ],
          correct: 0,
          explain: meta[3]
        },
        {
          q: `Kết luận khoa học cốt lõi cần ghi nhớ ở ${lesson.code} là gì?`,
          options: [
            'Các hiện tượng tự nhiên xảy ra ngẫu nhiên không theo quy luật.',
            meta[3],
            'Không cần tuân thủ quy tắc an toàn và đo lường.',
            'Chỉ có thể quan sát bằng mắt thường mà không cần dụng cụ.'
          ],
          correct: 1,
          explain: meta[3]
        }
      ]
    };
  });
})();
