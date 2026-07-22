---
name: Web Design - Animation Strategy & Orchestrator
description: Kỹ năng chiến lược tổng hợp, giúp tự động lựa chọn, phối hợp linh hoạt 31 kỹ năng animation để tạo ra website thẩm mỹ, chuyên nghiệp, không bị lạm dụng hiệu ứng gây rối mắt.
---

# Kỹ năng: Chiến lược Phối hợp Animation (Animation Orchestrator)

## 1. Mục đích của Kỹ năng này
Khi bạn nắm giữ 31 kỹ năng hoạt cảnh, sai lầm lớn nhất là nhồi nhét tất cả chúng vào cùng một trang web. Kỹ năng này đóng vai trò là "Nhạc trưởng" (Orchestrator), giúp bạn tư duy, chắt lọc và tự động mix-match các hiệu ứng sao cho tạo ra một website có tính thẩm mỹ cao (Premium), mượt mà và phục vụ đúng đối tượng.

## 2. Nguyên tắc Tối thượng: "Less is More" (Ít là nhiều)
- Sự chuyên nghiệp nằm ở sự **Kìm nén**. Một trang web đẳng cấp chỉ nên có 1 điểm nhấn chính (Hero effect) và các hiệu ứng phụ trợ.
- Tuyệt đối **KHÔNG BAO GIỜ** mix quá 3 hiệu ứng phức tạp (ví dụ: vừa có WebGL Real-time, vừa có Liquid Motion, lại thêm Scrollytelling phức tạp) vào cùng 1 Section. Nó sẽ làm vỡ Layout, sụt giảm FPS và khiến người dùng đau đầu.

## 3. Chiến lược "Mix-Match" theo Ngành nghề (Industry Vibe)
Hãy tự động đọc hiểu yêu cầu của người dùng để chọn Combo Animation phù hợp nhất:

### A. Ngành Corporate, SaaS, Tài chính (Đề cao sự tin cậy, tốc độ)
- **Primary Effect:** Hero Section Animations (hiển thị tiêu đề gãy gọn).
- **Secondary Effect:** Neumorphism / Glassmorphism (làm UI Dashboard), Entrance Animations (Trượt lên tinh tế khi cuộn).
- **Tertiary Effect:** Hover Web Animation Effects, Microinteractions (nút bấm phản hồi siêu nhanh), Loading Skeleton Screens (chống giật layout).
- **Nghiêm cấm:** Tránh xa các hiệu ứng Doodles, Stop-motion hay Liquid nhão nhoét.

### B. Nghệ thuật, Portfolio, Fashion Agency (Đề cao tính sáng tạo, phá cách)
- **Primary Effect:** Expressive Typography Animations (Chữ biến đổi), Mixed Media Animation (Cắt dán ảnh & nét vẽ), Real-Time Rendering.
- **Secondary Effect:** Scrollytelling (Kể chuyện khi cuộn), Background Website Animations.
- **Tertiary Effect:** Page Transition Effects (Chuyển trang mượt không chớp màn hình), Hover Image Reveal.
- **Vibe:** Có thể mix thêm Stop-Motion hoặc Ambient Background để làm trang web trông "Nghệ" hơn.

### C. Sản phẩm công nghệ phần cứng, Ô tô (Đề cao tính kỹ thuật, chi tiết)
- **Primary Effect:** Animated Flipbooks (Cuộn chuột lật từng khung hình cắt lớp sản phẩm như Apple).
- **Secondary Effect:** Faux 3D Animation, Isometric Animation Effects (Bổ xẻ hệ thống bên trong).
- **Tertiary Effect:** Line Animation Examples (Vẽ đường thẳng chỉ vào các linh kiện).

### D. Web3, Crypto, AI, Gaming (Đề cao tính tương lai, Sci-Fi)
- **Primary Effect:** Real-Time Rendering (Hạt 3D Particles), Animated Gradient Effects (Nền loang lấp lánh).
- **Secondary Effect:** Claymorphic Animation (Nếu là game Web3 đáng yêu), Dark mode với Glowing effects.

## 4. Hệ thống Phân cấp Hoạt cảnh (Animation Hierarchy)
Để thiết kế không bị rối, hãy phân bổ theo vòng đời truy cập của người dùng:
1. **Lúc vừa vào web (On Load):** Dùng *Loading Animations* -> Xong thì mở ra *Hero Section Web Animations* hoặc *Animated Logos*.
2. **Lúc đang đọc (On Scroll):** Dùng *Entrance Animations* để nội dung hiện ra, dùng *Parallax / Scrollytelling* làm mượt mắt. Dùng *Ambient Background* ở đằng sau tĩnh lặng.
3. **Lúc thao tác (On Interact):** Dùng *Microinteractions*, *Hover Effects* để thưởng cho hành động của người dùng (Nút bấm nảy lên, viền sáng lên).

## 5. Quy tắc Ranh giới Đỏ (Red Flags)
- Nếu dùng hiệu ứng cuộn, **BẮT BUỘC** phải xử lý mượt bằng GSAP hoặc `requestAnimationFrame`.
- Lighthouse score luôn phải > 90. Nếu hiệu ứng làm chậm trang, hãy dũng cảm xóa nó đi.
- **Tôn trọng người dùng:** Luôn check `@media (prefers-reduced-motion: reduce)` bằng CSS để tắt sạch các hiệu ứng xoay lật mạnh nếu người dùng bị nhạy cảm tiền đình.
