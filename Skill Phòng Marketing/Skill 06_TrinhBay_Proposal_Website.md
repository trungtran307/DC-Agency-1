# SKILL 06: THIẾT KẾ WEBSITE PROPOSAL THUYẾT TRÌNH (PITCH DECK)

## 1. Mục tiêu (Objective)
Đóng gói toàn bộ chiến lược Marketing (từ nghiên cứu Insight, Đối thủ đến Đề xuất giải pháp và Ngân sách) thành một **Website Trình Bày (Single Page Application)** trực quan, sang trọng và mượt mà. 
Khắc phục nhược điểm của các file Word/Slide khô khan, nâng tầm chuyên nghiệp để Account/Sales mang đi "chốt deal" với tỷ lệ thành công cao nhất.

## 2. Đầu vào (Inputs)
Cần tổng hợp các dữ liệu thô trước khi xây dựng:
*   Bản Brief chuẩn hóa.
*   Báo cáo Insight (Nỗi đau & Kỳ vọng, Bản đồ thấu cảm).
*   Ma trận Đối thủ cạnh tranh & SWOT.
*   Định vị Tính cách thương hiệu (Tone of Voice, Visual).
*   Giải pháp đề xuất, Lộ trình triển khai & Dự trù ngân sách.
*   Bộ tài nguyên hình ảnh (Logo, ảnh sản phẩm/fanpage thật của khách hàng).

## 3. Quy trình thực thi (Process)

**Bước 1: Khởi tạo File HTML Độc lập**
*   Tạo file `Website_Thuyet_Trinh_[TênKháchHàng].html` chỉ sử dụng HTML, Vanilla CSS và Vanilla JS để khách hàng có thể mở offline/trực tiếp trên trình duyệt mà không cần cài đặt.

**Bước 2: Xây dựng Bộ nguyên tắc Giao diện (UI/UX Guidelines)**
*   **Layout:** Sử dụng cấu trúc cuộn dọc (Scrolling Sections) với thanh điều hướng (Sticky Navbar) gắn trên cùng để di chuyển nhanh.
*   **Màu sắc:** Phải tuân thủ tuyệt đối theo Brand Guideline của khách hàng (Set các biến CSS `:root` như Primary, Background, Text).
*   **Hiệu ứng (Animations):** 
    *   Các thẻ thông tin (Card) phải có hiệu ứng đổ bóng và trượt/nổi lên khi Hover.
    *   Bắt buộc dùng `IntersectionObserver` trong JS để tạo hiệu ứng `Fade-up Reveal` (các khối thông tin tự động trượt lên mượt mà khi người dùng cuộn chuột tới).
*   **Hình ảnh:** Sử dụng thẻ `<img>` ưu tiên sử dụng ảnh thật của khách hàng, bo góc tinh tế (`border-radius`), có hiệu ứng zoom nhẹ khi hover.

**Bước 3: Định hình Cấu trúc 5 Phân Đoạn Tiêu Chuẩn (5 Sections)**
1.  **Hero Section:** Tiêu đề lớn, Tên thương hiệu, Khẩu hiệu chiến lược.
2.  **Section 1 - Tổng quan & Insight:** Trình bày bối cảnh, các "Nỗi đau" (Pain points) và Bản đồ thấu cảm (Empathy Map).
3.  **Section 2 - Phân Tích Đối Thủ:** Lập bảng Ma trận đối thủ (kèm highlight cột của Khách hàng) và **Phân tích SWOT** chia rõ thành 4 thẻ màu riêng biệt (Xanh lá, Đỏ, Xanh dương, Cam).
4.  **Section 3 - Tính Cách Thương Hiệu:** Đưa ra hình mẫu (Archetype), Thông điệp (Key Message) và bộ màu nhận diện thị giác (có các khối vuông màu `<span style="background-color:...">` để khách hàng dễ hình dung).
5.  **Section 4 - Đề Xuất Chiến Lược:** Gói gọn 3-4 giải pháp Marketing (Video, Fanpage, Ads...) dưới dạng các Card trực quan.
6.  **Section 5 - Lộ Trình & Ngân Sách:** Tách làm 2 phần rõ rệt. Phần trên liệt kê Lộ trình 3-6 tháng, phần dưới kẻ Bảng dự toán ngân sách chi tiết.

**Bước 4: Kiểm tra & Bàn giao**
*   Chắc chắn Logo khách hàng được đặt ở Navbar.
*   Đảm bảo phần Footer ghi rõ bản quyền "© [Năm] Đất Cảng Agency".
*   Kiểm tra tính Responsive (hiển thị tốt trên Desktop và Mobile).

## 4. Đầu ra (Outputs)
*   File `Website_Thuyet_Trinh_[TênKháchHàng].html` mượt mà, đầy đủ thông tin, có thể chạy Offline.
