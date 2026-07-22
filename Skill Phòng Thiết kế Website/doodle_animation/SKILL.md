---
name: Web Design - Doodle Web Animations
description: Kỹ năng thêm các nét vẽ tay nghịch ngợm (Doodles) chuyển động vào website.
---

# Kỹ năng: Doodle Web Animations

## 1. Khái niệm & Ứng dụng
Doodle là những hình vẽ nguệch ngoạc bằng tay (mũi tên chỉ trỏ, dấu khoanh tròn chữ, hình ngôi sao nhỏ). Khi chúng có hoạt ảnh (wiggle), website trông sẽ cực kỳ thân thiện, thủ công và sáng tạo.
- **Ứng dụng:** Portfolio thiết kế, trang web bán đồ handmade, giáo dục trẻ em, hoặc dùng mũi tên vẽ tay để chỉ vào nút "Mua ngay".

## 2. Tiêu chuẩn Kỹ thuật
- **Hiệu ứng Wiggle (Rung rinh):** Để nét vẽ tay giống như đang sống, người ta thường cho chúng giật nhẹ. Đừng làm chuyển động mượt, hãy dùng CSS `animation-timing-function: steps(3)` kết hợp đổi `transform: rotate` vài độ qua lại để tạo cảm giác Stop-motion/Hand-drawn.
- **Tập tin SVG thô (Rough.js):** Có một thư viện rất hay là Rough.js giúp tự động biến các hình học SVG sắc nét (Vuông, tròn) thành các nét vẽ tay bút chì thô ráp và cho chúng rung rinh.
