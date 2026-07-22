/**
 * Script tự động tạo bảng Dự Toán Ngân Sách trên Google Sheets
 * Lưu ý: Code này sẽ tự động tạo một tab mới tên là "Ngân Sách Dự Kiến"
 */
function taoBangBaoGiaNganSach() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Ngân Sách Dự Kiến";
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  sheet.clear();
  
  // Thiết lập tiêu đề
  var headers = ["Hạng mục", "Chi phí Dự kiến (VNĐ)", "Loại chi phí", "Ghi chú"];
  sheet.appendRow(headers);
  sheet.getRange("A1:D1").setFontWeight("bold").setBackground("#002060").setFontColor("white");
  
  // Dữ liệu ngân sách (Có thêm gói Logo, Web SEO AI, TikTok)
  var data = [
    ["Thiết kế Logo, cẩm nang và bộ nhận diện", 29999000, "Setup Khởi tạo", "Thu 1 lần duy nhất"],
    ["Quản trị Fanpage", 9500000, "Cố định hàng tháng", "Phủ nội dung nền tảng"],
    ["Quản trị kênh TikTok", 2500000, "Cố định hàng tháng", "Tối ưu thuật toán, phân phối video"],
    ["SEO Website & Tối ưu AI", 20500000, "Cố định hàng tháng", "Xây dựng nền móng tìm kiếm tự nhiên"],
    ["Sản xuất Video Content", 12500000, "Cố định hàng tháng", "Quay dựng, Edit video chuyên gia"],
    ["Quảng cáo Đa kênh (Mức Cơ bản)", 15000000, "Biến đổi (Tùy chọn Ads)", "Facebook Lead Ads, TikTok Ads"],
    ["Quảng cáo Đa kênh (Mức Bùng nổ)", 50000000, "Biến đổi (Tùy chọn Ads)", "Mục tiêu quét sạch Lead toàn khu vực"]
  ];
  
  // Đổ dữ liệu vào bảng
  sheet.getRange(2, 1, data.length, data[0].length).setValues(data);
  sheet.autoResizeColumns(1, 4);
  
  // Định dạng tiền tệ
  var numRows = data.length;
  sheet.getRange(2, 2, numRows, 1).setNumberFormat("#,##0");
  
  // Dòng tính tổng cơ bản (An Toàn)
  sheet.appendRow(["", "", "", ""]); // Dòng trống
  sheet.appendRow(["Tổng Mức Đầu Tư (Phương án An Toàn):", 89999000, "", "Setup + Cố định + Ads 15Tr"]);
  sheet.appendRow(["Tổng Mức Đầu Tư (Phương án Bùng Nổ):", 124999000, "", "Setup + Cố định + Ads 50Tr"]);
  
  var lastRow = sheet.getLastRow();
  sheet.getRange(lastRow - 1, 1, 2, 2).setFontWeight("bold").setFontColor("#FF9900");
  sheet.getRange(lastRow - 1, 2, 2, 1).setNumberFormat("#,##0");
}
