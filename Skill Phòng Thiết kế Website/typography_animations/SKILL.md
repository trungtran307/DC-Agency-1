---
name: Web Design - Expressive Typography Animations
description: Kỹ năng thiết kế các hoạt ảnh chữ nghệ thuật (Kinetic Typography) biến chữ viết thành yếu tố đồ họa động.
---

# Kỹ năng: Expressive Typography Animations

## 1. Khái niệm & Ứng dụng
Kinetic Typography là việc biến chữ viết thành yếu tố hình ảnh chuyển động, thu hút sự chú ý mạnh mẽ mà không cần dùng quá nhiều hình ảnh hay video.
- **Ứng dụng:** Tiêu đề (Hero Title), Landing Page sáng tạo, Agency Portfolio, làm nổi bật Slogan.

## 2. Các hiệu ứng phổ biến
- **Text Reveal:** Chữ trượt lên từ một mặt nạ (Masking) ẩn.
- **Variable Font Animations:** Chữ tự động thay đổi độ dày (Weight) hoặc độ rộng (Width) một cách mượt mà khi cuộn hoặc hover.
- **Text Marquee / Ticker:** Dòng chữ chạy ngang liên tục.

## 3. Tiêu chuẩn Kỹ thuật
- **Sử dụng GSAP SplitText (hoặc SplitType.js):** Công cụ tốt nhất để cắt câu thành từng từ (words) hoặc từng chữ cái (chars) để animate độc lập.
- **Performance:** KHÔNG BAO GIỜ animate thuộc tính `font-size`, `letter-spacing` vì sẽ bắt trình duyệt vẽ lại Layout liên tục gây lag. CHỈ animate `transform: translate`, `scale` và `opacity`.
- **Variable Fonts:** Ưu tiên dùng Variable Fonts (.woff2) để giảm dung lượng tải trang mà vẫn có thể chuyển đổi mượt mà giữa hàng trăm kiểu dáng chữ.
