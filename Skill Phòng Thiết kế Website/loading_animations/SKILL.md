---
name: Web Design - Loading Animations
description: Kỹ năng thiết kế màn hình chờ tải trang (Pre-loader) ấn tượng.
---

# Kỹ năng: Loading Animations

## 1. Khái niệm & Ứng dụng
Màn hình che kín web lúc bắt đầu truy cập để che giấu quá trình tải tài nguyên (ảnh lớn, file 3D) và hé lộ dần thương hiệu.
- **Ứng dụng:** Các website có thư viện 3D WebGL nặng, Portfolio nghệ thuật.

## 2. Tiêu chuẩn Kỹ thuật
- **Đếm % thực tế (Real Progress):** Nếu web nặng, hãy tính toán % tải thật của hình ảnh/video thay vì chạy ảo `setTimeout`. (Sử dụng sự kiện `window.onload` hoặc Promise.all để bắt trạng thái tải).
- **Thoát màn hình tải (Exit Animation):** Đừng làm preloader biến mất đột ngột. Hãy chẻ nó làm đôi trượt sang hai bên (Split sliding), hoặc trượt ngược lên trên (`transform: translateY(-100%)`) bằng tốc độ nhanh dần (ease-in) để mở ra thế giới thực của trang web một cách kịch tính.
- **Z-Index:** Luôn nhớ set `z-index` cao nhất (vd: 9999) cho màn loading để không bị các thẻ sticky cản trở.
