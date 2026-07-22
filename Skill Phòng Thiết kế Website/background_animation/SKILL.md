---
name: Web Design - Background Website Animations
description: Kỹ năng tạo các thành phần đồ họa nền chuyển động tổng quát.
---

# Kỹ năng: Background Animations

## 1. Khái niệm & Ứng dụng
Không chỉ là các dải màu, đây là các hiệu ứng nền có hình khối (như các khối hình học trôi nổi, bầu trời sao, cơn mưa ma trận - Matrix rain).
- **Ứng dụng:** Nổi bật Hero Section, mang lại chủ đề (Theme) rõ ràng cho toàn bộ trang web (vd: web giáng sinh có tuyết rơi).

## 2. Tiêu chuẩn Kỹ thuật
- **Canvas vs DOM:** Nếu có quá nhiều hạt (trên 50 hạt), BẮT BUỘC phải vẽ bằng HTML5 `<canvas>`. Nếu dùng 50 thẻ `<div>` bay lượn bằng CSS, trình duyệt sẽ bị quá tải DOM và giật lag khủng khiếp.
- **Thư viện đề xuất:** Particles.js hoặc tsParticles là các thư viện tiêu chuẩn công nghiệp cực kỳ nhẹ để tạo background hạt trôi nổi nối với nhau bằng các đường line.
- **Z-Index:** Luôn nhớ set `z-index` của thẻ canvas nền là giá trị âm (vd: `-1`) và `pointer-events: none;` để nền không che mất các nút bấm hoặc cản trở người dùng bôi đen copy chữ.
