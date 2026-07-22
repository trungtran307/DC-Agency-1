---
name: Web Design - Animated Icons
description: Kỹ năng thiết kế các Icon chuyển động tinh tế nhằm tăng UX.
---

# Kỹ năng: Animated Icons

## 1. Khái niệm & Ứng dụng
Icon chuyển động phản hồi lại thao tác của người dùng.
- **Ứng dụng:** Nút tim (Heart) nảy lên khi bấm Thích, Nút Hamburger menu biến thành dấu X khi mở menu, Chuông thông báo rung lên.

## 2. Tiêu chuẩn Kỹ thuật
- **Micro-interactions:** Hiệu ứng phải cực kỳ nhanh (thường dưới 300ms) để không làm người dùng cảm thấy bị chậm trễ khi thao tác.
- **SVG + CSS Transitions:** Hầu hết các hiệu ứng icon đều có thể giải quyết gọn gàng bằng CSS thuần. Ví dụ: Hamburger menu chỉ cần xoay (`transform: rotate`) và dịch chuyển các thanh ngang.
- **Lordicon:** Nếu muốn tiết kiệm thời gian, tích hợp các icon Lottie có sẵn từ thư viện Lordicon, chúng tự động animate khi hover.
