---
name: Web Design - Scrollytelling
description: Kỹ năng thiết kế Scrollytelling (kể chuyện qua thao tác cuộn), ghim phần tử (pinning) và đồng bộ hoạt ảnh theo thanh cuộn trang.
---

# Kỹ năng: Thiết kế Web với Scrollytelling

## 1. Khái niệm & Ứng dụng
**Scrollytelling** là sự kết hợp giữa "Scrolling" (Cuộn trang) và "Storytelling" (Kể chuyện). Thay vì nội dung hiển thị tĩnh, các phần tử (chữ, hình ảnh, video) sẽ dần dần hiện ra, biến đổi hoặc di chuyển đồng bộ với tốc độ cuộn chuột của người dùng.
- **Ứng dụng:** Trang giới thiệu sản phẩm (như Apple thường làm), Báo cáo thường niên, Bài báo đa phương tiện (Long-form journalism), hoặc Hành trình thương hiệu.

## 2. Tiêu chuẩn Kỹ thuật (Best Practices)

### a. Kiến trúc Layout & Pinning (Ghim phần tử)
Kỹ thuật phổ biến nhất trong Scrollytelling là "Pinning" (Ghim).
- Khung nhìn (Viewport) sẽ bị "khóa" (Ghim) tại một vị trí, trong khi người dùng tiếp tục cuộn chuột thì các nội dung bên trong khung nhìn đó mới thay đổi.
- **Cách làm chuẩn:** Container bọc ngoài nên được set chiều cao lớn (ví dụ `height: 300vh` hoặc `400vh`), còn nội dung bên trong được set `position: sticky; top: 0; height: 100vh;`. Khi người dùng cuộn qua các `vh` này, ta tính toán % (Progress) để chạy animation.

### b. Tối ưu Hiệu năng (Performance) - BẮT BUỘC
Đồng bộ hoạt ảnh với thanh cuộn rất dễ gây giật lag (Scroll jank). Hãy tuân thủ:
- **Chỉ animate `transform` và `opacity`:** Tuyệt đối KHÔNG thay đổi `width`, `height`, `top`, `left`, `margin` khi cuộn trang để tránh trình duyệt phải tính toán lại Layout (Reflow/Layout thrashing).
- **Tránh tính toán DOM nặng trong sự kiện `scroll`:** Bắt buộc phải bọc logic tính toán cuộn vào trong `requestAnimationFrame()`.
- **Thư viện đề xuất:** Nên sử dụng **GSAP ScrollTrigger** – đây là tiêu chuẩn vàng của ngành cho Scrollytelling vì hiệu năng cực tốt và dễ kiểm soát. Nếu không dùng thư viện, hãy dùng `Intersection Observer` kết hợp bắt sự kiện cuộn.

### c. Xử lý trên Mobile (Thiết bị di động)
- Trên điện thoại, thanh địa chỉ (Address Bar) của trình duyệt web (Safari/Chrome) thường ẩn/hiện khi cuộn, làm thay đổi chiều cao màn hình liên tục gây giật lag.
- **Giải pháp:** Sử dụng đơn vị `dvh` (Dynamic Viewport Height) như `100dvh` thay vì `100vh` thông thường.
- Cân nhắc tắt bớt các hiệu ứng cuộn quá phức tạp trên mobile để ưu tiên trải nghiệm đọc mượt mà.

## 3. Trải nghiệm Người dùng (UX)
- **Nhịp độ (Pacing):** Khoảng cách cuộn phải đủ dài để người dùng kịp đọc nội dung. Đừng làm hiệu ứng bay qua quá nhanh.
- **Chỉ dẫn cuộn (Scroll Hints):** Ở màn hình đầu tiên, luôn có một icon chuột hoặc mũi tên chỉ xuống nhấp nháy để nhắc nhở người dùng "Hãy cuộn xuống để xem tiếp".
- **Khả năng tiếp cận (Accessibility):** Cho phép người dùng tắt hiệu ứng cuộn (tôn trọng cài đặt `prefers-reduced-motion: reduce` trong CSS) để tránh gây chóng mặt cho người nhạy cảm.
