---
description: Quy chuẩn kiến trúc, đồ họa Canvas, tương tác thí nghiệm, giao diện và đối chiếu báo cáo KHKT cho dự án SinHoLab (AR LAB).
---

# SinHoLab (AR LAB) — Quy chuẩn dự án

## 1. Kiến trúc & Môi trường
- Dự án là web tĩnh thuần HTML/CSS/JavaScript (`index.html`, `styles.css`, `js/*.js`), không dùng bundler, không có `node`/`npm` trên máy phát triển.
- Shell là **Windows PowerShell 5.1**: không dùng `&&`/`||`, không giả định tiện ích POSIX (`grep`, `head`, `rm -rf`). Chạy máy chủ cục bộ bằng `HttpListener` (`mo_offline.ps1`).
- Mọi đường dẫn trong `manifest.json` và `sw.js` **bắt buộc dùng đường dẫn tương đối (`./`)** để chạy đúng cả trên GitHub Pages (`/sinholab/`), Netlify (`/`) và `localhost`.
- Trong Service Worker (`sw.js`), chỉ lưu vào Cache API khi `req.method === 'GET'`, không có header `Range`, và `res.status === 200` (tránh lỗi `206 Partial Content` với `.mp3`).

## 2. Chuẩn mô phỏng Canvas & Mô-đun thí nghiệm (`js/labs-*.js`)
- **Đồ họa thống nhất:** Tận dụng tối đa các hàm vẽ dụng cụ chuẩn trong `js/draw-props.js`. Tuyệt đối không dùng `ctx.shadowBlur`, luôn cân bằng `ctx.save()` / `ctx.restore()`, đảm bảo hiển thị rõ ở cả Light/Dark mode và khi bật nền AR Cam.
- **Dụng cụ & quy trình thực tế:** Trang bị đầy đủ dụng cụ phụ trợ sát thực tế phòng thí nghiệm (ví dụ có bật lửa để học sinh châm que đóm, nến hoặc đèn cồn trước khi thử; có giá đỡ, kẹp, ống nhỏ giọt/pipette, cốc đong, thước đo...). Ưu tiên thao tác kéo–thả, xoay góc có khấc hút tự động (auto-align / detent) thay vì chỉ dùng nút bấm tăng/giảm đơn điệu.
- **Hướng dẫn từng bước không bao giờ kẹt ở Bước 1:**
  - `getChecklist(expId)` phải tách rõ từng bước thao tác thực tế (không gộp nhiều hành động vào 1 dòng `d.run.done`).
  - `getNextStep(expId)` phải dời tọa độ mũi tên `from`/`to` tới đúng nút/dụng cụ chưa làm tiếp theo; khi đang chờ phản ứng/hoạt ảnh chạy thì trả `from: null` kèm thông báo quan sát.
  - Ngăn soft-lock khi học sinh bật/tắt đèn, công tắc hoặc thao tác sai thứ tự.
- **Điều hướng thông minh:** Khi bấm vào bài/thí nghiệm chưa mở khóa (từ Sidebar, thanh thí nghiệm hoặc thẻ Tình huống an toàn), tự động chuyển tới thí nghiệm đầu tiên chưa hoàn thành cần làm để mở khóa kèm thông báo ngắn.

## 3. Giao diện, Chú ý thị giác & Đối chiếu báo cáo KHKT
- **Độ tương phản cao:** Tránh dùng màu xanh biển tối trên nền đen gây chìm chữ/nút tiện ích; giữ tầng màu rõ nét (≥ 4.5:1) giữa nền, thẻ, viền, thanh hướng dẫn và các nút truy cập nhanh (*Dự đoán POE*, *Toàn màn hình*, *Nguyên tố hóa học*).
- **Thu hút chú ý & hỗ trợ học sinh:** Thông báo cảnh báo tự ẩn có thanh đếm ngược; phần Dự đoán (POE) và hỗ trợ khi học sinh kẹt lâu (~30 giây) phải nổi bật, không chặn thao tác và có nút xem làm mẫu.
- **Bảo toàn tính năng & khớp báo cáo KHKT:**
  - Đưa nút bật/tắt nhạc nền (BGM) gọn gàng trong **Cài đặt** (mặc định **TẮT / OFF**), giữ nguyên mã nguồn trong `js/audio.js`.
  - AR Cam giữ thanh điều khiển gọn 3 nút (*Cách dùng*, *Tùy chọn*, *Tắt Camera*), đặt *Căn lại tay*, *Độ nhạy*, *Đổi camera* trong *Tùy chọn* để khớp số liệu báo cáo KHKT (`82,0% → 89,3%` ngược sáng).
  - Bảo toàn đầy đủ 16 kịch bản an toàn (`EASTER_EGGS`), chu trình POE 5 bước, Sổ tay KHTN 2 trang, tìm kiếm sidebar, xuất A4/Excel và PWA offline (`sw.js`, `manifest.json`, `mo_offline.bat`).

## 4. Kiểm tra bắt buộc sau khi sửa mã
- Sau mọi thay đổi ở `js/*.js` hoặc `styles.css`, luôn chạy kiểm tra cân bằng dấu ngoặc/chuỗi/regex/template literal trên **toàn bộ tệp** đã sửa để chặn `SyntaxError` (như thiếu `} catch (e) {}`) trước khi bàn giao.
- Khi thêm/xóa tệp JS hoặc SFX, cập nhật đồng bộ `PRECACHE_URLS` trong `sw.js`.
