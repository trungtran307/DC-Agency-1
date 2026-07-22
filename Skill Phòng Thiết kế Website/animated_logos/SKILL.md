---
name: Web Design - Animated Logos
description: Kỹ năng làm chuyển động Logo thương hiệu một cách tinh tế.
---

# Kỹ năng: Animated Logos

## 1. Khái niệm & Ứng dụng
Thêm sức sống cho logo thay vì chỉ để một bức ảnh tĩnh `.png`.
- **Ứng dụng:** Màn hình Loading ban đầu (Preloader), Logo ở thanh Navbar khi người dùng cuộn trang.

## 2. Tiêu chuẩn Kỹ thuật
- **LottieFiles:** Tốt nhất nên yêu cầu Designer làm hiệu ứng Logo bằng After Effects, sau đó xuất ra định dạng Lottie (.json). Lottie render bằng Canvas/SVG rất mượt và cực nhẹ so với ảnh GIF/Video.
- **Tránh gây mất tập trung:** Logo animate chỉ nên chạy 1 lần lúc trang tải xong, hoặc khi hover chuột vào. Không nên để logo giật nhấp nháy liên tục ở thanh menu.
