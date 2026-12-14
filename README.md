# AR LAB — Phòng Thí Nghiệm Khoa Học Tự Nhiên & Hóa Học Ảo THCS

**AR LAB** là nền tảng mô phỏng thí nghiệm Khoa học tự nhiên & Hóa học trực quan dành cho học sinh và giáo viên THCS (Lớp 6–9), bám sát bộ sách **Kết nối tri thức với cuộc sống** (Chương trình GDPT 2018).

- **Website triển khai:** https://buixuantrung69420-alt.github.io/sinholab/

---

## 1. Tính năng nổi bật

1. **22 thí nghiệm tương tác trực quan (Lớp 6–9):** Bao phủ các thí nghiệm trọng tâm Hóa học – KHTN THCS cùng danh mục các bài đang hoàn thiện và bài lý thuyết theo từng khối lớp.
2. **Thực hành an toàn – Học từ sai lầm thực tế:** Tái hiện trực quan các tình huống mất an toàn phòng thí nghiệm (lấy quá lượng cồn gây bùng lửa, châm lửa trực tiếp bằng bật lửa, rót thêm cồn khi đang cháy, quên mở nắp, đun quá giới hạn nhiệt kế, vũng cồn tràn bắt lửa...) giúp học sinh ghi nhớ quy tắc an toàn.
3. **Mô hình sư phạm POE (Predict – Observe – Explain) & Sổ kiến thức:** Học sinh dự đoán kết quả trước khi làm, thao tác trực tiếp quan sát hiện tượng – âm thanh – nhiệt độ, trả lời câu hỏi trắc nghiệm rút ra kiến thức và ôn tập trong Sổ kiến thức.
4. **Điều khiển kép (Chuột / Cảm ứng & AR Cam):** Hỗ trợ kéo thả trực tiếp trên điện thoại, máy tính bảng, bảng tương tác và điều khiển không chạm bằng cử chỉ tay qua **AR Cam** (MediaPipe Hands 3D kết hợp bộ lọc chống rung One-Euro Filter + chế độ Offline CV dự phòng).
5. **Phiếu bài làm A4 & Xuất dữ liệu CSV:** Hỗ trợ in phiếu kết quả thực hành chuẩn A4 và xuất bảng điểm/số liệu thực nghiệm CSV phục vụ giảng dạy và nghiên cứu khoa học kỹ thuật.
6. **Giao diện hiện đại & Hiệu năng mượt mà:** Viết thuần HTML5 Canvas 2D + Vanilla JavaScript, mặc định chế độ nền tối kết hợp Liquid Glass, hỗ trợ tùy chỉnh cỡ chữ, âm thanh thí nghiệm thực tế (CC0) và trình phát nhạc nền dịu nhẹ.

---

## 2. Danh mục Thí nghiệm Mô phỏng (KHTN 6–9 KNTT)

### Khối 6 (3 thí nghiệm tương tác)
- **Bài 11 – Oxygen và không khí:** Thử tính chất duy trì sự cháy của khí `O₂` với que đóm còn tàn đỏ.
- **Bài 16 – Hỗn hợp các chất & Dung dịch:** Hòa tan tinh thể thuốc tím `KMnO₄` trong nước tạo dung dịch đồng nhất.
- **Bài 17 – Tách chất khỏi hỗn hợp:** Cô cạn dung dịch muối ăn `NaCl` thu muối kết tinh.

### Khối 7 (3 thí nghiệm tương tác)
- **Bài 6 – Liên kết Ion & Cộng hóa trị:** So sánh tính dẫn điện của dung dịch nước đường và nước muối `NaCl` bằng đầu đo đèn LED.
- **Bài 18 – Nam châm & Từ tính kim loại:** Dùng nam châm tách bột sắt (`Fe`) ra khỏi hỗn hợp với bột lưu huỳnh (`S`).
- **Bài 25 – Hô hấp tế bào:** Chứng minh hạt nảy mầm hô hấp thải khí `CO₂` làm đục nước vôi trong `Ca(OH)₂`.

### Khối 8 (3 thí nghiệm tương tác)
- **Bài 2 – Phản ứng hóa học:** Đun nóng hỗn hợp `Fe + S` tạo chất mới `FeS` và kiểm chứng bằng nam châm.
- **Bài 6 – Tốc độ phản ứng & Chất xúc tác:** Khảo sát vai trò xúc tác của bột `MnO₂` trong phản ứng phân hủy `H₂O₂`.
- **Bài 8–9 – Acid – Base & Chất chỉ thị:** Nhận biết dung dịch `HCl` và `NaOH` bằng giấy quỳ tím và phenolphthalein.

### Khối 9 (13 thí nghiệm tương tác + 4 bài đang hoàn thiện)
- **Bài 23 – Alkane:** Đốt cháy khí butane (`C₄H₁₀`) từ bật lửa gas, quan sát hơi nước ngưng tụ và nhận biết khí `CO₂` bằng nước vôi trong `Ca(OH)₂`.
- **Bài 24 – Alkene:**
  - *TN 1:* Điều chế và đốt cháy khí ethylene (`C₂H₄`).
  - *TN 2:* Dẫn khí ethylene làm mất màu nước bromine (`Br₂`).
- **Bài 26 – Ethylic alcohol (`C₂H₅OH`):**
  - *TN 1:* Phản ứng đốt cháy ethylic alcohol (ngọn lửa xanh lam, kiểm chứng tỏa nhiệt bằng nhiệt kế, quy tắc an toàn với que đóm dài).
  - *TN 2:* Phản ứng của sodium (`Na`) với ethylic alcohol tuyệt đối và thử khí `H₂` bằng tiếng nổ `"PỐP!"`.
- **Bài 27 – Acetic acid (`CH₃COOH`):**
  - *5 phép thử chuẩn SGK:* Tác dụng với giấy quỳ tím, kim loại `Mg`, bột `CuO` (đun nhẹ), trung hòa `NaOH` có phenolphthalein, tác dụng với đá vôi `CaCO₃` (nhận biết khí `CO₂`).
  - *Mở rộng:* Phản ứng ester hóa với ethylic alcohol (xúc tác `H₂SO₄` đặc, đun nóng) tạo ethyl acetate mùi thơm.
- **Bài 29 – Carbohydrate (Glucose & Saccharose):**
  - *TN 1:* Phản ứng tráng bạc của Glucose với `AgNO₃` trong `NH₃` đun cách thủy `70–80 °C`.
  - *TN 2:* Thí nghiệm đối chứng phân biệt Glucose và Saccharose.
- **Đang hoàn thiện (có tóm tắt thí nghiệm & kiến thức SGK):** Bài 18 (Tính chất chung của kim loại), Bài 19 (Dãy hoạt động hóa học), Bài 30 (Tinh bột và cellulose), Bài 31 (Protein).

---

## 3. Cấu trúc Mã nguồn

```text
sinholab/
├── index.html          # Giao diện chính, Modal POE, Quiz, Sổ kiến thức, Phiếu A4, Cài đặt
├── styles.css          # Hệ thống thiết kế Responsive, Dark/Light, Liquid Glass & CSS in A4
├── netlify.toml        # Cấu hình triển khai, Cache tĩnh & Security Headers trên Netlify
├── gumi falling.gif    # Biểu tượng nút Credits trong Cài đặt
├── assets/
│   ├── favicon.svg     # Biểu tượng ứng dụng
│   ├── ryo-sketch.png  # Minh họa màn hình bài học đang hoàn thiện
│   ├── bgm/            # Danh sách 8 bản nhạc nền êm dịu
│   └── sfx/            # 12 hiệu ứng âm thanh thí nghiệm thực tế (CC0 - Freesound)
└── js/
    ├── audio.js        # Web Audio API cho SFX độ trễ thấp & trình phát nhạc nền
    ├── curriculum.js   # Dữ liệu chương trình KHTN 6–9 KNTT, POE, Quiz, Bảng chất
    ├── draw-props.js   # Đồ họa dụng cụ thủy tinh, chất lỏng, dòng rót, ngọn lửa & hạt
    ├── minigame.js     # Chế độ phóng to thao tác nhỏ giọt / gắp chính xác
    ├── labs-k6.js      # Mô phỏng 3 thí nghiệm KHTN 6 (Bài 11, 16, 17)
    ├── labs-k7.js      # Mô phỏng 3 thí nghiệm KHTN 7 (Bài 6, 18, 25)
    ├── labs-k8.js      # Mô phỏng 3 thí nghiệm KHTN 8 (Bài 2, 6, 8–9)
    ├── labs-bai23.js   # Mô phỏng Bài 23 (Alkane — Đốt cháy Butane)
    ├── labs-bai24.js   # Mô phỏng Bài 24 (Alkene — Ethylene & Nước Bromine)
    ├── labs-bai26.js   # Mô phỏng Bài 26 (Ethylic alcohol)
    ├── labs-bai27.js   # Mô phỏng Bài 27 (Acetic acid & Ester hóa)
    ├── labs-bai29.js   # Mô phỏng Bài 29 (Glucose & Saccharose)
    ├── ar-camera.js    # Điều khiển AR Cam (MediaPipe Hands 3D + Offline CV)
    └── app.js          # Điều phối ứng dụng, Canvas Responsive, Sổ kiến thức, Báo cáo A4 & CSV
```

---

## 4. Chạy thử cục bộ

Dự án là ứng dụng web tĩnh, không cần bước biên dịch. Mở bằng một HTTP server bất kỳ:

```bash
npx serve .
```

*(Lưu ý: Tính năng **AR Cam** yêu cầu chạy trên `https://` hoặc `http://localhost` / `http://127.0.0.1` để trình duyệt cấp quyền Camera).*

---

## 5. Thông tin Dự án

- **Đơn vị:** Trường TH&THCS Sìn Hồ · Năm học 2026–2027
- **Giáo viên hướng dẫn:** Thầy Nguyễn Ngọc Hiếu
- **Học sinh thực hiện:** Phạm Gia Bảo (Lớp 9A1), Bùi Xuân Trung (Lớp 9A1)
