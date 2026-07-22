---
name: Web Design - Liquid Motion Effects
description: Kỹ năng tạo hiệu ứng chất lỏng (Liquid/Gooey) mượt mà.
---

# Kỹ năng: Liquid Motion Effects

## 1. Khái niệm & Ứng dụng
Hiệu ứng làm các đối tượng dính vào nhau và kéo giãn ra như giọt nước, chất lỏng hoặc kẹo dẻo khi chúng di chuyển gần nhau.
- **Ứng dụng:** Menu bung ra dạng chất lỏng, Loader hạt sủi bọt, Nút bấm nhão (Gooey button).

## 2. Tiêu chuẩn Kỹ thuật
- **Bí mật của hiệu ứng Gooey:** Hiệu ứng này được tạo ra hoàn toàn bằng **SVG Filters**, không cần đến WebGL. 
- **Công thức vàng:** 
  1. Áp dụng Blur cho các phần tử (`<feGaussianBlur stdDeviation="10">`).
  2. Kéo ngược độ tương phản ranh giới bằng Color Matrix (`<feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7">`). Sự kết hợp giữa nhòe và sắc nét màu alpha tạo ra ảo giác hai vật thể chất lỏng dính vào nhau.
- **Tối ưu:** Tránh áp dụng filter SVG này lên các khung bao chứa text vì nó làm chữ bị nhòe và không thể đọc được. Chỉ áp dụng lên các khối hình học nền (Background shapes).
