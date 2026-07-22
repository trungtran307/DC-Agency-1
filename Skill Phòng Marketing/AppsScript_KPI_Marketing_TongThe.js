/**
 * Google Apps Script - BẢNG THEO DÕI KPI MARKETING TỔNG THỂ (DASHBOARD)
 * Dành cho Phòng Marketing - Đất Cảng Agency
 */

function createMarketingKPIDashboard() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Dashboard KPI Marketing";
  
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear();
  }
  
  // Xóa định dạng cũ
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  wholeSheet.setBackground("white");
  
  // Header chính
  sheet.getRange("A1:K2").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("BẢNG THEO DÕI KPI MARKETING TỔNG THỂ - ĐẤT CẢNG AGENCY\n(Cập nhật Real-time: Chi phí - Leads - Doanh thu)");
  titleCell.setFontWeight("bold");
  titleCell.setFontSize(14);
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  titleCell.setBackground("#0f172a"); // Slate 900
  titleCell.setFontColor("white");
  
  // Cột header
  var headers = [
    "Ngày / Tuần", 
    "Chiến dịch (Campaign)", 
    "Kênh triển khai (Ads/Seeding)", 
    "Ngân sách đã tiêu\n(Spend)", 
    "Số Lượt Nhấp\n(Clicks)", 
    "Số lượng Leads\n(Inbox/Form)", 
    "Chi phí / Lead\n(CPL)", 
    "Số Đơn Chốt\n(Sales)", 
    "Tỷ lệ chốt\n(CR)", 
    "Tổng Doanh thu", 
    "ROI\n(Doanh thu / Chi phí)"
  ];
  
  var headerRange = sheet.getRange(4, 1, 1, 11);
  headerRange.setValues([headers]);
  headerRange.setBackground("#334155"); // Slate 700
  headerRange.setFontColor("white");
  headerRange.setFontWeight("bold");
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  headerRange.setWrap(true);
  sheet.setRowHeight(4, 45);
  
  // Dữ liệu mẫu Demo
  var demoData = [
    ["Tuần 1", "Chạy chuyển đổi Combo VIP", "Facebook Ads", 5000000, 2500, 50, "", 5, "", 25000000, ""],
    ["Tuần 1", "Seeding Group Cộng Đồng", "Facebook Organic", 0, 800, 15, "", 2, "", 10000000, ""],
    ["Tuần 2", "Video Reels Hậu trường", "TikTok Ads", 3000000, 4000, 80, "", 8, "", 40000000, ""],
    ["Tuần 2", "Remarketing Khách cũ", "Zalo ZNS", 1000000, 500, 20, "", 4, "", 20000000, ""]
  ];
  
  var dataRange = sheet.getRange(5, 1, demoData.length, 11);
  dataRange.setValues(demoData);
  dataRange.setVerticalAlignment("middle");
  
  // Thiết lập Công thức Tự động (CPL, CR, ROI)
  for (var i = 0; i < demoData.length; i++) {
    var r = i + 5; // Bắt đầu từ dòng 5
    // CPL = Spend / Leads (Tránh lỗi chia 0)
    sheet.getRange(r, 7).setFormula('=IF(F' + r + '>0; D' + r + '/F' + r + '; 0)');
    // CR = Sales / Leads 
    sheet.getRange(r, 9).setFormula('=IF(F' + r + '>0; H' + r + '/F' + r + '; 0)');
    // ROI = Doanh thu / Spend (Nếu Organic Spend = 0 thì hiển thị 100%)
    sheet.getRange(r, 11).setFormula('=IF(D' + r + '>0; J' + r + '/D' + r + '; "Organic (Max ROI)")');
  }
  
  // Dòng Tổng Cộng (Total)
  var totalRow = demoData.length + 5;
  sheet.getRange(totalRow, 1, 1, 3).merge().setValue("TỔNG CỘNG TOÀN CHIẾN DỊCH:").setFontWeight("bold").setHorizontalAlignment("right");
  
  sheet.getRange(totalRow, 4).setFormula('=SUM(D5:D' + (totalRow - 1) + ')'); // Tổng Spend
  sheet.getRange(totalRow, 5).setFormula('=SUM(E5:E' + (totalRow - 1) + ')'); // Tổng Clicks
  sheet.getRange(totalRow, 6).setFormula('=SUM(F5:F' + (totalRow - 1) + ')'); // Tổng Leads
  
  // CPL trung bình
  sheet.getRange(totalRow, 7).setFormula('=IF(F' + totalRow + '>0; D' + totalRow + '/F' + totalRow + '; 0)'); 
  
  sheet.getRange(totalRow, 8).setFormula('=SUM(H5:H' + (totalRow - 1) + ')'); // Tổng Sales
  
  // CR trung bình
  sheet.getRange(totalRow, 9).setFormula('=IF(F' + totalRow + '>0; H' + totalRow + '/F' + totalRow + '; 0)'); 
  
  sheet.getRange(totalRow, 10).setFormula('=SUM(J5:J' + (totalRow - 1) + ')'); // Tổng Doanh thu
  
  // ROI Tổng
  sheet.getRange(totalRow, 11).setFormula('=IF(D' + totalRow + '>0; J' + totalRow + '/D' + totalRow + '; "N/A")'); 
  
  var totalRange = sheet.getRange(totalRow, 1, 1, 11);
  totalRange.setBackground("#cbd5e1"); // Nền xám nhạt
  totalRange.setFontWeight("bold");
  
  // Format Số liệu
  sheet.getRange(5, 4, totalRow - 4, 1).setNumberFormat('#,##0 "đ"'); // Tiền Spend
  sheet.getRange(5, 5, totalRow - 4, 2).setNumberFormat('#,##0'); // Số nguyên
  sheet.getRange(5, 7, totalRow - 4, 1).setNumberFormat('#,##0 "đ"'); // Tiền CPL
  sheet.getRange(5, 8, totalRow - 4, 1).setNumberFormat('#,##0'); // Số nguyên Sales
  sheet.getRange(5, 9, totalRow - 4, 1).setNumberFormat('0.00%'); // Tỷ lệ phần trăm
  sheet.getRange(5, 10, totalRow - 4, 1).setNumberFormat('#,##0 "đ"'); // Tiền Doanh thu
  sheet.getRange(5, 11, totalRow - 4, 1).setNumberFormat('0.00'); // Multiplier ROI
  
  // Căn giữa các cột số liệu
  sheet.getRange(5, 4, totalRow - 4, 8).setHorizontalAlignment("center");
  
  // Kẻ bảng
  sheet.getRange(4, 1, totalRow - 3, 11).setBorder(true, true, true, true, true, true, "#94a3b8", SpreadsheetApp.BorderStyle.SOLID);
  
  // Căn chỉnh độ rộng cột
  sheet.setColumnWidth(1, 100); // Ngày
  sheet.setColumnWidth(2, 220); // Tên chiến dịch
  sheet.setColumnWidth(3, 180); // Kênh
  sheet.setColumnWidth(4, 130); // Spend
  sheet.setColumnWidth(5, 100); // Clicks
  sheet.setColumnWidth(6, 110); // Leads
  sheet.setColumnWidth(7, 130); // CPL
  sheet.setColumnWidth(8, 100); // Sales
  sheet.setColumnWidth(9, 100); // CR
  sheet.setColumnWidth(10, 160); // Doanh thu
  sheet.setColumnWidth(11, 120); // ROI
  
  // Cố định dòng 4
  sheet.setFrozenRows(4);
  
  SpreadsheetApp.flush();
  Logger.log("Tạo Bảng KPI Marketing thành công!");
}
