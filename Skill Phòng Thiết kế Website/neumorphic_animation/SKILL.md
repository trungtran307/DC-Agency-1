---
name: Web Design - Neumorphic Animation Effect
description: Kỹ năng thiết kế UI nhựa dẻo nổi khối (Neumorphism) và hiệu ứng chuyển động khi tương tác.
---

# Kỹ năng: Neumorphic Animation

## 1. Khái niệm & Ứng dụng
Phong cách thiết kế giả lập vật thể nhựa dẻo chìm/nổi lên cùng một mặt phẳng màu với Background, không có viền sắc nét, chỉ dùng bóng đổ (Shadows) cực kỳ tinh tế.
- **Ứng dụng:** Giao diện điều khiển nhà thông minh (Smart Home Dashboards), Ứng dụng âm nhạc (nút Play giả lập phím cơ).

## 2. Tiêu chuẩn Kỹ thuật
- **Bí kíp CSS Shadow:** Để có hình dáng Neumorphism nổi lên, thẻ `div` và nền `body` phải có cùng MỘT mã màu nền xác định. Sau đó áp dụng 2 bóng đổ cho thẻ `div`: 1 bóng tối (màu tối hơn nền) đổ xuống góc dưới phải, 1 bóng sáng (màu trắng hoặc sáng hơn nền) đổ lên góc trên trái.
- **Animation Nhấn phím:** Khi người dùng click (trạng thái `:active`), đảo ngược bóng đổ thành chìm vào trong bằng cách thêm từ khóa `inset` vào thuộc tính `box-shadow`.
- Ví dụ:
  `box-shadow: 5px 5px 10px #babecc, -5px -5px 10px #ffffff;` (Bình thường - Nổi)
  `box-shadow: inset 5px 5px 10px #babecc, inset -5px -5px 10px #ffffff;` (Khi bấm - Chìm).
