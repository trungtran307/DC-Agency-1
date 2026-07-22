---
name: Web Design - Faux 3D Animation Effects
description: Kỹ năng tạo hiệu ứng giả 3D (Faux 3D) bằng CSS thuần túy mà không cần WebGL.
---

# Kỹ năng: Faux 3D Animation

## 1. Khái niệm & Ứng dụng
Tạo cảm giác chiều sâu 3D bằng cách sử dụng hiệu ứng bóng đổ, luật phối cảnh (perspective) và xoay các lớp ảnh phẳng (Layers).
- **Ứng dụng:** Hiệu ứng lật thẻ (Card Flip), Parallax các layer giấy xếp chồng lên nhau, Tilt Effect cho thẻ sản phẩm.

## 2. Tiêu chuẩn Kỹ thuật
- **Perspective:** Thuộc tính sống còn của Faux 3D là `perspective` (vd: `perspective: 1000px`) đặt ở thẻ cha. Nếu không có nó, mọi chuyển động 3D sẽ trông phẳng lỳ.
- **CSS Transforms:** Sử dụng kết hợp `rotateX()`, `rotateY()`, `translateZ()`. 
- **Tilt Effect:** Lắng nghe tọa độ chuột trên một bức ảnh tĩnh, dùng một công thức toán học nhỏ để biến đổi tọa độ đó thành các giá trị `rotateX` và `rotateY`, giúp bức ảnh nghiêng đi như thể người dùng đang cầm nó trên tay. Thư viện siêu nhẹ khuyên dùng: Vanilla-tilt.js.
