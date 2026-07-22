---
name: Web Design - Real-Time Collaborative Animations
description: Kỹ năng thiết kế hiệu ứng hoạt hình tương tác theo thời gian thực nhiều người dùng (Multiplayer/Collaborative).
---

# Kỹ năng: Real-Time Collaborative Animations

## 1. Khái niệm & Ứng dụng
Mang trải nghiệm làm việc nhóm (như con trỏ chuột của nhiều người trên Figma) hoặc các trò chơi/tương tác tập thể lên web.
- **Ứng dụng:** Trưng bày trực tiếp sự tương tác của cộng đồng, hiệu ứng con trỏ chuột bay nhảy có gắn tên người dùng, vẽ chung.

## 2. Công nghệ cốt lõi
- **WebSockets / Socket.io / PartyKit:** Để truyền nhận dữ liệu thời gian thực độ trễ thấp (Low-latency).
- **Canvas / GSAP:** Để render và làm mượt chuyển động của nhiều đối tượng cùng lúc.

## 3. Tiêu chuẩn Kỹ thuật
- **Interpolation (Nội suy):** Dữ liệu truyền qua mạng luôn có độ trễ. KHÔNG được set cứng vị trí chuột ngay khi nhận data. Phải dùng hàm `lerp` (Linear Interpolation) để tạo chuyển động trượt mượt mà giữa vị trí cũ và vị trí mới.
- **Throttle / Debounce:** Không gửi tọa độ chuột lên server mỗi frame. Chỉ gửi khoảng 10-20 lần/giây (Throttle) để tránh làm sập máy chủ.
- **Giới hạn Render:** Nếu có hơn 100 người dùng cùng lúc, cần gom cụm (Clustering) hoặc chỉ render những người dùng đang ở gần viewport của client để không gây treo trình duyệt.
