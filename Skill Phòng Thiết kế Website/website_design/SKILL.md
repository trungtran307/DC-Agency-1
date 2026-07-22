---
name: Thiết kế Website Thẩm Mỹ & Động (Professional Web Design)
description: Kỹ năng chuyên thiết kế website chất lượng cao, thẩm mỹ, tích hợp hiệu ứng chuyển cảnh (transitions) và hoạt cảnh (animations) chuyên nghiệp, tự động điều chỉnh style theo ngành nghề.
---

# Hướng dẫn thiết kế Website Thẩm Mỹ & Động

Khi được yêu cầu thiết kế website, bạn PHẢI tuân thủ các nguyên tắc sau để đảm bảo chất lượng thiết kế đạt mức chuyên nghiệp, thẩm mỹ và sống động:

## 1. Tự động phân tích và xác định ngôn ngữ thiết kế theo ngành nghề
- **Ngành Y tế / Trị liệu / Clinic:** Màu sắc sạch sẽ (trắng, xanh dương, xanh lá pastel), font chữ rõ ràng (Sans-serif), bố cục gọn gàng, tạo cảm giác an tâm, chuyên nghiệp. Không dùng hiệu ứng quá giật gân, thay vào đó là các hiệu ứng fade-in mượt mà.
- **Ngành Nội thất / Kiến trúc:** Tối giản (Minimalism), nhiều không gian trắng (Whitespace), hình ảnh full-width chất lượng cao. Các hiệu ứng cuộn (Parallax) và hover tinh tế.
- **Ngành Spa / Thẩm mỹ viện cao cấp:** Màu sắc sang trọng (Vàng đồng, Đen, Nâu đất, Hồng pastel), typography mềm mại (Serif kết hợp Sans-serif). Hiệu ứng mượt mà, bay bổng.
- **Ngành Công nghệ / SaaS:** Giao diện Dark mode hoặc màu sắc hiện đại (Xanh neon, Tím), bố cục lưới (Grid), hiệu ứng 3D, hoạt ảnh tương tác nhanh.

## 2. Tiêu chuẩn Thẩm mỹ (Aesthetics)
- **Màu sắc (Color Palette):** Tuyệt đối KHÔNG dùng các màu cơ bản (đỏ chóe, xanh dương gắt, xanh lá chói). Phải tạo ra bộ màu hài hòa (Primary, Secondary, Accent, Background) sử dụng HSL hoặc HEX được tuyển chọn. Cân nhắc luôn có chế độ Dark Mode nếu phù hợp.
- **Typography:** Không dùng font mặc định của trình duyệt. Luôn import các font hiện đại từ Google Fonts (như Inter, Roboto, Outfit, Playfair Display, Montserrat). Phân cấp rõ ràng giữa H1, H2, H3 và body text (kích thước, độ đậm, khoảng cách dòng).
- **Whitespace:** Sử dụng khoảng trắng hào phóng. Các phần tử không được dính chặt vào nhau. Padding và margin phải đồng nhất (ví dụ: dùng hệ thống spacing 8px, 16px, 24px, 32px...).

## 3. Hiệu ứng Hoạt cảnh & Chuyển cảnh (Animations & Transitions)
Website phải mang lại cảm giác sống động (Dynamic) và cao cấp (Premium).
- **Parallax Scrolling (Hiệu ứng cuộn chiều sâu):**
  - **Thẩm mỹ:** Áp dụng hiệu ứng Parallax cho ảnh nền (Background) ở khu vực Hero hoặc giữa các Section để tạo không gian 3D sang trọng (text trượt qua nhưng ảnh nền cuộn chậm hơn).
  - **Mượt mà & Nhẹ (60fps):** Tuyệt đối ưu tiên các kỹ thuật không gây giật lag. Đối với ảnh nền, dùng CSS thuần `background-attachment: fixed; background-size: cover;`. 
  - Nếu cần Parallax nâng cao (các phần tử/text di chuyển chênh lệch tốc độ), sử dụng Vanilla JavaScript kết hợp `requestAnimationFrame` và thuộc tính `transform: translate3d()` để kích hoạt tăng tốc phần cứng (Hardware Acceleration). KHÔNG can thiệp vào `top` hay `margin` để tránh lag layout.
- **Hover Effects:** Mọi nút bấm (Buttons), thẻ (Cards), và liên kết (Links) đều phải có hiệu ứng khi hover (thay đổi màu sắc, scale nhẹ, box shadow, translateY). Sử dụng `transition: all 0.3s ease-in-out;`.
- **Entrance Animations:** Các phần tử (text, hình ảnh) không nên hiện ra ngay lập tức mà nên mờ dần và trượt lên (`fade-in-up`) khi trang được tải hoặc khi cuộn tới (Scroll Reveal).
- **Micro-interactions:** Thêm các tương tác nhỏ khi người dùng click hoặc tương tác với form, button.
- **CSS Animations:** Tận dụng `@keyframes` để tạo các chuyển động nhịp nhàng (như pulse cho nút Call-to-action, floating effect cho hình ảnh minh họa).

## 4. Quy trình triển khai Code
- Tích hợp **HTML5** có ngữ nghĩa (Semantic HTML) và tạo bố cục khoa học.
- Sử dụng **Vanilla CSS** hoặc **Tailwind CSS** (tùy yêu cầu) để xử lý giao diện cực kỳ mượt mà.
- Sử dụng **JavaScript** để xử lý các hiệu ứng phức tạp (Intersection Observer để bắt sự kiện cuộn trang làm mượt hoạt cảnh, Sticky Header, v.v.).
- Code phải gọn gàng, chia section rõ ràng (Hero, About, Services, Pricing, Testimonials, Footer).

## 5. Tránh các lỗi thiết kế "Rẻ tiền"
- KHÔNG để text dính sát lề màn hình (phải có container giới hạn chiều rộng và padding).
- KHÔNG dùng màu sắc tương phản kém (ví dụ chữ xám trên nền xám nhạt).
- KHÔNG dùng giao diện tĩnh hoàn toàn. (Một trang web đẹp là trang web có tương tác).

> **LỜI NHẮC CỐT LÕI:** Hãy luôn tự đặt câu hỏi: "Thiết kế này đã đủ khiến khách hàng 'WOW' ngay từ cái nhìn đầu tiên chưa? Các chuyển động đã đủ mượt mà và sang trọng chưa?" trước khi báo cáo hoàn thành.
