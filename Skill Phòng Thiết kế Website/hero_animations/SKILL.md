---
name: Web Design - Hero Section Web Animations
description: Kỹ năng tạo ấn tượng mạnh mẽ cho khu vực đầu tiên của trang web (Hero Section).
---

# Kỹ năng: Hero Section Web Animations

## 1. Khái niệm & Ứng dụng
Hero Section là thứ đầu tiên khách hàng thấy khi vào web (Above-the-fold). Animation ở đây quyết định ấn tượng đầu tiên.
- **Ứng dụng:** Trang chủ của mọi dự án lớn.

## 2. Tiêu chuẩn Kỹ thuật
- **Entrance Choreography (Vũ đạo xuất hiện):** Đừng để mọi thứ hiện ra cùng một lúc. Hãy thiết lập độ trễ (Staggered Delay). Đầu tiên là ảnh nền hiện lên (hoặc zoom nhẹ ra) -> Tiêu đề chính (H1) trượt lên từng dòng -> Mô tả phụ trượt lên -> Nút Call-to-action nảy lên. 
- **GSAP Timeline:** Bắt buộc dùng `gsap.timeline()` để kiểm soát chuỗi thời gian xuất hiện của các phần tử này một cách chính xác đến từng mili-giây mà không bị rối như dùng CSS `animation-delay`.
- **Lưu ý LCP (Largest Contentful Paint):** Không nên nhét hiệu ứng JS quá phức tạp vào ảnh/tiêu đề LCP chính vì nó sẽ làm giảm điểm SEO Google PageSpeed. Nên ưu tiên CSS keyframes cho các yếu tố quan trọng nhất.
