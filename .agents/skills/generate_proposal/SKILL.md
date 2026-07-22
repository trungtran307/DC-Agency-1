---
name: generate_proposal
description: Kỹ năng tạo Proposal chiến lược tổng thể cho Đất Cảng Agency, bao gồm phân tích SWOT, định hướng chiến lược (Big Idea), Action Plan 30-60-90 ngày và bảng báo giá 3 tùy chọn ngân sách.
---

# Kỹ năng Tạo Proposal Chiến Lược (Proposal Generation)

Kỹ năng này được sử dụng khi người dùng yêu cầu "làm proposal", "lên proposal", hoặc "xây dựng kế hoạch tổng thể" cho một khách hàng.

## 1. Nguồn Dữ Liệu Bắt Buộc (Bảng giá dịch vụ sản phẩm)

- Nguồn dữ liệu tham chiếu CHÍNH VÀ DUY NHẤT để cấu trúc ngân sách là file Excel: `d:\Work\Agent 6.0 By Duy Linh\Bảng giá dịch vụ sản phẩm 72026 V3 Đất Cảng Agency.xlsx`.
- Bạn BẮT BUỘC dùng script PowerShell (COM object `$excel.Workbooks.Open(...)`) để xuất ra định dạng CSV và lấy mức giá, gói dịch vụ mới nhất từ đó nhằm bám sát dữ liệu thực tế.

## 2. Cấu trúc Proposal (BẮT BUỘC)

Khi được yêu cầu làm Proposal, bạn phải phân tích và trình bày đầy đủ các phần theo đúng thứ tự sau:

1. **Thông tin & Insight Khách hàng**: Thống kê hiện trạng trên các nền tảng mạng xã hội (Facebook, TikTok, YouTube, Google Maps). BẮT BUỘC nghiên cứu và đưa ra **Insight khách hàng (Customer Insight)** đặc thù của ngành nghề đó (thói quen, hành vi, sở thích).
2. **Nghiên cứu Mùa vụ & SWOT**: BẮT BUỘC nghiên cứu thời điểm mùa vụ (seasonality) của ngành nghề/sản phẩm. Đối chiếu với **thời gian thực tế hiện tại** để đưa ra phân tích SWOT (Điểm mạnh, Điểm yếu, Cơ hội, Thách thức) sao cho bám sát bối cảnh thị trường ngay lúc làm proposal.
3. **Current State (Nỗi đau)**: Nhắc lại chính xác "căn bệnh" và điểm nghẽn hiện tại mà khách hàng đang đối mặt.
4. **Giải pháp và Lợi ích**: Phác thảo các giải pháp thiết thực từ Đất Cảng Agency để xử lý điểm nghẽn trên, mang lại giá trị trực tiếp cho khách hàng.
5. **Strategic Direction (Big Idea)**: Định hướng chiến lược marketing tổng thể và chỉ ra cách thức làm khác biệt hoàn toàn so với các đối thủ trên thị trường.
6. **Action Plan 30-60-90 Days**: Xây dựng lộ trình chi tiết 3 tháng đầu. Lộ trình này **PHẢI bám sát thời gian thực tế hiện tại và tính mùa vụ** đã nghiên cứu ở Bước 2 để thiết kế chiến dịch marketing phù hợp nhất.
7. **Bảng Báo Giá (Budget & Packages)**: Trình bày tùy chọn 3 gói dịch vụ theo chiến lược giá (xem chi tiết mục 3). Phân tích Lợi ích đạt được sau mỗi gói để khách hàng ra quyết định.
8. **Lộ trình Ký kết & Onboarding**: Nêu rõ mốc thời gian Kick-off/Onboarding dự án. Yêu cầu ký kết hợp đồng ít nhất 3 tháng, điều khoản thanh toán ít nhất 50% giá trị hợp đồng khi ký kết, và có xuất hóa đơn VAT.

## 3. Chiến lược xây dựng Bảng Báo Giá trong Proposal (Pricing Packages)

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

*Lưu ý quan trọng: 
- Khi làm BẤT KỲ hạng mục nào trong Proposal, đều phải ghi kèm **Lợi ích cho khách hàng** để họ thấy rõ giá trị.
- Phải trình bày báo giá dưới dạng bảng (Markdown Table) và BẮT BUỘC phân tích lợi ích chốt sale (Value Proposition) sắc bén ngay bên dưới mỗi gói (vd: Gói cơ bản tối ưu chi phí; Gói tiêu chuẩn tối ưu ROI; Gói tăng trưởng bùng nổ doanh số).*

## 4. Các lưu ý đặc biệt về Giá tham khảo (File V3)
- **Thiết kế Website Cơ bản**: 4.990.000 đ
- **Thiết kế Website chuyên nghiệp**: trên 9.999.000 đ (tùy hạng mục yêu cầu)
- **Chiến lược AI (AIO)**: 15.000.000 đ / 10.000.000 đ
- **Quản trị kênh Tiktok**: 3.499.000 VNĐ / tháng
- **Sản xuất Video Short**: Gói 1 (12.499.000 đ), Gói 2 (20.099.000 đ)
- **Quản trị Fanpage**: Gói 30 bài/tháng (9.499.000 đ), Gói 15 bài/tháng (6.499.000 đ)

## 5. Ràng buộc thi hành
- Phải đảm bảo chiến lược (Big Idea) có tính thuyết phục cao.
- Kiểm tra toán học thật kỹ tỷ lệ phần trăm (20%, 30%) khi xây dựng ngân sách.
- Không bỏ sót bất kỳ hạng mục nào từ 1 đến 8 khi xuất văn bản Proposal.
