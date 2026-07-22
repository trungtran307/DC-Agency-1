# KỸ NĂNG: VIẾT APPS SCRIPT CHO GOOGLE SHEETS

**Mục đích:**
Hướng dẫn cách thức tạo ra các đoạn mã Google Apps Script dành riêng cho **Google Sheets**.

---

## 1. Nguyên Tắc Cốt Lõi
- **Môi trường hoạt động:** Sử dụng đối tượng `SpreadsheetApp`.
- **Lấy file tài liệu hiện tại:** BẮT BUỘC sử dụng `SpreadsheetApp.getActiveSpreadsheet()`. 
- **Tuyệt đối KHÔNG tạo file mới:** KHÔNG ĐƯỢC sử dụng `SpreadsheetApp.create()`. Việc tạo file mới sẽ làm rác Google Drive của người dùng.
- **Tạo Sheet (Trang tính) mới:** Luôn tạo một trang tính mới nằm bên trong file hiện tại bằng lệnh `insertSheet()`. 

## 2. Quy Chuẩn Đoạn Mã Xử Lý Sheet Trùng Lặp
Khi tạo sheet mới, luôn phải kiểm tra xem sheet đó đã tồn tại chưa để tránh lỗi.
```javascript
var ss = SpreadsheetApp.getActiveSpreadsheet();
var sheetName = "Tên Trang Tính Mới";
var sheet = ss.getSheetByName(sheetName);

// Nếu sheet đã tồn tại, xóa đi để tạo lại (hoặc thêm hậu tố thời gian)
if (sheet) {
  ss.deleteSheet(sheet);
}
sheet = ss.insertSheet(sheetName);
```

## 3. Định dạng Bảng tính (Formatting)
- Tự động căn chỉnh độ rộng cột: `sheet.setColumnWidth(colIndex, width);`
- Bôi nền, chỉnh màu chữ: `sheet.getRange(A1:B2).setBackground('#ecf0f1').setFontColor('#333333');`
- Text wrap (xuống dòng trong ô): `sheet.getRange(A1:B2).setWrap(true);`
- Căn lề giữa: `sheet.getRange(A1:B2).setHorizontalAlignment('center').setVerticalAlignment('middle');`
