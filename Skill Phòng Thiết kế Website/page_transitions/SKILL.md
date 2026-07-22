---
name: Web Design - Page Transition Effects
description: Kỹ năng xử lý chuyển cảnh mượt mà giữa các trang web thay vì giật chớp màn hình trắng.
---

# Kỹ năng: Page Transition Effects

## 1. Khái niệm & Ứng dụng
Khi người dùng bấm vào một link sang trang mới, thay vì trình duyệt chớp trắng tải lại toàn bộ, trang web cũ sẽ mờ đi hoặc cuộn mất, và trang mới trượt ra mượt mà như dùng App điện thoại (SPA - Single Page Application).
- **Ứng dụng:** Trải nghiệm web cao cấp, Awwwards winning websites, ứng dụng Webapp.

## 2. Tiêu chuẩn Kỹ thuật
- **View Transitions API:** Công nghệ gốc của trình duyệt mới (CSS thuần). Cực kỳ mạnh mẽ. Chỉ cần gọi `document.startViewTransition(() => updateDOM())`, trình duyệt sẽ tự động chụp màn hình trạng thái cũ và mới rồi cross-fade chúng cực nhẹ.
- **Thư viện Router:** Nếu dùng Vanilla JS nhiều trang, có thể dùng **Barba.js** để tải ngầm nội dung trang tiếp theo bằng Fetch API, sau đó thay thế ruột DOM kết hợp chạy animation GSAP.
- **Che màn hình (Curtain effect):** Thiết kế một mảng màu kéo từ dưới lên che kín màn hình -> đổi nội dung trang đằng sau -> mảng màu tuột xuống thả trang mới ra. Đây là cách transition phổ biến và giấu thời gian load rất tốt.
