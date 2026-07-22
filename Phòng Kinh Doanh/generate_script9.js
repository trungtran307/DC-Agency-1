const fs = require('fs');

const csvPath = 'g:/Antigravity/Agent 6.0 By Duy Linh/Phòng Kinh Doanh/Tai lieu/Bảng theo dõi khách hàng - Khách Hàng - 26_06 15_12.csv';
const scriptPath = 'g:/Antigravity/Agent 6.0 By Duy Linh/Phòng Kinh Doanh/AppsScript_Format_File_Khach_Hang.js';

const csvContent = fs.readFileSync(csvPath, 'utf8');
const escapedCsvContent = csvContent.replace(/`/g, '\\`').replace(/\$/g, '\\$');

const jsContent = `/**
 * Chạy hàm này để tạo ra 2 Sheet mới: 1 Sheet Khách Hàng và 1 Sheet Báo Cáo.
 * Code được nâng cấp để vẽ 3 bảng Báo Cáo song song (Tổng, Tập 1-90, Tập 91+)
 * và bổ sung các chỉ số SĐT (Khách cho, Tool).
 */
function taoSheetKhachHangMoi() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var csvString = \`${escapedCsvContent}\`;
  
  var data = Utilities.parseCsv(csvString);
  if (!data || data.length < 2) {
    SpreadsheetApp.getUi().alert("Không có đủ dữ liệu trong tệp CSV.");
    return;
  }
  
  var timeString = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "dd/MM HH:mm");
  var dataSheetName = "Khách Hàng - " + timeString;
  var reportSheetName = "Báo Cáo - " + timeString;
  
  // ==========================================
  // 1. TẠO SHEET KHÁCH HÀNG
  // ==========================================
  var sheet = ss.insertSheet(dataSheetName);
  var customerData = data.slice(0);
  var rows = customerData.length;
  var cols = customerData[0].length; // Sẽ là 14 cột
  
  sheet.getRange(1, 1, rows, cols).setValues(customerData);
  
  // Ép kiểu hiển thị Date cho cột Ngày (Cột B), dữ liệu từ dòng 3
  if (rows > 2) {
    var dateRange = sheet.getRange(3, 2, rows - 2, 1);
    dateRange.setNumberFormat("dd/MM/yyyy");
  }
  
  // Định dạng Header 
  sheet.getRange("K1:M1").merge(); 
  var columnsToMerge = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14];
  for (var i = 0; i < columnsToMerge.length; i++) {
    sheet.getRange(1, columnsToMerge[i], 2, 1).merge();
  }
  
  var headerRange = sheet.getRange(1, 1, 2, cols);
  headerRange.setBackground('#1155cc');
  headerRange.setFontColor('#ffffff');
  headerRange.setFontWeight('bold');
  headerRange.setHorizontalAlignment('center');
  headerRange.setVerticalAlignment('middle');
  headerRange.setBorder(true, true, true, true, true, true, '#000000', SpreadsheetApp.BorderStyle.SOLID);
  
  sheet.setFrozenRows(2);
  sheet.setFrozenColumns(3); 
  
  if (rows > 2) {
    var maxDataRows = rows - 2;
    var dataRange = sheet.getRange(3, 1, maxDataRows, cols);
    
    dataRange.setVerticalAlignment('top');
    dataRange.setBorder(true, true, true, true, true, true, '#cccccc', SpreadsheetApp.BorderStyle.SOLID);
    dataRange.setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);
    
    sheet.setColumnWidth(1, 50);  // STT
    sheet.setColumnWidth(2, 90);  // Ngày
    sheet.setColumnWidth(3, 200); // Tên KH
    sheet.setColumnWidth(4, 120); // Link FB
    sheet.setColumnWidth(5, 120); // SĐT
    sheet.setColumnWidth(6, 120); // Nguồn SĐT
    sheet.setColumnWidth(7, 180); // Ngành nghề
    sheet.setColumnWidth(8, 200); // Địa chỉ
    sheet.setColumnWidth(9, 150); // Tình trạng
    sheet.setColumnWidth(10, 200); // Cần làm
    sheet.setColumnWidth(11, 300); // CSL1
    sheet.setColumnWidth(12, 300); // CSL2
    sheet.setColumnWidth(13, 300); // CSL3
    sheet.setColumnWidth(14, 250); // Note
    
    var bands = dataRange.getBandings();
    if (bands.length > 0) bands[0].remove();
    dataRange.applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, false, false);
    
    var phoneRange = sheet.getRange(3, 5, maxDataRows, 1);
    phoneRange.setNumberFormat('@'); 
    var phoneData = phoneRange.getValues();
    for (var r = 0; r < phoneData.length; r++) {
      var phone = phoneData[r][0].toString().trim();
      if (phone !== "" && phone.length === 9 && !phone.startsWith("0")) {
        phoneData[r][0] = "0" + phone;
      }
    }
    phoneRange.setValues(phoneData);
    
    var linkRange = sheet.getRange(3, 4, maxDataRows, 1);
    var linkData = linkRange.getValues();
    for (var r = 0; r < linkData.length; r++) {
      var url = linkData[r][0].toString().trim();
      if (url.startsWith("http")) {
        linkData[r][0] = '=HYPERLINK("' + url + '"; "Link FB")';
      }
    }
    linkRange.setValues(linkData);
    
    var statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList([
        "Chưa liên hệ", "Gọi tư vấn", "Hẹn Gặp", "Proposal", 
        "Triển Khai", "Đã Ký", "Chăm sóc từ xa", "Không Hợp Tác", 
        "Không Nhu Cầu", "Sai số", "Không bắt máy", "Thuê bao"
      ], true).setAllowInvalid(true).build();
    sheet.getRange(3, 9, maxDataRows, 1).setDataValidation(statusRule);
    
    var todoRule = SpreadsheetApp.newDataValidation()
      .requireValueInList([
        "Cần gọi lại", "Cần hẹn gặp", "Cần làm Proposal", 
        "Cần hẹn trả Proposal", "Đang đàm phán hợp đồng"
      ], true).setAllowInvalid(true).build();
    sheet.getRange(3, 10, maxDataRows, 1).setDataValidation(todoRule);
    
    var rules = sheet.getConditionalFormatRules();
    
    var statusRange = sheet.getRange(3, 9, maxDataRows, 1);
    var statusColorMap = [
      { text: "Đã Ký", color: "#b7e1cd" }, 
      { text: "Triển Khai", color: "#b7e1cd" }, 
      { text: "Hẹn Gặp", color: "#fce8b2" }, 
      { text: "Proposal", color: "#fce8b2" }, 
      { text: "Chưa liên hệ", color: "#c9daf8" }, 
      { text: "Gọi tư vấn", color: "#c9daf8" }, 
      { text: "Chăm sóc từ xa", color: "#d9d2e9" }, 
      { text: "Không Nhu Cầu", color: "#f4cccc" }, 
      { text: "Không Hợp Tác", color: "#f4cccc" }, 
      { text: "Sai số", color: "#efefef" }, 
      { text: "Không bắt máy", color: "#efefef" }, 
      { text: "Thuê bao", color: "#efefef" } 
    ];
    for (var i = 0; i < statusColorMap.length; i++) {
      rules.push(SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(statusColorMap[i].text).setBackground(statusColorMap[i].color).setRanges([statusRange]).build());
    }
    
    var todoRange = sheet.getRange(3, 10, maxDataRows, 1);
    var todoColorMap = [
      { text: "Cần gọi lại", color: "#ffe599" }, 
      { text: "Cần hẹn gặp", color: "#f9cb9c" }, 
      { text: "Cần làm Proposal", color: "#cfe2f3" }, 
      { text: "Cần hẹn trả Proposal", color: "#9fc5e8" }, 
      { text: "Đang đàm phán hợp đồng", color: "#ead1dc" } 
    ];
    for (var j = 0; j < todoColorMap.length; j++) {
      rules.push(SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(todoColorMap[j].text).setBackground(todoColorMap[j].color).setRanges([todoRange]).build());
    }
    sheet.setConditionalFormatRules(rules);
  }
  
  // ==========================================
  // 2. TẠO SHEET BÁO CÁO (3 BẢNG THEO STT)
  // ==========================================
  var reportSheet = ss.insertSheet(reportSheetName);
  var dName = "'" + dataSheetName + "'"; 
  
  // Hàm tạo chuỗi điều kiện mảng
  function buildCond(condStr) {
    if (!condStr) return "";
    return "; " + dName + "!A3:A; \\"" + condStr + "\\"";
  }
  // Hàm hỗ trợ đếm
  function formulaCount(col, val, cond1, cond2) {
    var c = "=COUNTIFS(" + dName + "!" + col + "3:" + col + "; \\"" + val + "\\"";
    if (cond1) c += buildCond(cond1);
    if (cond2) c += buildCond(cond2);
    c += ")";
    return c;
  }
  function formulaMeet(cond1, cond2) {
    return formulaCount("I", "Hẹn Gặp", cond1, cond2) + " + " + 
           formulaCount("I", "Proposal", cond1, cond2) + " + " + 
           formulaCount("I", "Đã Ký", cond1, cond2) + " + " + 
           formulaCount("I", "Triển Khai", cond1, cond2);
  }
  function formulaProp(cond1, cond2) {
    return formulaCount("I", "Proposal", cond1, cond2) + " + " + 
           formulaCount("I", "Đã Ký", cond1, cond2) + " + " + 
           formulaCount("I", "Triển Khai", cond1, cond2);
  }
  function formulaContract(cond1, cond2) {
    return formulaCount("I", "Đã Ký", cond1, cond2) + " + " + 
           formulaCount("I", "Triển Khai", cond1, cond2);
  }
  
  function getTableData(title, cond1, cond2, totalRowIdx, totalColChar) {
    var totalCell = "$" + totalColChar + "$" + totalRowIdx;
    return [
      [title, "Số lượng", "Tỉ lệ %"],
      ["Số Lượng Lead", formulaCount("C", "?*", cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "2/" + totalCell + ")"],
      ["Số lượng SĐT (Tổng)", formulaCount("E", "?*", cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "3/" + totalCell + ")"],
      ["- SĐT Khách cho", formulaCount("F", "*Khách cho*", cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "4/" + totalCell + ")"],
      ["- SĐT Check Tool", formulaCount("F", "*Check tool*", cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "5/" + totalCell + ")"],
      ["Số lượng Hẹn Gặp", formulaMeet(cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "6/" + totalCell + ")"],
      ["Số lượng Proposal", formulaProp(cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "7/" + totalCell + ")"],
      ["Số lượng Hợp đồng", formulaContract(cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "8/" + totalCell + ")"]
    ];
  }
  
  // BẢNG 1: TỔNG QUAN (A1:C8) - Cột tham chiếu tính % là B
  var table1 = getTableData("BÁO CÁO TỔNG QUAN", null, null, 2, "B");
  // BẢNG 2: TẬP 1-90 (E1:G8) - Cột tham chiếu tính % là F
  var table2 = getTableData("TẬP KHÁCH TỪ 1 - 90", "<=90", ">0", 2, "F");
  // BẢNG 3: TẬP 91+ (I1:K8) - Cột tham chiếu tính % là J
  var table3 = getTableData("TẬP KHÁCH TỪ 91 TRỞ ĐI", ">=91", null, 2, "J");
  
  // Ghi bảng
  reportSheet.getRange(1, 1, 8, 3).setValues(table1);
  reportSheet.getRange(1, 5, 8, 3).setValues(table2);
  reportSheet.getRange(1, 9, 8, 3).setValues(table3);
  
  // Function tô màu định dạng
  function formatTable(startCol, bgColor) {
    var r = reportSheet.getRange(1, startCol, 8, 3);
    r.setBackground(bgColor);
    r.setBorder(true, true, true, true, false, true, '#cccccc', SpreadsheetApp.BorderStyle.SOLID);
    reportSheet.getRange(1, startCol, 8, 1).setFontWeight('bold'); 
    reportSheet.getRange(1, startCol+1, 8, 2).setHorizontalAlignment('center'); 
    reportSheet.setColumnWidth(startCol, 220);
    reportSheet.setColumnWidth(startCol+1, 100);
    reportSheet.setColumnWidth(startCol+2, 100);
    reportSheet.getRange(2, startCol+2, 7, 1).setNumberFormat('0.00%');
  }
  
  formatTable(1, '#f3f3f3'); // Bảng tổng (Xám nhạt)
  formatTable(5, '#fce8b2'); // Bảng 1-90 (Vàng nhạt)
  formatTable(9, '#d9ead3'); // Bảng 91+ (Xanh lá nhạt)
  
  // Cột khoảng trắng (D và H)
  reportSheet.setColumnWidth(4, 30);
  reportSheet.setColumnWidth(8, 30);
  
  SpreadsheetApp.getUi().alert("Thành công! Đã xử lý phân tích và tạo 3 bảng báo cáo với các chỉ số SĐT chi tiết.");
  Logger.log("ĐÃ XONG");
}
`;

fs.writeFileSync(scriptPath, jsContent);
console.log('Script generate_script9.js executed successfully to create Apps Script!');
