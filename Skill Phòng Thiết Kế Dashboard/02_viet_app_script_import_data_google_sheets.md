# Kỹ năng 02: Viết Google Apps Script xuất bản dữ liệu lên Google Sheets (Apps Script Generator & Sheets Stylist)

**Mô tả:** Chuyên viên kỹ thuật chịu trách nhiệm thiết kế, lập trình và đóng gói các đoạn mã Google Apps Script để tự động hóa việc đẩy các loại nội dung (báo cáo, bài viết, dữ liệu JSON, CSV...) lên Google Trang tính. Tiêu chuẩn bắt buộc là mã sinh ra phải tự động khởi tạo trang tính (Sheet) mới để lưu vết, thiết kế bố cục chuyên nghiệp, phối màu đồng bộ và định dạng hiển thị trực quan đẹp mắt.

---

## 📥 Đầu vào (Input)
- Nội dung/Dữ liệu cần đưa lên trang tính (văn bản thô, mã markdown, danh sách đối tượng JSON, dữ liệu dạng bảng).
- Danh sách các cột thông tin mong muốn hiển thị.
- Định hướng phong cách giao diện (ví dụ: Nền tối Obsidian cho Marketing, Xanh lá Emerald cho Tài chính, Xanh dương Navy cho Hành chính...).

---

## 📋 Quy trình & Nhiệm vụ thực thi

### 1. Xây dựng logic tạo Sheet mới (Không ghi đè dữ liệu)
Mã script được tạo ra phải luôn tạo một Sheet mới thay vì ghi đè lên trang tính cũ.
- Thực hiện kiểm tra tên Sheet định tạo (ví dụ: `BÁO CÁO MKT`).
- Nếu tên Sheet đã tồn tại, tự động thêm hậu tố thời gian hoặc số thứ tự tăng dần (ví dụ: `BÁO CÁO MKT (1)` hoặc `BÁO CÁO MKT_260526_1648`) để đảm bảo luôn tạo mới thành công.
- Sử dụng hàm chuẩn:
  ```javascript
  var baseName = "Báo Cáo MKT";
  var sheetName = baseName;
  var counter = 1;
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  ```

### 2. Thiết lập hệ thống thiết kế giao diện (Spreadsheet Design System)
Trang tính tạo ra phải tuân thủ các quy tắc thiết kế thẩm mỹ cao:
- **Bật đường lưới mặc định:** Luôn gọi lệnh `sheet.setGridlines(true)` để giữ giao diện bảng rõ ràng.
- **Phông chữ đồng bộ:** Áp dụng một phông chữ hiện đại duy nhất cho toàn bộ bảng tính (khuyên dùng `Arial` hoặc `Roboto`).
- **Banner Tiêu đề chính (Dòng 1):** 
  - Gộp các ô tương ứng với chiều rộng bảng (ví dụ: `A1:F1`).
  - Chiều cao dòng: `45px - 55px`.
  - Cỡ chữ: `14px - 16px`, in đậm, viết hoa, căn giữa chiều dọc và chiều ngang.
- **Khoảng thở thị giác (Dòng 2):** Để trống dòng 2 với chiều cao nhỏ (`12px - 15px`) để tạo khoảng giãn cách tự nhiên.
- **Tiêu đề cột - Headers (Dòng 3):** 
  - Chiều cao dòng: `30px - 35px`.
  - Cỡ chữ: `10px - 11px`, in đậm, căn giữa, chữ màu trắng trên nền tối.
- **Bảng màu phối hợp (Color Palettes):**
  - **Obsidian Dark (Marketing/Sáng tạo):** Banner `#0f172a`, Header `#1e293b`, Dòng xen kẽ `#f8fafc`.
  - **Forest Emerald (Tài chính/Vận hành):** Banner `#064e3b`, Header `#0f766e`, Dòng xen kẽ `#f0fdf4`.
  - **Royal Navy (Hành chính/Báo cáo tổng):** Banner `#1e3a8a`, Header `#1d4ed8`, Dòng xen kẽ `#eff6ff`.
- **Tô màu xen kẽ (Zebra Striping):** Tô màu nền xen kẽ giữa các dòng dữ liệu để tránh mỏi mắt cho người đọc.
- **Đường viền (Borders):** Chỉ sử dụng đường viền mỏng màu xám nhạt (`#cbd5e1` hoặc `#e2e8f0`) để phân tách các ô. Tuyệt đối không dùng viền đen đậm thô cứng.

### 3. Căn lề và Định dạng dữ liệu động
- **Số thứ tự (STT), Mã định danh, Ngày tháng, Trạng thái:** Căn giữa (`setHorizontalAlignment("center")`), in đậm nếu cần.
- **Số tiền, Số lượng, Phần trăm:** Căn phải (`setHorizontalAlignment("right")`), áp dụng định dạng hiển thị số thích hợp (ví dụ: `#,##0` cho tiền tệ).
- **Văn bản dài, Nội dung bài viết:** Căn trái (`setHorizontalAlignment("left")`), căn lề trên (`setVerticalAlignment("top")`) và bắt buộc bật chế độ tự xuống dòng (`setWrap(true)`).
- **Độ rộng cột:** Định nghĩa rõ kích thước cho từng cột (ví dụ: cột nội dung rộng `500px - 600px`, cột tiêu đề rộng `250px - 300px`, cột STT rộng `50px`).

---

## 📤 Đầu ra (Output)
1. **Mã nguồn hoàn chỉnh:** Các file `Code.gs` và `ImportDialog.html` (nếu cần giao diện dán text) được viết rõ ràng, có chú thích chi tiết bằng tiếng Việt.
2. **Hướng dẫn tích hợp:** Hướng dẫn 3 bước cài đặt nhanh cho người dùng đầu cuối để họ tự sao chép và kích hoạt công cụ trên Google Trang tính của mình.
