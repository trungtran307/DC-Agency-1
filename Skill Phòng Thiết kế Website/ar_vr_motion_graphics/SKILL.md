---
name: Web Design - AR/VR Motion Graphics
description: Kỹ năng thiết kế đồ họa chuyển động thực tế ảo (VR) và thực tế tăng cường (AR) trên nền web.
---

# Kỹ năng: AR/VR Motion Graphics trên Web

## 1. Khái niệm & Ứng dụng
Tích hợp trải nghiệm AR/VR trực tiếp trên trình duyệt mà không cần cài đặt app.
- **Ứng dụng:** Thử quần áo/kính mắt ảo (AR), tham quan bất động sản 360 độ (VR), triển lãm nghệ thuật ảo.

## 2. Công nghệ cốt lõi
- **WebXR Device API:** Tiêu chuẩn web mới để truy cập các thiết bị VR/AR.
- **A-Frame hoặc Three.js:** Thư viện giúp dựng môi trường 3D dễ dàng hơn bằng thẻ HTML (A-Frame) hoặc JS (Three.js).
- **8th Wall / MindAR:** Thư viện hỗ trợ WebAR (nhận diện khuôn mặt, tracking mặt phẳng) chạy tốt trên trình duyệt di động.

## 3. Tiêu chuẩn Kỹ thuật
- **Frame Rate (FPS):** Tuyệt đối phải duy trì ở mức 90fps đối với VR để tránh gây chóng mặt (Motion sickness) cho người dùng.
- **Tối ưu Model:** Sử dụng định dạng `.glb` hoặc `.gltf` đã được nén (Draco compression). Hạn chế Poly count tối đa ở mức vài chục ngàn.
- **UI/UX trong VR:** Không gắn UI dính chết vào màn hình (Screen-space), phải đặt UI vào trong không gian 3D (World-space) để người dùng có thể nhìn quanh.
