---
name: Web Design - Line Animation Examples
description: Kỹ năng tạo hiệu ứng đường nét chuyển động (Line Drawing, SVG Stroke Animation).
---

# Kỹ năng: Line Animation

## 1. Khái niệm & Ứng dụng
Hiệu ứng vẽ đường nét dần dần hiện ra tạo cảm giác lộ trình, bản đồ hoặc sự kết nối tinh tế.
- **Ứng dụng:** Trình bày quy trình (Step 1 -> Step 2), trang giới thiệu kiến trúc (vẽ bản vẽ CAD), đường dẫn mắt người xem theo nội dung khi cuộn.

## 2. Công nghệ cốt lõi
- **SVG (Scalable Vector Graphics):** Bắt buộc sử dụng SVG, cụ thể là các thẻ `<path>`, `<line>`.
- **CSS Stroke Properties:** Sử dụng `stroke-dasharray` và `stroke-dashoffset`.
- **GSAP DrawSVGPlugin:** Thư viện xịn nhất để xử lý vẽ đường nét đa trình duyệt.

## 3. Tiêu chuẩn Kỹ thuật
- **Cơ chế hoạt động:** 
  - Tính độ dài của đường nét: `let length = path.getTotalLength();`.
  - Thiết lập `stroke-dasharray: length` và `stroke-dashoffset: length` (đường nét sẽ bị ẩn đi).
  - Animate `stroke-dashoffset` về `0` (đường nét sẽ dần dần được "vẽ" ra).
- **Kết hợp cuộn trang:** Tuyệt vời nhất khi kết hợp Line Animation với thao tác cuộn. Khi người dùng cuộn xuống, đường thẳng sẽ chạy dọc theo nội dung để hướng dẫn ánh mắt (Guiding the eye).
- **Tối ưu:** Luôn đảm bảo SVG paths đã được tối ưu hóa (bớt điểm node) bằng các công cụ như SVGO trước khi đưa vào web để tránh file nặng.
