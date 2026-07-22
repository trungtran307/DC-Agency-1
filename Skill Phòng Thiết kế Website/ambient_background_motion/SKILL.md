---
name: Web Design - Ambient Background Motion
description: Kỹ năng tạo chuyển động nền tinh tế, tự nhiên (Ambient Motion) không gây phân tâm.
---

# Kỹ năng: Ambient Background Motion

## 1. Khái niệm & Ứng dụng
Những chuyển động nền chậm rãi, lặp lại vô tận (Infinite loop), tạo cảm giác trang web đang "sống" mà không thu hút quá nhiều sự chú ý của người dùng khỏi nội dung chính.
- **Ứng dụng:** Nền của Hero Section các trang SaaS, Màn hình chờ, Footer, làm nền cho các khối văn bản dài.

## 2. Các hiệu ứng phổ biến
- **Mesh Gradients / Aurora:** Những mảng màu gradient hòa quyện và di chuyển chậm rãi vào nhau.
- **Floating Particles / Dust:** Các hạt bụi li ti lơ lửng ngẫu nhiên.
- **Slow Waves:** Các đường sóng gợn nhẹ đè lên nhau.

## 3. Tiêu chuẩn Kỹ thuật
- **Sử dụng CSS thuần khi có thể:** Tạo Mesh Gradient bằng CSS `background-image: radial-gradient()` kết hợp `@keyframes` xoay vòng (Rotate) là cách nhẹ nhất.
- **SVG Filters:** Sử dụng `<feTurbulence>` để tạo hiệu ứng noise/hạt sần, mang lại vẻ đẹp điện ảnh (Cinematic Grain) cực kỳ sang trọng.
- **Giảm sự phân tâm:** Độ tương phản của hiệu ứng nền phải cực thấp. Tốc độ di chuyển phải rất chậm (vd: animation duration từ 15s đến 30s).
- **Performance:** Nếu dùng Canvas/WebGL cho Ambient, phải giới hạn Frame Rate (FPS) xuống khoảng 30fps hoặc thấp hơn vì nó không cần chuyển động quá mượt, tiết kiệm CPU đáng kể.
