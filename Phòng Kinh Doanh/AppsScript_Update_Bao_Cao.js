function chiaBaoCaoTheoNgay() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. Tự động tìm Sheet "Báo Cáo" và "Khách Hàng" hiện tại
  var reportSheet = null;
  var dataSheet = null;
  
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    var name = sheets[i].getName();
    if (name.indexOf("Báo Cáo") !== -1) reportSheet = sheets[i];
    if (name.indexOf("Khách Hàng") !== -1) dataSheet = sheets[i];
  }
  
  if (!reportSheet || !dataSheet) {
    SpreadsheetApp.getUi().alert("Không tìm thấy Sheet Báo Cáo hoặc Khách Hàng trong file này!");
    return;
  }
  
  var dName = "'" + dataSheet.getName() + "'";
  
  // Xóa nội dung Báo Cáo cũ
  reportSheet.clear();
  
  // 2. Tạo công thức COUNTIFS theo điều kiện ngày ở cột B
  // BẢNG 1: TỚI NGÀY 11/6
  var cond1 = "<=\"&DATE(2026;6;11)";
  
  var table1 = [
    ["Chỉ số (Tới ngày 11/6)", "Số lượng", "Tỉ lệ %"],
    ["Số Lượng Lead", "=COUNTIFS(" + dName + "!C3:C; \"?*\"; " + dName + "!B3:B; \"" + cond1 + "\")", "=IF($B$2=0; 0; B2/$B$2)"],
    ["Số lượng SĐT", "=COUNTIFS(" + dName + "!E3:E; \"?*\"; " + dName + "!B3:B; \"" + cond1 + "\")", "=IF($B$2=0; 0; B3/$B$2)"],
    ["Số lượng hẹn gặp", 
      "=COUNTIFS(" + dName + "!H3:H; \"Hẹn Gặp\"; " + dName + "!B3:B; \"" + cond1 + "\") + COUNTIFS(" + dName + "!H3:H; \"Proposal\"; " + dName + "!B3:B; \"" + cond1 + "\") + COUNTIFS(" + dName + "!H3:H; \"Đã Ký\"; " + dName + "!B3:B; \"" + cond1 + "\") + COUNTIFS(" + dName + "!H3:H; \"Triển Khai\"; " + dName + "!B3:B; \"" + cond1 + "\")", 
      "=IF($B$2=0; 0; B4/$B$2)"],
    ["Số lượng Proposal", 
      "=COUNTIFS(" + dName + "!H3:H; \"Proposal\"; " + dName + "!B3:B; \"" + cond1 + "\") + COUNTIFS(" + dName + "!H3:H; \"Đã Ký\"; " + dName + "!B3:B; \"" + cond1 + "\") + COUNTIFS(" + dName + "!H3:H; \"Triển Khai\"; " + dName + "!B3:B; \"" + cond1 + "\")", 
      "=IF($B$2=0; 0; B5/$B$2)"],
    ["Số lượng Hợp đồng", 
      "=COUNTIFS(" + dName + "!H3:H; \"Đã Ký\"; " + dName + "!B3:B; \"" + cond1 + "\") + COUNTIFS(" + dName + "!H3:H; \"Triển Khai\"; " + dName + "!B3:B; \"" + cond1 + "\")", 
      "=IF($B$2=0; 0; B6/$B$2)"]
  ];
  
  // BẢNG 2: TỪ NGÀY 12/6
  var cond2 = ">=\"&DATE(2026;6;12)";
  
  var table2 = [
    ["Chỉ số (Từ ngày 12/6)", "Số lượng", "Tỉ lệ %"],
    ["Số Lượng Lead", "=COUNTIFS(" + dName + "!C3:C; \"?*\"; " + dName + "!B3:B; \"" + cond2 + "\")", "=IF($F$2=0; 0; F2/$F$2)"],
    ["Số lượng SĐT", "=COUNTIFS(" + dName + "!E3:E; \"?*\"; " + dName + "!B3:B; \"" + cond2 + "\")", "=IF($F$2=0; 0; F3/$F$2)"],
    ["Số lượng hẹn gặp", 
      "=COUNTIFS(" + dName + "!H3:H; \"Hẹn Gặp\"; " + dName + "!B3:B; \"" + cond2 + "\") + COUNTIFS(" + dName + "!H3:H; \"Proposal\"; " + dName + "!B3:B; \"" + cond2 + "\") + COUNTIFS(" + dName + "!H3:H; \"Đã Ký\"; " + dName + "!B3:B; \"" + cond2 + "\") + COUNTIFS(" + dName + "!H3:H; \"Triển Khai\"; " + dName + "!B3:B; \"" + cond2 + "\")", 
      "=IF($F$2=0; 0; F4/$F$2)"],
    ["Số lượng Proposal", 
      "=COUNTIFS(" + dName + "!H3:H; \"Proposal\"; " + dName + "!B3:B; \"" + cond2 + "\") + COUNTIFS(" + dName + "!H3:H; \"Đã Ký\"; " + dName + "!B3:B; \"" + cond2 + "\") + COUNTIFS(" + dName + "!H3:H; \"Triển Khai\"; " + dName + "!B3:B; \"" + cond2 + "\")", 
      "=IF($F$2=0; 0; F5/$F$2)"],
    ["Số lượng Hợp đồng", 
      "=COUNTIFS(" + dName + "!H3:H; \"Đã Ký\"; " + dName + "!B3:B; \"" + cond2 + "\") + COUNTIFS(" + dName + "!H3:H; \"Triển Khai\"; " + dName + "!B3:B; \"" + cond2 + "\")", 
      "=IF($F$2=0; 0; F6/$F$2)"]
  ];
  
  // 3. Ghi 2 bảng vào Sheet Báo Cáo
  reportSheet.getRange(1, 1, 6, 3).setValues(table1);
  reportSheet.getRange(1, 5, 6, 3).setValues(table2);
  
  // 4. Định dạng trang trí
  var r1 = reportSheet.getRange(1, 1, 6, 3);
  r1.setBackground('#f3f3f3');
  r1.setBorder(true, true, true, true, false, true, '#cccccc', SpreadsheetApp.BorderStyle.SOLID);
  reportSheet.getRange(1, 1, 6, 1).setFontWeight('bold'); 
  reportSheet.getRange(1, 2, 6, 2).setHorizontalAlignment('center'); 
  reportSheet.setColumnWidth(1, 200);
  reportSheet.setColumnWidth(2, 100);
  reportSheet.setColumnWidth(3, 100);
  reportSheet.getRange(2, 3, 5, 1).setNumberFormat('0.00%');
  
  var r2 = reportSheet.getRange(1, 5, 6, 3);
  r2.setBackground('#e8f4f8');
  r2.setBorder(true, true, true, true, false, true, '#cccccc', SpreadsheetApp.BorderStyle.SOLID);
  reportSheet.getRange(1, 5, 6, 1).setFontWeight('bold'); 
  reportSheet.getRange(1, 6, 6, 2).setHorizontalAlignment('center'); 
  reportSheet.setColumnWidth(5, 200);
  reportSheet.setColumnWidth(6, 100);
  reportSheet.setColumnWidth(7, 100);
  reportSheet.getRange(2, 7, 5, 1).setNumberFormat('0.00%');
  
  SpreadsheetApp.getUi().alert("Hoàn tất chia đôi Báo Cáo dựa trên cột Ngày (Cột B) của Sheet Khách Hàng!");
}
