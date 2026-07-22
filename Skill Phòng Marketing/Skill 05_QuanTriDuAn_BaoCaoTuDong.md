# KỸ NĂNG 05: QUẢN TRỊ DỰ ÁN & BÁO CÁO TỰ ĐỘNG (PROJECT MANAGEMENT & REPORTING)
**Phòng ban:** Marketing
**Mức độ:** Nâng cao (Manager/Lead)

## 1. MỤC ĐÍCH KỸ NĂNG
Kỹ năng giúp điều phối nhịp nhàng công việc giữa các phòng (Content, Design, Sales) và thể hiện sự chuyên nghiệp của Agency khi làm việc với Client thông qua các hệ thống báo cáo (Dashboard) minh bạch, cập nhật theo thời gian thực (Real-time).

## 2. QUY TRÌNH THỰC THI (FRAMEWORK)

### Xây dựng Hệ thống Báo cáo Tự động (Automated Dashboard)
1. **Thiết lập Nguồn dữ liệu (Data Source):**
   - Dữ liệu chi phí (Ads spend) lấy từ Facebook/Google Ads.
   - Dữ liệu Leads thu được nhập vào Google Sheets chung.
   - Dữ liệu Doanh thu (Sales) cập nhật từ đội ngũ Sales.
2. **Cấu trúc Bảng KPI (The KPI Dashboard):**
   - Chỉ số đầu phễu (Top Funnel): Số người tiếp cận (Reach), Số lượt nhấp (Clicks).
   - Chỉ số giữa phễu (Middle Funnel): Số Leads mang về, Giá một Lead (CPL).
   - Chỉ số cuối phễu (Bottom Funnel): Số đơn chốt (Deals Closed), Tỷ lệ chốt (Conversion Rate), Tổng doanh thu, Tỷ suất lợi nhuận (ROI).
3. **Quy trình Báo cáo Khách hàng:**
   - **Daily (Hằng ngày):** Gửi số liệu Leads và chi phí nhanh qua nhóm Zalo.
   - **Weekly (Hằng tuần):** Phân tích hiệu quả các mẫu Ads, Content nào đang chạy tốt nhất, Content nào thất bại.
   - **Monthly (Hằng tháng):** Trình bày Báo cáo tổng thể (Presentation), đối chiếu với Mục tiêu kinh doanh ban đầu và đề xuất định hướng tháng tiếp theo.

## 3. CÂU LỆNH MẪU (PROMPT) DÀNH CHO AI / NHÂN SỰ
```text
Tôi đang cần thiết kế một Bảng Báo cáo KPI Marketing (Marketing KPI Dashboard) trên Google Sheets cho khách hàng trong lĩnh vực [VD: Dịch vụ Xây nhà trọn gói].

Yêu cầu:
1. Hãy liệt kê cho tôi chính xác các Cột (Columns) cần thiết phải có trong bảng Google Sheets này để đo lường đầy đủ từ: Ngân sách tiêu -> Số Lead -> Số Hợp đồng chốt -> Doanh thu mang về.
2. Viết công thức (Hàm Google Sheets) để tự động tính CPL (Chi phí/Lead), CR (Tỷ lệ chốt đơn) và ROI (Tỷ suất lợi nhuận).
3. Cung cấp một đoạn Script nhỏ (Google Apps Script) để cuối mỗi tuần tự động gửi email tổng hợp báo cáo này cho Giám đốc khách hàng.
```
