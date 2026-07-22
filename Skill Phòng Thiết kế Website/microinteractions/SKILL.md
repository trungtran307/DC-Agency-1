---
name: Web Design - Microinteractions & UI Animation
description: Kỹ năng tạo phản hồi thị giác siêu nhỏ (Micro-interactions) cho các thao tác UI.
---

# Kỹ năng: Microinteractions & UI Animation

## 1. Khái niệm & Ứng dụng
Những cử động rất nhỏ nhắm báo hiệu cho người dùng biết một thao tác đã thành công hoặc thất bại. Sự tinh tế làm nên độ "Premium" của sản phẩm.
- **Ứng dụng:** Nút Submit rung lắc đỏ khi báo lỗi form, Nút Tải xuống hiện thanh progress bar tích hợp ngay trong thân nút, skeleton loading mượt mà.

## 2. Tiêu chuẩn Kỹ thuật
- **Feedback tức thì:** Animation phải xảy ra ngay lập tức khi tương tác (<100ms delay).
- **Easing:** Bắt buộc sử dụng các hàm easing tự nhiên. Thay vì `ease-in-out` cổ điển, hãy dùng `cubic-bezier` để tạo cảm giác độ nảy (Bouncy/Spring) giống vật lý đời thực (như iOS).
- **Không lạm dụng:** Mỗi tương tác nhỏ nên có mục đích rõ ràng (ví dụ: xác nhận trạng thái, thu hút sự chú ý vào lỗi). Đừng làm mọi thứ nảy lên chỉ vì thấy vui.
