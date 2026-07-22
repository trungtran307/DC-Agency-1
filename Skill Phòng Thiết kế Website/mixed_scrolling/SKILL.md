---
name: Web Design - Vertical and Horizontal Scrolling
description: Kỹ năng kết hợp cuộn dọc và cuộn ngang liền mạch (Horizontal Scroll Section).
---

# Kỹ năng: Mixed Scrolling (Vertical & Horizontal)

## 1. Khái niệm & Ứng dụng
Khóa thanh cuộn dọc lại trong giây lát và chuyển thao tác cuộn chuột của người dùng thành cuộn ngang qua các slide/mục, sau đó mở khóa và cuộn dọc bình thường tiếp.
- **Ứng dụng:** Giới thiệu dòng sản phẩm, Timeline lịch sử công ty, Portfolio dự án.

## 2. Tiêu chuẩn Kỹ thuật
- **Cơ chế hoạt động:** Thay vì làm một thanh cuộn ngang rườm rà (overflow-x), ta thiết lập một container cao (bằng tổng chiều rộng các mục con). Khi cuộn dọc vào container này, ta *pin* (ghim) màn hình lại, và tịnh tiến nội dung theo trục X (`transform: translateX()`) tương ứng với khoảng cách cuộn dọc.
- **GSAP ScrollTrigger:** Đây là tác vụ hoàn hảo dành cho GSAP ScrollTrigger. Tuyệt đối không tự viết logic cuộn ngang này bằng vanilla JS trừ khi rất có kinh nghiệm vì việc xử lý ranh giới cuộn rất phức tạp trên mobile/touchpad.
