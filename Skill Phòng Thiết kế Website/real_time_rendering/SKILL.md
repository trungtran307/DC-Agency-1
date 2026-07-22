---
name: Web Design - Real-Time Rendering
description: Kỹ năng triển khai các hiệu ứng Real-Time Rendering (Dựng hình thời gian thực 2D/3D) trên website sử dụng WebGL, Three.js và Shaders.
---

# Kỹ năng: Thiết kế Web với Real-Time Rendering

## 1. Khái niệm & Ứng dụng
Real-Time Rendering trên web là việc sử dụng sức mạnh của Card đồ họa (GPU) để dựng và cập nhật hình ảnh (đặc biệt là 3D hoặc Particle Systems) ngay lập tức theo tương tác của người dùng.
- **Ứng dụng:** Trưng bày sản phẩm 3D 360 độ, không gian thực tế ảo thu nhỏ trên web, hiệu ứng nước/sóng biển (Fluid Simulation), hạt lơ lửng tương tác theo chuột (Particles).

## 2. Công nghệ Cốt lõi
- **HTML5 Canvas & WebGL:** Nền tảng gốc để render đồ họa cấp thấp.
- **Three.js (hoặc React Three Fiber):** Thư viện tiêu chuẩn và mạnh mẽ nhất để làm việc với 3D trên trình duyệt mà không cần viết WebGL thuần quá phức tạp.
- **GLSL Shaders:** Viết mã shader (Vertex & Fragment) để tạo các hiệu ứng biến dạng hình học, ánh sáng động, nhiễu (noise) xịn xò.

## 3. Tiêu chuẩn Kỹ thuật & Tối ưu Hiệu năng (Performance)
Real-time rendering cực kỳ ngốn tài nguyên. Nếu code không khéo sẽ làm cháy máy/nóng điện thoại của người dùng. Bắt buộc tuân thủ:
1. **Giữ vững 60 FPS:** 
   - Hạn chế tối đa số lượng đa giác (vertices/faces). Dùng mô hình Low-poly hoặc baking texture thay vì dùng model High-poly phức tạp.
   - Khởi tạo hình học (Geometry) và vật liệu (Material) **MỘT LẦN** duy nhất ngoài vòng lặp render. TUYỆT ĐỐI không dùng `new THREE.xxx` bên trong hàm `animate()`.
2. **Quản lý Vòng lặp Render:**
   - Luôn sử dụng `requestAnimationFrame()`.
   - **Tối ưu siêu cấp:** Sử dụng `Intersection Observer` để theo dõi thẻ Canvas. Nếu Canvas bị cuộn khuất khỏi màn hình, PHẢI TẠM DỪNG (pause) vòng lặp render lại để tiết kiệm pin và CPU.
3. **Fallback (Phương án dự phòng):** 
   - Luôn check thiết bị có hỗ trợ WebGL hay không.
   - Trên điện thoại đời cũ/yếu, nên có phương án thay thế WebGL bằng một Video dạng loop hoặc ảnh tĩnh chất lượng cao.

## 4. Trải nghiệm Người dùng (UX) & Thẩm mỹ
- **Ánh sáng (Lighting):** Thay vì dùng quá nhiều đèn chiếu sáng (tốn tài nguyên), hãy dùng Environment Map (HDRI) kết hợp vật liệu PBR để bề mặt vật thể (kim loại, kính) phản xạ ánh sáng chân thực nhất.
- **Tương tác mượt mà:** Khéo léo kết hợp tọa độ chuột (`clientX/Y`) để object xoay hoặc di chuyển nhẹ theo hướng nhìn của người dùng, dùng hàm `lerp` (Linear Interpolation) để làm mềm chuyển động, tránh việc bị giật cục.
- **Resize:** Khi người dùng thay đổi kích thước cửa sổ, phải cập nhật lại `camera.aspect` và `renderer.setSize` để hình ảnh không bị méo.
