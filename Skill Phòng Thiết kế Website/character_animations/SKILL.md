---
name: Web Design - Character Website Animations
description: Kỹ năng tạo nhân vật hoạt hình (Mascot) tương tác trên web.
---

# Kỹ năng: Character Website Animations

## 1. Khái niệm & Ứng dụng
Tạo ra một nhân vật đại diện (Mascot) có khả năng theo dõi ánh mắt theo con trỏ chuột, nhảy múa khi cuộn hoặc vẫy tay chào.
- **Ứng dụng:** Trang báo lỗi 404 sinh động, Trợ lý ảo (Chatbot avatar), Header dành cho web thân thiện/vui nhộn.

## 2. Tiêu chuẩn Kỹ thuật
- **Tracking chuột:** Bắt sự kiện `mousemove`, tính toán góc và khoảng cách từ con chuột đến tâm đôi mắt của nhân vật, sau đó dịch chuyển tròng mắt (SVG/DOM element) theo giới hạn bán kính để tạo cảm giác nhân vật đang "nhìn" theo chuột.
- **Rive / Spline / Spine:** Khuyến khích sử dụng Rive.app hoặc Spline3D. Rive cực kỳ xuất sắc trong việc xuất các nhân vật 2D tương tác trực tiếp lên web với dung lượng siêu nhẹ và hỗ trợ sẵn State Machine (chuyển đổi trạng thái vui, buồn, ngủ).
