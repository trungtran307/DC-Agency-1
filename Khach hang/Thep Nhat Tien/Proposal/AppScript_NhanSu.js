/**
 * Script tự động tạo bảng Dự Kiến Nhân Sự trên Google Sheets
 * Lưu ý: Code này sẽ tự động tạo một tab mới tên là "Dự Kiến Nhân Sự"
 */
function taoBangDuKienNhanSu() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Dự Kiến Nhân Sự";
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  sheet.clear();
  
  // Thiết lập tiêu đề
  var headers = ["STT", "Chức vụ / Vị trí", "Số lượng", "Đội nhóm", "Nhiệm vụ chính"];
  sheet.appendRow(headers);
  sheet.getRange("A1:E1").setFontWeight("bold").setBackground("#002060").setFontColor("white");
  
  // Dữ liệu nhân sự cập nhật (07 nhân sự)
  var data = [
    [1, "Project Manager", 1, "Quản lý", "Chịu trách nhiệm tổng thể tiến độ và chất lượng dự án. Đầu mối liên hệ với Nhật Tiến."],
    [2, "Content Video", 1, "Content Team", "Lên kịch bản chi tiết cho chuỗi Video TikTok/Reels thực tế."],
    [3, "Content Social/SEO", 1, "Content Team", "Viết bài chăm sóc Fanpage và tối ưu bài viết chuẩn SEO Website."],
    [4, "Cameraman", 1, "Media Team", "Khảo sát và quay phim thực tế tại kho bãi, công trình."],
    [5, "Video Editor", 1, "Media Team", "Cắt ghép, hậu kỳ, tạo hiệu ứng giật gân cho chuỗi Video."],
    [6, "Graphic Designer", 1, "Media Team", "Thiết kế ấn phẩm tĩnh, Thumbnail Video, hệ thống Biển bạt điểm bán."],
    [7, "Performance Ads Specialist", 1, "Ads Team", "Lên chiến dịch, tối ưu hóa ngân sách quảng cáo trên FB/TikTok, đo lường CPL."]
  ];
  
  // Đổ dữ liệu vào bảng
  sheet.getRange(2, 1, data.length, data[0].length).setValues(data);
  sheet.autoResizeColumns(1, 5);
  
  // Thêm dòng tổng kết
  sheet.appendRow(["", "Tổng lực lượng chuyên trách:", 7, "", ""]);
  var lastRow = sheet.getLastRow();
  sheet.getRange(lastRow, 2, 1, 2).setFontWeight("bold").setFontColor("#FF9900");
}
