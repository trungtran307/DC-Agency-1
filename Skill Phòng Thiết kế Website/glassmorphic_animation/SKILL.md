---
name: Web Design - Glassmorphic Animation Effect
description: Kỹ năng thiết kế giao diện kính mờ (Glassmorphism) và hiệu ứng ánh sáng đi qua kính.
---

# Kỹ năng: Glassmorphic Animation

## 1. Khái niệm & Ứng dụng
Tạo ra các tấm kính mờ (Frosted glass) lơ lửng trên nền có nhiều màu sắc. Khi background phía sau kính chuyển động, mặt kính sẽ phản chiếu và khuếch tán màu sắc tuyệt đẹp.
- **Ứng dụng:** Thẻ Credit Card 3D, Giao diện Dashboard tài chính, Card NFT.

## 2. Tiêu chuẩn Kỹ thuật
- **Bí kíp CSS Glass:** Thuộc tính sống còn là `backdrop-filter: blur(15px);`. Nó sẽ làm mờ mọi thứ nằm ĐẰNG SAU thẻ thẻ div đó. Thẻ div kính cũng cần có `background: rgba(255, 255, 255, 0.1);` (màu nền bán trong suốt) và một cái viền sáng mỏng `border: 1px solid rgba(255, 255, 255, 0.2);` để tạo độ sắc nét cho viền kính.
- **Hoạt cảnh phía sau kính:** Tạo 2-3 khối tròn màu sắc (Blobs) đằng sau tấm kính và dùng `@keyframes` cho chúng di chuyển lơ lửng, cuộn xoắn vào nhau. Khi các khối màu này lướt qua dưới mặt kính mờ, nó tạo ra hiệu ứng màu loang vô cùng sang trọng, bắt mắt (Thường thấy trên website của Apple).
