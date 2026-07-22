---
name: Web Design - Self-Drawing Animation Effects
description: Kỹ năng tạo hiệu ứng tự vẽ hình hoặc viết chữ tay chân thực trên website.
---

# Kỹ năng: Self-Drawing Animation

## 1. Khái niệm & Ứng dụng
Hiệu ứng như thể có một bàn tay vô hình đang viết chữ hoặc vẽ ra các chi tiết thiết kế ngay trước mắt người xem.
- **Ứng dụng:** Trữ tình, cổ điển, trang web nghệ thuật, chữ ký điện tử của CEO ở cuối thư ngỏ.

## 2. Công nghệ cốt lõi
- **SVG Paths:** Yêu cầu các nét vẽ vector dạng stroke (không phải fill).
- **CSS Animation:** `stroke-dasharray` và `stroke-dashoffset`.
- **Lottie / Bodymovin:** Export trực tiếp hoạt ảnh tự vẽ từ After Effects sang dạng JSON siêu nhẹ.

## 3. Tiêu chuẩn Kỹ thuật
- **Đồng bộ nhịp điệu:** Tốc độ vẽ phải giống hệt tốc độ người thật vẽ. Chữ cái ngắn vẽ nhanh, nét dài vẽ chậm. Có thể dùng thuộc tính `animation-timing-function: cubic-bezier(...)` để tạo cảm giác thực tế.
- **Che lấp (Masking Reveal):** Đối với các font chữ phức tạp (brush strokes, thư pháp) không thể dùng stroke SVG, hãy dùng kỹ thuật SVG Clipping Mask kết hợp một đường Path chạy bên dưới để "lộ" dần nét chữ ra.
