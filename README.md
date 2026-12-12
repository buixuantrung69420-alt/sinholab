# SinHoLab — Phòng Thí Nghiệm Hóa Học Ảo Tương Tác KHTN 9

**SinHoLab** là nền tảng mô phỏng thí nghiệm Hóa học hữu cơ trực quan dành cho học sinh và giáo viên THCS, bám sát chương trình **Khoa học tự nhiên 9 – Bộ sách Kết nối tri thức với cuộc sống** (Chương trình GDPT 2018).

- **Website triển khai:** https://sinholab.netlify.app

---

## 1. Mục tiêu & Điểm mới Khoa học Kỹ thuật

1. **Thực hành an toàn – Học từ sai lầm thực tế:** Mô phỏng không chỉ quy trình chuẩn mà còn tái hiện trực quan các tình huống mất an toàn phòng thí nghiệm (lấy quá lượng cồn gây bùng lửa, châm lửa trực tiếp, rót thêm cồn khi đang cháy, quên mở nắp, đun quá giới hạn nhiệt kế, vũng cồn tràn bắt lửa...) mà ngoài đời thực không thể cho học sinh thử.
2. **Mô hình sư phạm POE (Predict – Observe – Explain):** Học sinh đưa ra dự đoán trước thí nghiệm, trực tiếp thao tác quan sát hiện tượng – âm thanh – nhiệt độ, đối chiếu dự đoán ban đầu và trả lời câu hỏi trắc nghiệm rút ra kiến thức cốt lõi.
3. **Tương tác Kép (Chuột / Cảm ứng & Camera AR Cử chỉ tay 3D):** Hỗ trợ cả thao tác kéo thả truyền thống trên điện thoại/máy tính bảng/bảng tương tác thông minh và điều khiển không chạm bằng cử chỉ bàn tay qua Webcam (MediaPipe Hands 3D kết hợp bộ lọc chống rung One-Euro Filter + chế độ thị giác máy tính Offline dự phòng).
4. **Phiếu báo cáo thực hành A4 & Xuất dữ liệu thực nghiệm CSV:** Hỗ trợ học sinh xuất/in phiếu báo cáo thí nghiệm nộp giáo viên và hỗ trợ thu thập số liệu thực nghiệm sư phạm (thời gian hoàn thành, tỷ lệ dự đoán POE, điểm đánh giá, số cảnh báo an toàn).
5. **Hiệu năng cao 60/120 FPS thuần Web:** Viết bằng HTML5 Canvas + Vanilla JavaScript tối ưu bộ nhớ đệm Sprite, không phụ thuộc framework nặng, chạy mượt trên cả điện thoại cấu hình phổ thông và máy chiếu lớp học.

---

## 2. Danh mục Thí nghiệm Mô phỏng (KHTN 9)

### Bài 26: Ethylic alcohol (`C₂H₅OH`)
- **Thí nghiệm 1:** Phản ứng đốt cháy ethylic alcohol (ngọn lửa xanh lam nhạt, kiểm chứng tỏa nhiệt bằng nhiệt kế, quy tắc dùng que đóm dài an toàn).
- **Thí nghiệm 2:** Phản ứng của sodium (`Na`) với ethylic alcohol tuyệt đối và thử khí hydrogen (`H₂`) thoát ra bằng tiếng nổ `"PỐP!"`.

### Bài 27: Acetic acid (`CH₃COOH`)
- **Phép thử 1:** Tác dụng với chất chỉ thị giấy quỳ tím.
- **Phép thử 2:** Tác dụng với kim loại magnesium (`Mg`).
- **Phép thử 3:** Tác dụng với copper(II) oxide (`CuO`) khi đun nóng nhẹ.
- **Phép thử 4:** Phản ứng trung hòa dung dịch `NaOH` có chỉ thị phenolphthalein.
- **Phép thử 5:** Tác dụng với đá vôi (`CaCO₃`) và nhận biết khí `CO₂` bằng nước vôi trong `Ca(OH)₂`.
- **Phép thử 6:** Phản ứng ester hóa giữa acetic acid và ethylic alcohol (xúc tác `H₂SO₄` đặc, đun nóng) tạo ethyl acetate mùi thơm tách lớp.

### Bài 29: Carbohydrate — Glucose & Saccharose
- **Thí nghiệm 1:** Phản ứng tráng bạc của Glucose với dung dịch `AgNO₃` trong `NH₃` (thuốc thử Tollens) đun cách thủy ở `70–80 °C`.
- **Thí nghiệm 2:** Thí nghiệm đối chứng phân biệt dung dịch Glucose và dung dịch Saccharose bằng phản ứng tráng bạc.

---

## 3. Cấu trúc Mã nguồn

```text
sinholab/
├── index.html          # Giao diện chính, hệ thống Modal POE, Báo cáo A4, Bảng tuần hoàn
├── styles.css          # Hệ thống thiết kế Responsive, Dark/Light mode & CSS in ấn A4
├── netlify.toml        # Cấu hình triển khai, Cache tĩnh & HTTP Security Headers trên Netlify
├── assets/
│   ├── favicon.svg     # Biểu tượng ứng dụng
│   └── sfx/            # Hiệu ứng âm thanh thí nghiệm thực tế (CC0 Public Domain - Freesound)
└── js/
    ├── audio.js        # Bộ giải mã Web Audio API độ trễ thấp + âm thanh tổng hợp dự phòng
    ├── curriculum.js   # Ngân hàng kiến thức chuẩn CT GDPT 2018, POE, Quiz, Bảng tuần hoàn
    ├── draw-props.js   # Bộ dựng đồ họa dụng cụ thủy tinh, chất lỏng, hạt & bộ đệm Offscreen
    ├── minigame.js     # Chế độ thao tác cận cảnh chính xác (có thể bật/tắt linh hoạt)
    ├── labs-bai26.js   # Mô phỏng vật lý - hóa học Bài 26 (Ethylic alcohol)
    ├── labs-bai27.js   # Mô phỏng vật lý - hóa học Bài 27 (Acetic acid & Ester hóa)
    ├── labs-bai29.js   # Mô phỏng vật lý - hóa học Bài 29 (Tráng bạc & Đối chứng Saccharose)
    ├── ar-camera.js    # Điều khiển cử chỉ tay 3D qua Camera AR (MediaPipe + Offline CV)
    └── app.js          # Điều phối ứng dụng, Responsive Canvas, POE, Báo cáo & Xuất CSV
```

## 4. Chạy thử cục bộ

Dự án là ứng dụng web tĩnh không cần bước biên dịch. Chỉ cần mở bằng một HTTP server bất kỳ:

```bash
npx serve .
```

*(Lưu ý: Tính năng Camera AR yêu cầu chạy trên `https://` hoặc `http://localhost` để trình duyệt cấp quyền Webcam).*
