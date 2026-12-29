# AR LAB – Hỗ Trợ Thực Hành Hóa Học & Vật Lí THCS

Trang web triển khai: https://buixuantrung69420-alt.github.io/sinholab/

## Giới thiệu
**AR LAB** là phần mềm mô phỏng thí nghiệm chạy trực tiếp trên trình duyệt web (thuần HTML/CSS/JavaScript, không cần cài đặt thêm), giúp học sinh THCS chuẩn bị bài trước khi vào phòng thực hành và ôn tập lại hiện tượng sau giờ học.

Phần mềm đóng vai trò **công cụ hỗ trợ học tập**, không thay thế thí nghiệm thật trên lớp.

## Quy mô nội dung (SGK KHTN 6–9 · Kết nối tri thức)
Hiện có **65 bài học sẵn sàng · 102 thí nghiệm / hoạt động thực hành** (32 bài Hóa học/Sinh–Hóa + 33 bài Vật lí), chi tiết chương trình nằm tại [`docs/TONG_HOP_KHTN_6_9_KNTT.md`](docs/TONG_HOP_KHTN_6_9_KNTT.md).

### 1. Phân môn Hóa học & Sinh–Hóa (32 bài)
- **Lớp 6:** Kính lúp & kính hiển vi quang học, sự nóng chảy/đông đặc/sôi, hơi nước & % thể tích Oxygen trong không khí, vật liệu dẫn nhiệt/dẫn điện, đá vôi (`CaCO₃`), lọc & chiết, dung dịch `KMnO₄`, cô cạn dung dịch muối ăn `NaCl`.
- **Lớp 7:** Liên kết Ion & Cộng hóa trị, nam châm & từ tính kim loại, quang hợp tạo tinh bột & thải `O₂`, hô hấp tế bào thải `CO₂`, thân vận chuyển nước & lá thoát hơi nước.
- **Lớp 8:** Thiết bị đo `pH`, phản ứng hóa học (`Fe + S`), định luật bảo toàn khối lượng (`BaCl₂ + Na₂SO₄`), tốc độ phản ứng & xúc tác (`MnO₂`), acid loãng + kim loại (`Zn`, `Fe`), acid – base & chỉ thị màu, thang `pH 1–14`, oxide (`CO₂`, `CuO`), tính chất hóa học của muối (4 ống nghiệm).
- **Lớp 9:** Đủ **9 bài trọng tâm**: Bài 18 (`Na`, `Fe` + `Cl₂`), Bài 19 (dãy hoạt động hóa học), Bài 23 (`Alkane`), Bài 24 (`Ethylene`), Bài 26 (`Ethylic alcohol`), Bài 27 (`Acetic acid` & tạo mùi ester), Bài 29 (`Glucose` & `Saccharose`), Bài 30 (Tinh bột & cellulose), Bài 31 (`Protein`).

### 2. Phân môn Vật lí (33 bài)
- **Lớp 6:** Đo chiều dài, khối lượng, thời gian, nhiệt độ; nhận biết tác dụng của lực; khảo sát độ dãn lò xo; đo lực / trọng lượng bằng lực kế; lực cản của nước.
- **Lớp 7:** Đo tốc độ bằng cổng quang điện, truyền âm, độ to & độ cao âm, phản xạ & hấp thụ âm, năng lượng ánh sáng & bóng tối, định luật phản xạ ánh sáng, ảnh qua gương phẳng, nam châm điện, kim nam châm tự do (Bài 18), thí nghiệm Oersted – từ phổ – đường sức từ (Bài 19).
- **Lớp 8:** Khối lượng riêng, áp suất chất rắn & chất lỏng, lực đẩy Archimedes, đòn bẩy, nhiễm điện do cọ xát, năng lượng nhiệt & joulemeter, dẫn nhiệt & nở vì nhiệt, mạch điện đơn giản (Bài 22), tác dụng nhiệt – phát sáng – hóa học của dòng điện (Bài 23), cường độ dòng điện & hiệu điện thế (Bài 24).
- **Lớp 9:** Khúc xạ ánh sáng, phản xạ toàn phần, tán sắc qua lăng kính, thấu kính hội tụ/phân kì & đo tiêu cự Silbermann, cảm ứng điện từ & dòng điện xoay chiều, điện trở & Định luật Ohm (Bài 11), đoạn mạch nối tiếp & song song (Bài 12).

## Tính năng chính
- **Học theo quy trình chuẩn:** Giới thiệu mục tiêu → Đoán trước kết quả (POE) → Thực hành kéo–thả → Câu hỏi củng cố → Xuất phiếu bài làm (in A4 / Excel).
- **Hướng dẫn từng bước thông minh:** Thanh chỉ dẫn `Bước X/N` và vòng/mũi tên hướng dẫn tự động chuyển sang thao tác tiếp theo theo đúng tiến độ thực hành.
- **Tìm kiếm bài học nhanh:** Ô tìm kiếm không dấu ngay trên thanh bên trái, tìm theo tên bài, mã bài, lớp hoặc thí nghiệm.
- **Sổ tay KHTN mở 2 trang:**
  - Trang trái là mục lục chia theo **Hóa học / Vật lí**, lọc lớp `L6–L9`, lọc **Đã ghi / Ôn thi (★)** và thanh tiến độ.
  - Trang phải là trang vở kẻ ngang gồm dụng cụ, nhật ký thí nghiệm + công thức/PTHH, giấy nhớ học nhanh và ô **Ghi chú tự ghi của em** (tự lưu trên trình duyệt bằng `localStorage`).
  - Hỗ trợ chế độ **Che đáp án** để tự nhẩm lại trước khi lật xem, đánh dấu `★`, và lật trang bằng phím mũi tên `←` / `→`.
- **AR Cam tích hợp sẵn offline:** Điều khiển thí nghiệm bằng cử chỉ tay qua camera không cần internet nhờ bộ nhận diện trong `assets/mediapipe/`. Thanh điều khiển đã được rút gọn chỉ còn trạng thái và 3 nút chính (*Cách dùng*, *Tùy chọn*, *Tắt Camera*).
- **Giao diện Sáng / Tối & Thông báo dễ chú ý:** Hỗ trợ Light/Dark mode, thông báo cảnh báo tự ẩn kèm thanh đếm ngược và hiệu ứng làm nổi bật khi chuyển bước.
- **Tài nguyên sạch bản quyền:** Biểu tượng SVG tự vẽ và hiệu ứng âm thanh CC0 phục vụ giáo dục *(nhạc nền tạm ẩn trên giao diện nhưng vẫn giữ mã nguồn trong `js/audio.js`)*.

## Cấu trúc thư mục
```text
sinholab/
├── index.html                  # Giao diện chính, start menu, sổ tay, modal, AR Cam
├── styles.css                  # Hệ thống giao diện Light/Dark & bố cục sổ tay 2 trang
├── netlify.toml                # Cấu hình deploy Netlify
├── docs/
│   └── TONG_HOP_KHTN_6_9_KNTT.md
├── assets/
│   └── mediapipe/              # Nhận diện bàn tay offline cho AR Cam
└── js/
    ├── app.js                  # Điều phối ứng dụng, hướng dẫn, tìm kiếm, sổ tay 2 trang
    ├── ar-camera.js            # Điều khiển AR Cam & cử chỉ tay
    ├── audio.js                # Hiệu ứng âm thanh (SFX) & mã nguồn BGM
    ├── draw-props.js           # Vẽ dụng cụ thí nghiệm trên Canvas
    ├── minigame.js             # Thao tác chính xác (close-up minigame)
    ├── curriculum.js           # Danh mục bài học, câu hỏi POE & quiz
    ├── curriculum-extra.js     # Dữ liệu bổ sung cho các bài KHTN 6–9 mở rộng
    └── labs-*.js               # Các mô-đun thí nghiệm Hóa học & Vật lí (Lớp 6–9)
```

## Chạy thử trên máy tính
Vì dự án là web tĩnh, bạn có thể mở trực tiếp bằng bất kỳ HTTP server cục bộ nào (không cần `npm install`), ví dụ:
- **VS Code Live Server:** mở thư mục dự án → *Open with Live Server* ở `index.html`.
- **Python:** `python -m http.server 8080` rồi truy cập `http://localhost:8080/`.
- **Node.js:** `npx serve .`

## Thông tin dự án
- **Đơn vị:** Trường TH&THCS Sìn Hồ · Năm học 2026–2027
- **Giáo viên hướng dẫn:** Thầy Nguyễn Ngọc Hiếu
- **Học sinh thực hiện:** Phạm Gia Bảo (9A1), Bùi Xuân Trung (9A1)
