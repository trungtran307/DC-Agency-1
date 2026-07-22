---
name: Web Design - Morphing Animation Effects
description: Kỹ năng biến đổi mượt mà từ một hình khối/chữ này sang hình khối/chữ khác.
---

# Kỹ năng: Morphing Animation

## 1. Khái niệm & Ứng dụng
Chuyển đổi hình dạng (Morph) từ vật thể A sang vật thể B một cách liền mạch, gây bất ngờ cho thị giác.
- **Ứng dụng:** Nút bấm Play biến thành nút Pause, Logo tối giản biến thành hình dạng phức tạp hơn.

## 2. Tiêu chuẩn Kỹ thuật
- **Điều kiện Morph:** Số lượng điểm (nodes/anchor points) của đường dẫn SVG ban đầu và lúc sau nên gần bằng nhau để morphing không bị lỗi "xoắn" hình.
- **Thư viện đề xuất:** GSAP MorphSVGPlugin là vô địch trong mảng này vì nó tự động nội suy và thêm điểm nếu 2 hình dạng khác số lượng điểm. Nếu dùng Open-source, dùng **Flubber.js**.
- **Performance:** Morphing khá tốn CPU nếu hình khối quá phức tạp. Chỉ nên morph các hình dạng đơn giản, icon hoặc blob.
