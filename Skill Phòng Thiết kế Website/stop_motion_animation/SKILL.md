---
name: Web Design - Stop-Motion Animation Effect
description: Kỹ năng tạo hiệu ứng giật khung hình (Stop-motion / Claymation style).
---

# Kỹ năng: Stop-Motion Animation

## 1. Khái niệm & Ứng dụng
Trái ngược với sự mượt mà 60fps, Stop-motion cố tình làm cho hoạt ảnh trông giật giật (khoảng 12fps) giống như phim hoạt hình đất sét thời xưa, mang lại cảm giác thủ công, thô ráp và cá tính cực kỳ độc đáo.
- **Ứng dụng:** Trang web thời trang Indie, Studio nghệ thuật, MV ca nhạc.

## 2. Tiêu chuẩn Kỹ thuật
- **Bí kíp CSS Steps:** Bí quyết để tạo ra sự "giật giật" trong CSS thuần là sử dụng hàm `animation-timing-function: steps()`. Thay vì `ease` hay `linear` làm mọi thứ mượt mà, `steps(5)` sẽ chia toàn bộ quãng đường di chuyển thành 5 bước nhảy cóc.
- **Kết hợp Spritesheet:** Đặt một dải ảnh chứa các tư thế di chuyển khác nhau làm `background-image`. Dùng CSS `steps(số lượng khung)` để nhảy nhanh qua các khung hình, tạo thành hiệu ứng nhân vật đang bước đi giật cục (Pixel art hoặc Retro style).
