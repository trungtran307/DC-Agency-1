# KỸ NĂNG: VIẾT APPS SCRIPT CHO GOOGLE DOCS (CHUẨN HÀNH CHÍNH)

**Mục đích:**
Hướng dẫn AI cách thức tạo ra các đoạn mã Google Apps Script dành riêng cho **Google Docs** khi người dùng yêu cầu chèn nội dung *trực tiếp* vào file tài liệu đang mở (Active Document) mà KHÔNG cần tạo menu (`onOpen`). Đặc biệt tuân thủ khắt khe các chuẩn quy cách trình bày văn bản hành chính/hợp đồng tại Việt Nam.

---

## 1. Nguyên Tắc Cốt Lõi (Về Code)
- **Môi trường hoạt động:** Chỉ dùng đối tượng `DocumentApp`.
- **Lấy tài liệu hiện tại:** Sử dụng `DocumentApp.getActiveDocument()`.
- **Lấy nội dung chính (Body):** Sử dụng `doc.getBody()`.
- **Thực thi:** Tạo một hàm chính. Người dùng sẽ nhấn nút "Chạy" trực tiếp trong trình soạn thảo. Không tạo `onOpen()`.

## 2. Quy Chuẩn Trình Bày (Nghị định 30/2020/NĐ-CP)
Khi tạo bất kỳ biểu mẫu, hợp đồng nào, **BẮT BUỘC** phải set các thông số định dạng chuẩn sau:

### a. Font, Kích Cỡ và Căn lề
- **Font chữ:** `Times New Roman`.
- **Kích cỡ mặc định:** `13` (Tuyệt đối không dùng 14 hay 11 trừ khi có yêu cầu đặc biệt).
- **Giãn dòng:** `1.15` hoặc `1.5`.
- **Căn lề (Margin):** Trái 3cm (85pt), Phải 2cm (56.7pt), Trên 2cm (56.7pt), Dưới 2cm (56.7pt).

```javascript
var doc = DocumentApp.getActiveDocument();
var body = doc.getBody();

// Căn lề chuẩn
body.setMarginLeft(85);
body.setMarginRight(56.7);
body.setMarginTop(56.7);
body.setMarginBottom(56.7);

// Định dạng toàn trang
var style = {};
style[DocumentApp.Attribute.FONT_FAMILY] = 'Times New Roman';
style[DocumentApp.Attribute.FONT_SIZE] = 13;
style[DocumentApp.Attribute.LINE_SPACING] = 1.15;
body.setAttributes(style);
```

### b. Quốc hiệu, Tiêu ngữ và Tên Văn bản
- "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM": In đậm, Căn giữa, Size 13.
- "Độc lập - Tự do - Hạnh phúc": In đậm, Căn giữa, Size 13 hoặc 14.
- Tên biểu mẫu (VD: HỢP ĐỒNG, BIÊN BẢN): In đậm, Căn giữa, Size 13 hoặc 14.

### c. Các Thao tác thường dùng
**Chèn Bảng (Table):** Bảng trong Google Doc được tạo bằng mảng 2 chiều.
```javascript
var table = body.appendTable([["Cột 1", "Cột 2"], ["A", "B"]]);
// Tô nền xám nhạt cho Header
var headerRow = table.getRow(0);
for (var i = 0; i < headerRow.getNumCells(); i++) {
  headerRow.getCell(i).setBackgroundColor("#f3f4f6");
  headerRow.getCell(i).getChild(0).asParagraph().setBold(true).setAlignment(DocumentApp.HorizontalAlignment.CENTER);
}
```

**Chữ ký hai bên:** Luôn dùng Bảng vô hình (Table ẩn viền) để chia trang.
```javascript
var signTable = body.appendTable([
  ["BÊN GIAO VIỆC", "BÊN NHẬN VIỆC"],
  ["(Ký, ghi rõ họ tên)\n\n\n\n\n", "(Ký, ghi rõ họ tên)\n\n\n\n\n"]
]);
signTable.setBorderWidth(0); // Ẩn viền bảng
```
