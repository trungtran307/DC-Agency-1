---
name: Web Design - Hover Web Animation Effects
description: Kỹ năng xử lý chi tiết các trạng thái di chuột (Hover states) để tăng tính tương tác.
---

# Kỹ năng: Hover Effects

## 1. Khái niệm & Ứng dụng
Tạo ra sự biến đổi rõ rệt khi con trỏ chuột chạm vào một phần tử.
- **Ứng dụng:** Nút bấm (Magnetic buttons), Thẻ Card sản phẩm hiển thị thêm thông tin ẩn, Menu điều hướng.

## 2. Tiêu chuẩn Kỹ thuật
- **Magnetic Buttons (Nút bấm từ tính):** Một trong những hiệu ứng Hover thịnh hành nhất. Khi chuột lại gần nút bấm, nút bấm sẽ bị hút về phía chuột một khoảng nhỏ. Cần dùng JS để tính toán tọa độ chuột nội bộ bên trong thẻ `div` nút bấm, rồi áp dụng `transform: translate(x, y)`.
- **Image Reveal trên Card:** Khi hover vào ảnh thumbnail của bài viết, ảnh phóng to nhẹ (`transform: scale(1.05)` trong container có `overflow: hidden`), đồng thời lớp màng đen (Overlay) mờ đi để chữ hiện lên rõ hơn.
- **Custom Cursor Morph:** Con trỏ chuột của máy tính được ẩn đi (`cursor: none`), thay bằng một chấm tròn thiết kế riêng. Khi chấm tròn này hover lên nút bấm, nó phóng to ra bao phủ nút bấm bằng thuộc tính `mix-blend-mode: difference`.
