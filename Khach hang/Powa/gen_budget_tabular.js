const fs = require('fs');

const appsScriptCode = `/**
 * Google Apps Script - BẢNG DỰ TRÙ NGÂN SÁCH CHIẾN DỊCH POWA (KẾ TOÁN - BÓC TÁCH CHI TIẾT)
 */

function createNganSachSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var baseName = "Dự Trù Ngân Sách Powa";
  var sheetName = baseName;
  var counter = 1;
  while (ss.getSheetByName(sheetName)) {
    sheetName = baseName + " (" + counter + ")";
    counter++;
  }
  var sheet = ss.insertSheet(sheetName);
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  
  sheet.getRange("A1:D1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("BẢNG DỰ TRÙ NGÂN SÁCH POWA - 3 KỊCH BẢN TÀI CHÍNH");
  titleCell.setBackground("#0f172a");
  titleCell.setFontColor("#ffffff"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 40);

  var rawData = [
    ["1. CHI PHÍ CHUẨN BỊ (FIXED COST - ĐẦU TƯ 1 LẦN)", "", "", ""],
    ["STT", "Hạng mục đầu tư", "Chi tiết", "Số tiền (VNĐ)"],
    ["1.1", "Thiết kế Nhận diện thương hiệu", "Brand Identity cốt lõi", "14.999.000"],
    ["1.2", "Thiết kế POSM", "Standee, Decal cho điểm đặt", "8.999.000"],
    ["1.3", "Thiết kế Sale Kit", "Tài liệu đi thị trường B2B", "14.999.000"],
    ["1.4", "Thiết kế Gamification", "Minigame web, vòng quay may mắn", "5.999.000"],
    ["A", "TỔNG CHI PHÍ CHUẨN BỊ", "Đầu tư 1 lần duy nhất", "44.996.000"],
    ["", "", "", ""],
    ["2. KỊCH BẢN 1: ĐÁNH THẦN TỐC (HOÀN THÀNH TRONG 1 THÁNG)", "", "", ""],
    ["STT", "Hạng mục chi phí (Mỗi tháng)", "Chi tiết số lượng & Đơn giá", "Số tiền (VNĐ)"],
    ["B1", "Chi phí Marketing & CSKH", "Dồn toàn lực phủ sóng", "137.198.000"],
    ["", "Sản xuất Video", "30 Video/tháng", "20.100.000"],
    ["", "Quản trị Fanpage", "30 Bài/tháng", "9.499.000"],
    ["", "Quản trị kênh Tiktok", "Cập nhật & Tương tác", "3.599.000"],
    ["", "Booking Page Địa phương", "Phủ các page ẩm thực/tin tức", "15.000.000"],
    ["", "Booking KOL/KOC", "Review trải nghiệm Powa", "35.000.000"],
    ["", "Quảng cáo Ads", "Facebook & Tiktok", "33.000.000"],
    ["", "Lương CSKH trực Zalo/Page", "Tùy chọn Đầy Đủ (3 nhân sự)", "21.000.000"],
    ["C1", "Quỹ lương Sales & Agency", "Đội hình 56 nhân sự", "495.000.000"],
    ["", "Lương cứng Sales", "50 người x 7.000.000đ", "350.000.000"],
    ["", "Lương cứng Team Leader", "5 người x 12.000.000đ", "60.000.000"],
    ["", "Lương cứng Giám Đốc", "1 người x 25.000.000đ", "25.000.000"],
    ["", "Phí Quản lý Agency", "Vận hành dự án", "60.000.000"],
    ["T1", "TỔNG NGÂN SÁCH KỊCH BẢN 1 (ĐẦY ĐỦ)", "A + (B1 + C1) * 1 Tháng + 10% Dự phòng", "744.913.400"],
    ["T1*", "TỔNG NGÂN SÁCH KỊCH BẢN 1 (CẮT GIẢM)", "(Bỏ quỹ lương CSKH 21tr)", "721.813.400"],
    ["M1", "CHI PHÍ THEO THÁNG (ĐẦY ĐỦ)", "(B1 + C1) + 10% Dự phòng", "695.417.800"],
    ["M1*", "CHI PHÍ THEO THÁNG (CẮT GIẢM)", "(B1* + C1) + 10% Dự phòng", "672.317.800"],
    ["", "", "", ""],
    ["3. KỊCH BẢN 2: ĐÁNH TẦM TRUNG (HOÀN THÀNH TRONG 3 THÁNG)", "", "", ""],
    ["STT", "Hạng mục chi phí (Mỗi tháng)", "Chi tiết số lượng & Đơn giá", "Số tiền (VNĐ)"],
    ["B2", "Chi phí Marketing & CSKH", "Duy trì ngân sách đều đặn", "100.000.000"],
    ["", "Sản xuất Video", "15 Video/tháng", "12.500.000"],
    ["", "Quản trị Fanpage", "30 Bài/tháng", "9.499.000"],
    ["", "Quản trị kênh Tiktok", "Cập nhật & Tương tác", "3.599.000"],
    ["", "Booking Page Địa phương", "Phủ các page ẩm thực/tin tức", "9.000.000"],
    ["", "Booking KOL/KOC", "Review trải nghiệm Powa", "21.000.000"],
    ["", "Quảng cáo Ads", "Facebook & Tiktok", "23.402.000"],
    ["", "Lương CSKH trực Zalo/Page", "Tùy chọn Đầy Đủ (3 nhân sự)", "21.000.000"],
    ["C2", "Quỹ lương Sales & Agency", "Đội hình 18 nhân sự", "180.000.000"],
    ["", "Lương cứng Sales", "15 người x 7.000.000đ", "105.000.000"],
    ["", "Lương cứng Team Leader", "2 người x 12.000.000đ", "24.000.000"],
    ["", "Lương cứng Trưởng phòng", "1 người x 21.000.000đ", "21.000.000"],
    ["", "Phí Quản lý Agency", "Vận hành dự án", "30.000.000"],
    ["T2", "TỔNG NGÂN SÁCH KỊCH BẢN 2 (ĐẦY ĐỦ)", "A + (B2 + C2) * 3 Tháng + 10% Dự phòng", "973.495.600"],
    ["T2*", "TỔNG NGÂN SÁCH KỊCH BẢN 2 (CẮT GIẢM)", "(Bỏ quỹ lương CSKH 21tr)", "904.195.600"],
    ["M2", "CHI PHÍ THEO THÁNG (ĐẦY ĐỦ)", "(B2 + C2) + 10% Dự phòng", "308.000.000"],
    ["M2*", "CHI PHÍ THEO THÁNG (CẮT GIẢM)", "(B2* + C2) + 10% Dự phòng", "284.900.000"],
    ["", "", "", ""],
    ["4. KỊCH BẢN 3: ĐÁNH BỀN VỮNG (HOÀN THÀNH TRONG 6 THÁNG)", "", "", ""],
    ["STT", "Hạng mục chi phí (Mỗi tháng)", "Chi tiết số lượng & Đơn giá", "Số tiền (VNĐ)"],
    ["B3", "Chi phí Marketing & CSKH", "Duy trì nhận diện cơ bản", "70.000.000"],
    ["", "Sản xuất Video", "15 Video/tháng", "12.500.000"],
    ["", "Quản trị Fanpage", "30 Bài/tháng", "9.499.000"],
    ["", "Quản trị kênh Tiktok", "Cập nhật & Tương tác", "3.599.000"],
    ["", "Booking Page Địa phương", "Phủ các page ẩm thực/tin tức", "4.500.000"],
    ["", "Booking KOL/KOC", "Review trải nghiệm Powa", "10.500.000"],
    ["", "Quảng cáo Ads", "Facebook & Tiktok", "15.402.000"],
    ["", "Lương CSKH trực Zalo/Page", "Tùy chọn Đầy Đủ (2 nhân sự)", "14.000.000"],
    ["C3", "Quỹ lương Sales & Agency", "Đội hình 6 nhân sự", "80.000.000"],
    ["", "Lương cứng Sales", "5 người x 7.000.000đ", "35.000.000"],
    ["", "Lương cứng Trưởng dự án", "1 người x 25.000.000đ", "25.000.000"],
    ["", "Phí Quản lý Agency", "Vận hành dự án", "20.000.000"],
    ["T3", "TỔNG NGÂN SÁCH KỊCH BẢN 3 (ĐẦY ĐỦ)", "A + (B3 + C3) * 6 Tháng + 10% Dự phòng", "1.039.495.600"],
    ["T3*", "TỔNG NGÂN SÁCH KỊCH BẢN 3 (CẮT GIẢM)", "(Bỏ quỹ lương CSKH 14tr)", "947.095.600"],
    ["M3", "CHI PHÍ THEO THÁNG (ĐẦY ĐỦ)", "(B3 + C3) + 10% Dự phòng", "165.000.000"],
    ["M3*", "CHI PHÍ THEO THÁNG (CẮT GIẢM)", "(B3* + C3) + 10% Dự phòng", "149.600.000"]
  ];

  var startRow = 3;
  sheet.getRange(startRow, 1, rawData.length, 4).setValues(rawData);
  
  // Format
  for (var i = 0; i < rawData.length; i++) {
    var r = startRow + i;
    var rowData = rawData[i];
    var range = sheet.getRange(r, 1, 1, 4);
    
    if (rowData[0] && rowData[0].toString().indexOf("KỊCH BẢN") !== -1 || rowData[0].toString().indexOf("CHI PHÍ CHUẨN BỊ") !== -1) {
      if (rowData[1] === "") {
        range.merge();
        range.setBackground("#334155");
        range.setFontColor("#ffffff");
        range.setFontWeight("bold");
        range.setFontSize(12);
        sheet.setRowHeight(r, 30);
      } else {
        // TỔNG NGÂN SÁCH row
        range.setBackground("#fef2f2");
        range.setFontColor("#b91c1c");
        range.setFontWeight("bold");
      }
    } else if (rowData[0] === "STT") {
      range.setBackground("#e2e8f0");
      range.setFontWeight("bold");
    } else if (rowData[0] !== "" && rowData[0].length <= 4) {
      // B1, C1, T1* etc.
      if (rowData[0].toString().indexOf("*") !== -1) {
         range.setBackground("#fff7ed"); // Cam nhạt cho option cắt giảm
         range.setFontColor("#c2410c");
         range.setFontWeight("bold");
      } else {
         range.setBackground("#f8fafc");
         range.setFontWeight("bold");
      }
    } else if (rowData[0] === "" && rowData[1] === "") {
      // Empty row
      range.setBackground("#ffffff");
    } else {
      range.setBackground("#ffffff");
    }
    
    // Right align numbers
    sheet.getRange(r, 4).setHorizontalAlignment("right");
  }

  sheet.setColumnWidth(1, 60);
  sheet.setColumnWidth(2, 300);
  sheet.setColumnWidth(3, 350);
  sheet.setColumnWidth(4, 150);
  
  var tableRange = sheet.getRange(3, 1, rawData.length, 4);
  tableRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
}
`;

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Khach hang/Powa/AppsScript_Du_Tru_Ngan_Sach.js', appsScriptCode, 'utf8');
console.log('AppsScript updated with split detailed options successfully!');
