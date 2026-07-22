/**
 * Script tự động tạo bảng Đề Xuất Chiến Lược (Master Plan) trên Google Sheets
 * Lưu ý: Code này sẽ tự động tạo một tab mới tên là "Master Plan"
 */
function taoBangChiTietMasterPlan() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Master Plan";
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  sheet.clear();
  
  // Thiết lập tiêu đề
  var headers = ["Hạng mục", "Thông điệp / Nội dung cốt lõi", "Kênh triển khai", "Mục tiêu (KPIs / Kết quả)"];
  sheet.appendRow(headers);
  sheet.getRange("A1:D1").setFontWeight("bold").setBackground("#002060").setFontColor("white");
  
  // Dữ liệu Master Plan
  var data = [
    ["Tái định vị Thương hiệu", "Concept Logo Hoa Sen Thép. Màu Xanh Navy & Cam", "Nhận diện Thương hiệu", "Xây dựng niềm tin chuyên gia B2B/B2C"],
    ["Pillar 1: Uy tín Bảo chứng", "Giấy chứng nhận CO/CQ, Cân dem. 3 phút kiểm tra thép móng", "Website, Fanpage", "Đập tan nỗi lo thép thiếu, thép non"],
    ["Pillar 2: Tốc độ Logistic", "Hình ảnh, Video đội xe cẩu. Sáng gọi trưa có mặt", "TikTok, Fanpage", "Cam kết tiến độ nhanh nhất cho thầu thợ"],
    ["Pillar 3: Thấu hiểu Địa phương", "Review các công trình tiêu biểu tại Hải Phòng", "TikTok, Fanpage", "Định vị Local King tại Hải Phòng"],
    ["SEO Website & Tối ưu AI", "Tối ưu từ khóa B2B, chuẩn hóa nội dung tìm kiếm", "Website, Search", "Lên top tìm kiếm, hứng khách hàng B2B tra cứu giá"],
    ["Quảng cáo Đa nền tảng", "Nhận tư vấn dự toán miễn phí, thông tin ưu đãi xe cẩu", "Facebook Ads, TikTok Ads", "Thu thập SĐT / Lead chất lượng cho Sale"]
  ];
  
  // Đổ dữ liệu
  sheet.getRange(2, 1, data.length, data[0].length).setValues(data);
  sheet.autoResizeColumns(1, 4);
}
