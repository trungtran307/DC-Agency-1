/**
 * Apps Script: Báo cáo Phân tích YouTube Martech Boiler
 * Chức năng: Khi chạy sẽ tạo ra 1 sheet mới (hoặc ghi đè nếu đã có) trong trang tính hiện tại.
 */

function createMartechYouTubeAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích YouTube Martech";
  var sheet = ss.getSheetByName(sheetName);
  
  // Nếu chưa có sheet này thì tạo mới
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    // Nếu có rồi thì xóa nội dung cũ để ghi mới
    sheet.clear();
  }

  // 1. Tạo Tiêu đề
  sheet.getRange("A1:B1").merge();
  sheet.getRange("A1").setValue("PHÂN TÍCH KÊNH YOUTUBE ĐỐI THỦ: MARTECH BOILER");
  sheet.getRange("A1").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center").setBackground("#21618C").setFontColor("white");

  // 2. Dữ liệu báo cáo
  var reportData = [
    ["Hạng mục", "Chi tiết phân tích"],
    ["Tên Kênh", '=HYPERLINK("https://www.youtube.com/@MartechBoiler/featured"; "Truy cập YouTube Martech Boiler")'],
    ["Quy mô", "~1.530 Subscribers, 103 Videos."],
    ["Tuyến Nội Dung (Pillars)", "1. Phô diễn Năng lực Dự án (Giao hàng quốc tế, quy mô khủng).\n2. Video Giáo dục Kỹ thuật (Giải pháp sinh khối, xử lý rác).\n3. Cẩm nang Vận hành & Bảo trì hệ thống.\n4. Văn hóa Doanh nghiệp (Teambuilding, Tiệc tất niên)."],
    ["Chất lượng Hình ảnh", "Chuẩn B2B High-end. Dùng Drone/Flycam quay nhà máy, đồ họa 3D giải thích kỹ thuật. Dùng song ngữ Việt-Anh chuyên nghiệp."],
    ["Tần suất Đăng tải", "Gần như 'đóng băng'. Cả năm qua chỉ đăng khoảng 3 video. Hầu hết video là từ 2-4 năm trước."],
    ["Hiệu suất Kênh (Views)", "Video mới lẹt đẹt 100-300 views. Nhưng video cũ (Cẩm nang vận hành từ 2-4 năm trước) lại cực cao (1.000 - 18.000 views). Khai thác Search tự nhiên rất tốt."],
    ["Điểm mạnh", "Dùng YouTube làm 'Cỗ máy Search B2B' thụ động tuyệt vời. Cảnh quay hoành tráng xây dựng lòng tin chốt sale rất dễ."],
    ["Điểm yếu 1: Đứt gãy", "Bỏ rơi kênh thời gian dài làm mất đề xuất của thuật toán YouTube."],
    ["Điểm yếu 2: Pha loãng nội dung", "Trộn lẫn video kỹ thuật chuyên môn cao với video ăn chơi Teambuilding nội bộ, làm thuật toán bối rối và tụt CTR."],
    ["Điểm yếu 3: Chuyển đổi kém", "Video mười mấy ngàn views mà kênh lèo tèo 1.500 Sub. Thiếu các CTA 'Mồi nhử' mạnh ở cuối video (như kêu gọi tải file tài liệu) để bắt data khách."]
  ];

  // Ghi dữ liệu vào Sheet
  var startRow = 2;
  var range = sheet.getRange(startRow, 1, reportData.length, 2);
  range.setValues(reportData);

  // 3. Format dữ liệu
  // Header
  sheet.getRange(startRow, 1, 1, 2).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  
  // Cột Hạng mục
  sheet.getRange(startRow + 1, 1, reportData.length - 1, 1).setFontWeight("bold").setVerticalAlignment("top");
  
  // Cột Chi tiết
  sheet.getRange(startRow + 1, 2, reportData.length - 1, 1).setWrap(true).setVerticalAlignment("top");

  // Thay đổi kích thước cột
  sheet.setColumnWidth(1, 250);
  sheet.setColumnWidth(2, 650);

  // Thêm viền (Borders)
  sheet.getRange(1, 1, reportData.length + 1, 2).setBorder(true, true, true, true, true, true);

  Browser.msgBox("Đã tạo sheet phân tích YouTube Martech Boiler thành công!");
}
