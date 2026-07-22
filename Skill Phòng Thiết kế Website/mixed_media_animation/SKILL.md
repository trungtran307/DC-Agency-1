---
name: Web Design - Mixed Media Web Animation
description: Kỹ năng kết hợp đa phương tiện (ảnh thật, hình vẽ, video) thành một thể thống nhất sinh động.
---

# Kỹ năng: Mixed Media Animation

## 1. Khái niệm & Ứng dụng
Phong cách ghép dán (Collage), kết hợp giữa ảnh chụp sắc nét thực tế với các nét vẽ nguệch ngoạc bằng SVG, hoặc cắt ghép cắt lớp.
- **Ứng dụng:** Trang web thời trang streetwear, Portfolio cá nhân phá cách, Quảng cáo sự kiện sáng tạo.

## 2. Tiêu chuẩn Kỹ thuật
- **Z-Index Layering:** Tách biệt ảnh người thật (đã tách nền), ảnh nền texture, và các layer vẽ tay SVG. Dùng `z-index` để tạo chiều sâu.
- **CSS Blend Modes:** Sử dụng `mix-blend-mode` (như multiply, overlay, screen) để các layer SVG hòa quyện tự nhiên với ảnh thật bên dưới, tạo cảm giác như nét mực thật được viết lên ảnh.
- **Stop-motion Vibe:** Để phong cách Mixed Media trông "Nghệ" hơn, có thể giảm frame rate của các animation vẽ tay (bằng CSS `steps()` timing function) để tạo cảm giác giật giật (Stop-motion).
