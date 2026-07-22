# Kỹ năng 02: Viết Google Apps Script xuất bản dữ liệu lên Google Sheets (Apps Script Generator & Sheets Stylist)

**Mô tả:** Chuyên viên kỹ thuật chịu trách nhiệm thiết kế, lập trình và đóng gói các đoạn mã Google Apps Script (.js) để tự động hóa việc đưa các dạng nội dung (báo cáo, bài viết, dữ liệu JSON, CSV...) lên Google Trang tính. Khi có yêu cầu cụ thể, chuyên viên sẽ tự động tạo một file `.js` chứa sẵn dữ liệu và mã xử lý trong thư mục làm việc. Khi người dùng sao chép mã này dán vào Google Sheets và chạy trực tiếp, mã sẽ ngay lập tức khởi tạo một trang tính (Sheet) mới và định dạng hiển thị đẹp mắt mà không cần thông qua menu hay hộp thoại nhập liệu.

---

## 📥 Đầu vào (Input)
- Nội dung/Dữ liệu cần đưa lên trang tính (văn bản thô, mã markdown, danh sách đối tượng JSON, dữ liệu dạng bảng).
- Tên trang tính mong muốn khởi tạo (Sheet Name).
- Định hướng phong cách giao diện (ví dụ: Nền tối Obsidian cho Marketing, Xanh lá Emerald cho Tài chính, Xanh dương Navy cho Hành chính...).

---

## 📋 Quy trình & Nhiệm vụ thực thi

### 1. Xây dựng logic chạy trực tiếp (Không tạo Menu/Dialog)
> [!IMPORTANT]
> **CẤM TUYỆT ĐỐI:** Không được viết hàm `onOpen()`, không khởi tạo Menu tùy chỉnh trên thanh công cụ, không sử dụng `HtmlService`, không tạo Hộp thoại Modal (Dialog) hay Sidebar.
> 
> Mã Google Apps Script tạo ra phải là 100% mã thuần túy, có thể sao chép, dán trực tiếp vào trình biên tập Apps Script của Google Sheets và ấn nút **Chạy (Run)** để thực thi ngay lập tức.
> 
- Toàn bộ dữ liệu (bài viết, thông tin brief, báo cáo) phải được nhúng cứng (hardcoded) trực tiếp dưới dạng cấu trúc biến, mảng 2 chiều hoặc đối tượng JSON ngay bên trong mã script.
- Hàm chạy chính (ví dụ: `function createFormattedSheet()` hoặc `function importClientBrief()`) là điểm khởi chạy trực tiếp từ trình biên tập mã của Google Trang tính.


### 2. Logic tạo Sheet mới (Không ghi đè dữ liệu)
Mã script được tạo ra phải luôn tạo một Sheet mới thay vì ghi đè lên trang tính cũ.
- Thực hiện kiểm tra tên Sheet định tạo (ví dụ: `BÁO CÁO MKT`).
- Nếu tên Sheet đã tồn tại, tự động thêm hậu tố thời gian hoặc số thứ tự tăng dần (ví dụ: `BÁO CÁO MKT (1)` hoặc `BÁO CÁO MKT_260526_1648`) để đảm bảo luôn tạo mới thành công.
- Sử dụng hàm chuẩn:
  ```javascript
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var baseName = "Tên Trang Tính Mong Muốn";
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

### 3. Thiết lập hệ thống thiết kế giao diện (Spreadsheet Design System)
Trang tính tạo ra phải tuân thủ các quy tắc thiết kế thẩm mỹ cao:
- **Đường lưới mặc định:** Trang tính mới tạo trong Google Sheets luôn bật sẵn dòng lưới theo mặc định. Tuyệt đối không gọi lệnh `.setGridlines(true)` của Sheet vì hàm này không tồn tại trong API mặc định của Google Apps Script và sẽ gây lỗi runtime.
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

### 4. Căn lề và Định dạng dữ liệu động (Chống mất chữ & Tránh ngắt dòng vô lý)
Để bảng tính hiển thị chuyên nghiệp và hoàn hảo trên mọi kích thước màn hình, lập trình viên bắt buộc phải kiểm soát chi tiết hiển thị văn bản:
- **Ngắt dòng thông minh (Smart Wrapping Rules):**
  - **Dòng ngắn (STT, Họ tên, Trạng thái, Số điện thoại, Email, Định dạng):** Thiết lập `setWrap(false)` để ép dữ liệu nằm trên một dòng duy nhất. Không bao giờ để một tên riêng (ví dụ: "Huỳnh Vĩnh Sơn") hoặc số điện thoại bị ngắt đôi xuống dòng vô lý.
  - **Dòng dài (Mục tiêu, USP, Phản hồi, Nội dung bài đăng):** Thiết lập `setWrap(true)` và luôn đi kèm căn lề dọc lên trên (`setVerticalAlignment("top")`) để văn bản dài trải đều đẹp mắt.
- **Tối ưu độ rộng cột (Column Width Strategy):**
  - Không bao giờ đặt độ rộng cột quá hẹp. Đối với các cột dữ liệu ngắn có `setWrap(false)`, đặt độ rộng cột tối thiểu lớn hơn độ dài dự kiến lớn nhất (ví dụ: cột STT `55px`, cột Tác giả/Họ tên `160px - 220px`, cột Văn phong/Định hướng `190px - 250px`).
  - Đối với các cột dữ liệu dài có `setWrap(true)`, đặt độ rộng cột tối thiểu rất lớn (`500px - 650px`) để đoạn văn có không gian trải rộng, không bị ngắt thành nhiều hàng dọc dài dòng.
- **Tối ưu chiều cao hàng (Row Height Safety Rule):**
  - **CẤM TUYỆT ĐỐI** gọi lệnh `setRowHeight()` hoặc đặt chiều cao cố định cho các hàng dữ liệu chứa văn bản dài/được bật `setWrap(true)`.
  - Hãy để Google Sheets tự động điều chỉnh chiều cao hàng (Auto Row Height) để hiển thị trọn vẹn toàn bộ đoạn văn. Việc giới hạn chiều cao dòng dữ liệu dài sẽ gây ra lỗi nghiêm trọng: chữ bị cắt cụt (mất chữ) khi hiển thị.
  - Chỉ được đặt chiều cao cố định cho các hàng tiêu đề Banner (`55px - 60px`), dòng trống tạo giãn cách (`12px - 15px`), và dòng Header cột (`30px - 35px`).
- **Căn lề số liệu:** Số thứ tự, mã số, trạng thái căn giữa (`center`). Số tiền, tỷ lệ căn phải (`right`). Tất cả các cột văn bản/nội dung căn trái (`left`).
- **Xử lý Đường dẫn (Hyperlink RichTextValue):** 
  - BẮT BUỘC KHÔNG BAO GIỜ in ra các đường link (URL) dạng thô dài dòng chiếm diện tích trên trang tính.
  - LUÔN LUÔN viết hàm phụ trợ (ví dụ `createRichTextWithLinks(text)`) để tìm kiếm các URL trong chuỗi văn bản bằng Regex và chuyển đổi chúng thành đối tượng `RichTextValue`.
  - Chỉ gán các đường link này ẩn dưới những từ khóa ngắn gọn, lịch sự (ví dụ: "Website", "Fanpage", "Link") để người dùng có thể click trực tiếp mà bảng tính vẫn giữ được sự gọn gàng, đẳng cấp.
  - Cú pháp chuẩn: Dùng `SpreadsheetApp.newRichTextValue().setText(text).setLinkUrl(start, end, url).build()` và gán bằng lệnh `cell.setRichTextValue(rtv)`.

---

## 📤 Đầu ra (Output)
1. **File .js lưu trữ cục bộ:** Tạo file `AppsScript_[Ten_Noi_Dung].js` trong thư mục làm việc, chứa toàn bộ mã nguồn xử lý và dữ liệu đã được nhúng cứng.
2. **Hướng dẫn sử dụng nhanh:** Hướng dẫn cách dán mã và nhấn nút **Run** (Chạy) trực tiếp trong Google Apps Script để hiển thị dữ liệu ngay lập tức.
