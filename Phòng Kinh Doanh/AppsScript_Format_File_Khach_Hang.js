/**
 * Hàm này đọc dữ liệu từ Sheet Khách Hàng đang mở (Active Sheet) 
 * và tự động tạo ra một Sheet "Báo Cáo" chia làm 3 bảng.
 * Không nhúng chuỗi CSV để tránh lỗi "INTERNAL reading from storage".
 */
function taoBaoCaoMoi() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var dataSheet = ss.getActiveSheet();
  var dataSheetName = dataSheet.getName();
  
  if (dataSheetName.indexOf("Báo Cáo") !== -1) {
    SpreadsheetApp.getUi().alert("Vui lòng mở Sheet chứa dữ liệu Khách Hàng, không chạy khi đang mở Sheet Báo Cáo!");
    return;
  }
  
  var timeString = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "dd/MM HH:mm:ss");
  var reportSheetName = "Báo Cáo 3 Bảng - " + timeString;
  
  try {
    var reportSheet = ss.insertSheet(reportSheetName);
  var dName = "'" + dataSheetName + "'"; 
  
  // Hàm tạo chuỗi điều kiện mảng
  function buildCond(condStr) {
    if (!condStr) return "";
    return "; " + dName + "!A3:A; \"" + condStr + "\"";
  }
  // Hàm hỗ trợ đếm
  function formulaCount(col, val, cond1, cond2) {
    var c = "COUNTIFS(" + dName + "!" + col + "3:" + col + "; \"" + val + "\"";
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
      ["Số Lượng Lead", "=" + formulaCount("C", "?*", cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "2/" + totalCell + ")"],
      ["Số lượng SĐT (Tổng)", "=" + formulaCount("E", "?*", cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "3/" + totalCell + ")"],
      ["- SĐT Khách cho", "=" + formulaCount("F", "*Khách cho*", cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "4/" + totalCell + ")"],
      ["- SĐT Check Tool", "=" + formulaCount("F", "*Check tool*", cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "5/" + totalCell + ")"],
      ["Số lượng Hẹn Gặp", "=" + formulaMeet(cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "6/" + totalCell + ")"],
      ["Số lượng Proposal", "=" + formulaProp(cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "7/" + totalCell + ")"],
      ["Số lượng Hợp đồng", "=" + formulaContract(cond1, cond2), "=IF(" + totalCell + "=0; 0; " + totalColChar + "8/" + totalCell + ")"]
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
  
  try {
    SpreadsheetApp.getUi().alert("Thành công! Đã tạo Sheet Báo Cáo gồm 3 bảng.");
  } catch(e) {}
  Logger.log("ĐÃ XONG");
  
  } catch(err) {
    try {
      SpreadsheetApp.getUi().alert("Lỗi thực thi: " + err.message);
    } catch(e) {
      Logger.log("Lỗi thực thi: " + err.message);
    }
  }
}
