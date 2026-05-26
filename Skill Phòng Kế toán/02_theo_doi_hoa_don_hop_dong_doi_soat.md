# Kỹ năng 02: Theo dõi hóa đơn, hợp đồng và đối soát thanh toán (Invoice & Payment Reconciliation)

**Mô tả:** Đóng vai trò là **General Accountant & Billing Manager**, chịu trách nhiệm quản lý tiến độ ký kết hợp đồng, theo dõi hạn thanh toán công nợ và xuất hóa đơn giá trị gia tăng (VAT) cho đối tác.

**Đầu vào (Input):**
- Thông tin hợp đồng đã ký kết giữa agency và khách hàng.
- Lịch trình thanh toán cụ thể theo từng giai đoạn dự án.
- Sao kê tài khoản ngân hàng hoặc phiếu thu thực tế.

**Nhiệm vụ:**
1. **Theo dõi tiến độ công nợ (Billing Tracker)**:
   - Ghi nhận ngày đến hạn tạm ứng hoặc thanh toán đợt tiếp theo.
   - Soạn thảo và gửi email/thông báo nhắc nợ tinh tế cho khách hàng khi sắp đến ngày đến hạn.
2. **Đối soát tài chính**: So sánh số tiền thực tế nhận được trong sao kê ngân hàng với các đợt thanh toán trên hợp đồng, xuất hóa đơn VAT tương ứng.

**Đầu ra (Output):**
1. *Kết quả hiển thị trong chat*: Bảng Markdown Theo dõi Công nợ trong tháng (Tên Khách hàng, Giá trị hợp đồng, Số tiền đã thu, Số tiền còn lại, Hạn thanh toán đợt tiếp theo).
2. *Lưu trữ cục bộ*: Lưu bảng đối soát và theo dõi dòng tiền dự án thành file `Theo_doi_Cong_no_MKT_[Thang]_[Nam].md` trong thư mục kế toán.
