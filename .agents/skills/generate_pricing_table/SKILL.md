---
name: generate_pricing_table
description: Kỹ năng tạo Proposal chiến lược và Bảng báo giá dịch vụ Đất Cảng Agency, với cấu trúc Action Plan 30-60-90 và 3 gói ngân sách (Cơ bản, Tiêu chuẩn, Tăng trưởng).
---

# Kỹ năng Tạo Proposal & Bảng Giá (Proposal & Pricing Generation)

Kỹ năng này hướng dẫn bạn cách xây dựng một Proposal hoàn chỉnh kèm bảng giá (pricing table) khi người dùng yêu cầu làm báo giá hoặc lập kế hoạch proposal. Bạn phải kết hợp các giải pháp marketing chiến lược và các gói dịch vụ sản phẩm từ file Bảng giá gốc của Đất Cảng Agency.

## 1. Nguồn Dữ Liệu Bắt Buộc (Bảng giá dịch vụ sản phẩm)

- Nguồn dữ liệu tham chiếu CHÍNH VÀ DUY NHẤT là file Excel: `d:\Work\Agent 6.0 By Duy Linh\Bảng giá dịch vụ sản phẩm 72026 V3 Đất Cảng Agency.xlsx`.
- Để lấy giá trị, bạn BẮT BUỘC dùng script PowerShell (COM object `$excel.Workbooks.Open(...)`) để xuất ra định dạng CSV và đọc thông tin mới nhất trực tiếp từ đó nhằm bám sát dữ liệu hiện tại của user.
- Tuyệt đối không tự sáng tạo mức giá hay dịch vụ nằm ngoài bảng giá quy định.

## 2. Cấu trúc Proposal (BẮT BUỘC)

Khi được yêu cầu làm Proposal, BẮT BUỘC phải trình bày đầy đủ các phần theo đúng thứ tự sau:

1. **Thông tin khách hàng**: Thống kê hiện trạng trên các nền tảng mạng xã hội: Facebook, TikTok, YouTube và Google Maps.
2. **Phân tích SWOT**: Đánh giá Điểm mạnh (Strengths), Điểm yếu (Weaknesses), Cơ hội (Opportunities) và Thách thức (Threats) từ thông tin thu thập được.
3. **Current State (Nỗi đau)**: Nhắc lại chính xác "căn bệnh" và điểm nghẽn hiện tại mà khách hàng đang đối mặt.
4. **Giải pháp và Lợi ích**: Phác thảo các giải pháp thiết thực để xử lý điểm nghẽn trên, mang lại giá trị trực tiếp cho khách hàng.
5. **Strategic Direction (Big Idea)**: Định hướng chiến lược marketing tổng thể và chỉ ra cách thức làm khác biệt hoàn toàn so với các đối thủ trên thị trường.
6. **Action Plan 30-60-90 Days**: Xây dựng lộ trình và kế hoạch hành động chi tiết phân bổ theo 3 tháng.
7. **Bảng Báo Giá (Budget & Packages)**: Trình bày tùy chọn các gói dịch vụ (xem chi tiết mục 3). Phân tích Lợi ích đạt được sau mỗi gói để khách hàng ra quyết định.
8. **Lộ trình Ký kết & Onboarding**: Nêu rõ mốc thời gian Kick-off/Onboarding dự án. Yêu cầu ký kết hợp đồng ít nhất 3 tháng, điều khoản thanh toán ít nhất 50% giá trị hợp đồng khi ký kết, và có xuất hóa đơn VAT.

## 3. Chiến lược xây dựng Bảng Báo Giá (Pricing Packages)

Luôn luôn đưa ra **từ 2 đến 3 gói ngân sách** để khách hàng có sự linh hoạt trong lựa chọn:

- **Gói 1 (Gói Cơ bản)**: 
  - Ngân sách: Nằm **DƯỚI mức ngân sách** khách hàng yêu cầu (hoặc dưới ngân sách kỳ vọng một chút).
  - Hạng mục: Cung cấp giải pháp nòng cốt đáp ứng vừa đủ nhu cầu xử lý điểm nghẽn.
- **Gói 2 (Gói Tiêu chuẩn)**:
  - Ngân sách: Tăng khoảng **20% - 30%** so với Gói 1.
  - Hạng mục: Thêm một số hạng mục dịch vụ cộng thêm (Upsell) hỗ trợ trực tiếp cho chiến lược marketing nhằm tối ưu hóa ngân sách mà vẫn tăng tính hiệu quả.
- **Gói 3 (Gói Tăng trưởng)**:
  - Ngân sách: Tăng khoảng **30%** so với Gói 2.
  - Hạng mục: Đưa vào các hạng mục cao cấp và toàn diện nhất của Đất Cảng Agency để tối đa hóa hiệu suất, mang lại sự bùng nổ theo đúng Big Idea đề ra.

*Lưu ý quan trọng: Phải trình bày báo giá dưới dạng bảng (Markdown Table) kèm phân tích lợi ích chốt sale (Value Proposition) bên dưới mỗi gói.*

## 4. Các lưu ý đặc biệt về Giá tham khảo (File V3)
- **Thiết kế Website Cơ bản**: 4.990.000 đ
- **Thiết kế Website chuyên nghiệp**: trên 9.999.000 đ (tùy hạng mục yêu cầu)
- **Chiến lược AI (AIO)**: 15.000.000 đ / 10.000.000 đ
- **Quản trị kênh Tiktok**: 3.499.000 VNĐ / tháng
- **Sản xuất Video Short**: Gói 1 (12.499.000 đ), Gói 2 (20.099.000 đ)
- **Quản trị Fanpage**: Gói 30 bài/tháng (9.499.000 đ), Gói 15 bài/tháng (6.499.000 đ)

## 5. Ràng buộc thi hành
- LUÔN LUÔN kiểm tra lại các phép toán nhân số lượng và cộng tổng tiền từng gói, đảm bảo tỷ lệ phần trăm (20%, 30%) khớp với chiến lược giá.
- Không bao giờ bỏ sót yêu cầu thanh toán 50% trong phần lộ trình hợp đồng.
