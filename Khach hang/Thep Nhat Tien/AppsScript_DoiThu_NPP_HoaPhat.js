/**
 * HƯỚNG DẪN SỬ DỤNG SCRIPT NÀY TRONG GOOGLE SHEETS
 * 1. Mở file Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Copy toàn bộ đoạn code này và dán đè lên nội dung cũ.
 * 4. Nhấn Lưu (Save) hoặc Ctrl + S.
 * 5. Chọn hàm `taoBangDanhSachDoiThuNPP` ở thanh công cụ phía trên.
 * 6. Nhấn Chạy (Run) để tự động tạo Sheet "Danh sách NPP Đối thủ (Hòa Phát)".
 */

function taoBangDanhSachDoiThuNPP() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Danh sách NPP Đối thủ (Hòa Phát)";
  var sheet = spreadsheet.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  } else {
    sheet.clear();
  }
  
  // Dữ liệu đối thủ (Trích xuất từ Website Hòa Phát)
  var data = [
    ["Khu vực", "Tên Đại Lý / NPP", "Địa chỉ", "Số điện thoại", "Ghi chú"],
    
    // Lê Chân
    ["Lê Chân", "Công Ty CP Thép ODA", "Lê Chân, HP", "0903 222 259", ""],
    
    // Quán Toan
    ["Quán Toan", "Cửa hàng Hoa Tờ", "Quán Toan, Hải Phòng", "0904 850193", ""],
    ["Quán Toan", "Cửa hàng Vân Bình", "Quán Toan, Hải Phòng", "0913 515690", ""],
    ["Quán Toan", "Công ty Thái Oanh", "Quán Toan, Hải Phòng", "0915 162318", ""],
    ["Quán Toan", "Cty Trường Sơn", "Quán Toan, Hải Phòng", "0912 811238", ""],
    ["Quán Toan", "Cty Giang Thủy", "Quán Toan, Hải Phòng", "0903 417140", ""],
    ["Quán Toan", "Cty thương mại Việt", "Quán Toan, Hải Phòng", "0982 208595", ""],
    ["Quán Toan", "Công ty Thép Miền Bắc", "Quán Toan, Hải Phòng", "0936 659719", ""],
    ["Quán Toan", "Công ty Xuân Hòa", "Quán Toan, Hải Phòng", "0913 240388", ""],
    
    // TP Hải Phòng
    ["TP Hải Phòng", "Công ty Bảo Châu", "TP Hải Phòng", "0916 734666", ""],
    ["TP Hải Phòng", "Công ty Song Thìn", "Số 1A Đại lộ Tôn Đức Thắng, Phường Hải An, TP.Hải Phòng", "0903 481488, 0904048808", ""],
    ["TP Hải Phòng", "Công ty thép Minh Châu", "TP Hải Phòng", "0982 577816", ""],
    ["TP Hải Phòng", "Cty Thái Thiện", "TP Hải Phòng", "0904 252947", ""],
    ["TP Hải Phòng", "Công ty Nhật Tiến", "TP Hải Phòng", "0912 972387", "Khách hàng của chúng ta (NPP lớn)"],
    ["TP Hải Phòng", "Cty Trang Khanh", "TP Hải Phòng", "0948 262668", ""],
    ["TP Hải Phòng", "Cửa hàng Cô Hương", "TP Hải Phòng", "0903 444695", ""],
    ["TP Hải Phòng", "Cty Hoàng Dương", "TP Hải Phòng", "0912 392821", ""],
    ["TP Hải Phòng", "Công ty TNHH TM và VLXD Khánh Trường", "Thôn Nhân Mục, xã Vĩnh Bảo, TP. Hải Phòng", "0392186187", ""],
    ["TP Hải Phòng", "Công ty Minh Anh", "An Dương, TP. Hải Phòng", "0906185596", ""],
    ["TP Hải Phòng", "Công ty Long Hảo", "Số 715 - Trần Tất Văn- Kiến An - TP.Hải Phòng", "0388042999, 0904185454", ""],
    
    // Thủy Nguyên
    ["Thủy Nguyên", "Công ty TNHH TM Cường Tuyền", "Đường 10, xã Đông Sơn, huyện Thủy Nguyên, TP. Hải Phòng", "0975119140 / 0961746934", ""],
    
    // An Dương
    ["An Dương", "Công ty TNHH Thương hiệu Trần", "Km 13, Quốc Lộ 5 (đối diện KCN Nomura), Xã Tân Tiến, Huyện An Dương, Thành phố Hải Phòng", "0904223555", ""]
  ];
  
  // Đổ dữ liệu vào Sheet
  var range = sheet.getRange(1, 1, data.length, data[0].length);
  range.setValues(data);
  
  // Định dạng tiêu đề (Header)
  var headerRange = sheet.getRange(1, 1, 1, data[0].length);
  headerRange.setFontWeight("bold");
  headerRange.setBackground("#4CAF50");
  headerRange.setFontColor("white");
  
  // Tự động điều chỉnh độ rộng cột
  sheet.autoResizeColumns(1, data[0].length);
  
  // Định dạng viền bảng (Borders)
  range.setBorder(true, true, true, true, true, true, "#000000", SpreadsheetApp.BorderStyle.SOLID);
}
