---
name: Web Design - Loading Skeleton Screens
description: Kỹ năng tạo màn hình khung xương (Skeleton) để giảm cảm giác chờ đợi khi tải dữ liệu.
---

# Kỹ năng: Loading Skeleton Screens

## 1. Khái niệm & Ứng dụng
Thay vì hiển thị một vòng tròn xoay xoay (Spinner) giữa màn hình trắng bóc, ta hiển thị các khối xám có hình dáng giống hệt dữ liệu sắp tải ra (khối hình chữ nhật cho ảnh, các dòng kẻ xám cho chữ).
- **Ứng dụng:** Tải danh sách sản phẩm, Tải bài viết trên Facebook/Youtube.

## 2. Tiêu chuẩn Kỹ thuật
- **Hiệu ứng Shimmer (Lấp lánh):** Các khối xám phải có hiệu ứng một dải sáng bóng lướt qua liên tục từ trái qua phải để báo hiệu "Đang xử lý". 
- **Cách làm:** Dùng CSS `linear-gradient` chéo (45deg), trong đó có một dải màu sáng hơn ở giữa. Sau đó dùng `@keyframes` đẩy `background-position` trượt liên tục. Đặt `background-size: 200% 100%`.
- **Tránh xê dịch Layout:** Khung Skeleton phải có kích thước (width/height) CHÍNH XÁC bằng với nội dung thật sắp hiển thị để khi nội dung tải xong đè lên, giao diện không bị giật nảy lên xuống (Cumulative Layout Shift - CLS).
