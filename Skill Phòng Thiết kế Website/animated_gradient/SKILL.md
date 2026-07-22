---
name: Web Design - Animated Gradient Effects
description: Kỹ năng tạo hiệu ứng dải màu (Gradient) chuyển động liên tục.
---

# Kỹ năng: Animated Gradient Effects

## 1. Khái niệm & Ứng dụng
Tạo ra các dải màu loang liên tục thay đổi tạo cảm giác bồng bềnh, mượt mà và cực kỳ hiện đại. Rất phổ biến trên các trang web Web3, AI và SaaS.
- **Ứng dụng:** Nền (Background) cho Hero Section, Hiệu ứng viền (Border) phát sáng cho nút bấm, Text đổ màu (Gradient Text) lấp lánh.

## 2. Tiêu chuẩn Kỹ thuật
- **Background Gradient:** Đặt `background-size: 200% 200%;` hoặc lớn hơn, sau đó dùng `@keyframes` để thay đổi `background-position` từ `0% 50%` sang `100% 50%` và ngược lại. Đây là cách nhẹ nhất và dễ nhất bằng CSS thuần.
- **Gradient Text:** Để chữ hiển thị gradient, cần sử dụng `background-clip: text;` và `-webkit-text-fill-color: transparent;`. Tương tự, animate `background-position` để chữ như đang phát sáng lấp lánh.
- **Mesh Gradient phức tạp:** Nếu cần dải màu phức tạp xoắn vào nhau, có thể dùng WebGL (nhẹ) thay vì dùng video để trang web load nhanh hơn.
