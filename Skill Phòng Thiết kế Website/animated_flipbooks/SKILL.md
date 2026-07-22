---
name: Web Design - Animated Flipbooks
description: Kỹ năng kiểm soát khung hình video hoặc chuỗi ảnh (Image sequence) dựa trên cuộn chuột.
---

# Kỹ năng: Animated Flipbooks (Scroll Video Frame)

## 1. Khái niệm & Ứng dụng
Khi người dùng cuộn chuột, một đoạn video sẽ tua tiến/lùi hoặc một chuỗi ảnh (Image Sequence) sẽ lật từng khung hình đồng bộ tuyệt đối với vị trí cuộn. Cảm giác giống hệt lật một cuốn sổ tay Flipbook.
- **Ứng dụng:** Giới thiệu cấu tạo sản phẩm từ ngoài vào trong (vd: mở tung linh kiện AirPods của Apple), Lái xe dọc theo một con đường.

## 2. Tiêu chuẩn Kỹ thuật
- **Image Sequence vs Video:** 
  - Khuyên dùng Image Sequence (xuất video ra 100-200 bức ảnh `.webp` nén nhẹ). Dùng Canvas để vẽ (draw) từng bức ảnh ra màn hình dựa trên % thanh cuộn. Phương pháp này mượt hơn nhiều và có thể cuộn tiến cuộn lùi ngay lập tức (không có độ trễ do Keyframe video).
  - Nếu dùng thẻ `<video>`, phải bắt buộc mã hóa video cẩn thận (Keyframe distance = 1) để việc nhảy tới khung hình (currentTime) không bị khựng/lag.
- **Preloading:** BẮT BUỘC phải viết script preload tải trước toàn bộ chuỗi ảnh vào cache trình duyệt trước khi cho phép người dùng cuộn (có thể hiện thanh Loading 0-100%). Nếu không pre-load, khi cuộn sẽ bị nháy đen do ảnh chưa tải kịp.
