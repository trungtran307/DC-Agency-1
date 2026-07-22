---
name: Web Design - Isometric Animation Effects
description: Kỹ năng tạo không gian giả 3D góc nghiêng đều (Isometric) bằng CSS hoặc SVG.
---

# Kỹ năng: Isometric Animation Effects

## 1. Khái niệm & Ứng dụng
Tạo ra một thành phố, một máy chủ lưu trữ (Server), hoặc sơ đồ hệ thống dưới góc nhìn Isometric (phối cảnh đồ họa nghiêng 30 độ) thường thấy trong game xây dựng.
- **Ứng dụng:** Trang web SaaS mô tả kiến trúc Cloud/Hệ thống, Giới thiệu sản phẩm công nghệ.

## 2. Tiêu chuẩn Kỹ thuật
- **Toán học Isometric:** Bất kỳ thẻ `<div>` phẳng nào cũng có thể biến thành Isometric Plane bằng công thức CSS Transform thần thánh: `transform: rotateX(60deg) rotateY(0deg) rotateZ(-45deg);`. 
- **Chuyển động tịnh tiến:** Cực kỳ phù hợp để diễn hoạt luồng dữ liệu (Data flow). Vẽ các hạt sáng nhỏ di chuyển theo các trục X và Y đã bị bóp méo Isometric để minh họa dữ liệu đang chạy giữa các máy chủ.
- **Stacking (Xếp chồng):** Khi người dùng hover chuột vào, các layer của một kiến trúc (ví dụ: Tầng Database -> Tầng API -> Tầng Frontend) sẽ tách ra và bay lên theo trục Z (sử dụng `translateZ`), trông vô cùng trực quan và hi-tech.
