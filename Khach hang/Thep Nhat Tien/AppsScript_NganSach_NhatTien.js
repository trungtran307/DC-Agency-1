/**
 * Google Apps Script - NHẬP BẢNG DỰ TOÁN NGÂN SÁCH MARKETING
 */

var rawBudgetMarkdown = `
# 💰 BẢNG DỰ TOÁN NGÂN SÁCH MARKETING
Dự án: Nhật Tiến Steel
Giai đoạn: 1 Quý (3 tháng)
Đơn vị tính: VNĐ

---

## I. TỔNG HỢP NGÂN SÁCH DỰ KIẾN (ESTIMATED BUDGET)

### 1. Chi phí Setup Khởi tạo (Chỉ thu 1 lần duy nhất)
- Thiết kế Logo và bộ nhận diện: 29.999.000 VNĐ (Phí khởi tạo 1 lần. Bao gồm quy chuẩn Logo và ấn phẩm).

### 2. Bảng Tổng Hợp Chi Phí Cố Định Theo Tháng (Fixed Cost)
- Nền tảng Digital - Quản trị Fanpage: 9.500.000 VNĐ (Phủ nội dung, duy trì uy tín)
- Nền tảng Digital - Quản trị kênh TikTok: 2.500.000 VNĐ (Tối ưu thuật toán, phân phối video ngắn)
- Nền tảng Digital - SEO Website & AIO: 20.500.000 VNĐ (SEO tìm kiếm tự nhiên & tối ưu AI)
- Sản xuất Nội dung - Sản xuất Video: 12.500.000 VNĐ (Quay dựng chuẩn chuyên gia)
- Tổng chi phí cố định: 45.000.000 VNĐ (Duy trì hàng tháng)

### 3. Chi phí Biến đổi (Variable Cost - Chạy Ads Đa kênh)
- Mức Duy trì (Cơ bản): 15.000.000 VNĐ / tháng
- Mức Bùng nổ (Phủ sóng toàn mạnh): 50.000.000 VNĐ / tháng

---

## II. TỔNG MỨC ĐẦU TƯ TÀI CHÍNH (QUÝ ĐẦU TIÊN)

### 1. Phân bổ Tổng Ngân sách (Setup + Cố định + Ads 1 tháng)
- Phương án An Toàn (Ads Tối thiểu): 89.999.000 VNĐ (Tập trung chạy túc tắc lấy Lead cơ bản)
- Phương án Bùng Nổ (Ads Tối đa): 124.999.000 VNĐ (Phủ sóng toàn Hải Phòng bằng Ads đa kênh)
- Lưu ý phụ phí: Không bao gồm phí Trade Marketing, thuê VJ, ăn ở, đi lại liên tỉnh.
`;

function createBudgetSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var briefData = parseBudgetMarkdown(rawBudgetMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "BẢNG NGÂN SÁCH DỰ KIẾN";
  var sheetName = baseName;
  var counter = 1;
  
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  
  // --- THIẾT KẾ BANNER TIÊU ĐỀ CHÍNH ---
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("BẢNG DỰ TOÁN NGÂN SÁCH MARKETING - NHẬT TIẾN STEEL");
  titleCell.setBackground("#064e3b"); // Xanh lá đậm (Màu tiền tài)
  titleCell.setFontColor("#facc15"); // Vàng Gold
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ TIÊU ĐỀ CỘT ---
  var headers = ["Hạng mục / Nhóm", "Khoản mục Đầu tư (VND)", "Ghi chú & Mục đích"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#ea580c"); // Cam đất
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 40);
  
  var data = [];
  var rowStyles = []; 
  
  var currentSec = "";
  var currentSubSec = "";
  var dataRowIdx = 4;
  
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    
    if (item.section !== currentSec) {
      currentSec = item.section;
      data.push([currentSec.toUpperCase(), "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SECTION", sec: currentSec });
      dataRowIdx++;
    }
    
    if (item.subSection && item.subSection !== currentSubSec) {
      currentSubSec = item.subSection;
      data.push(["   " + currentSubSec, "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SUBSECTION" });
      dataRowIdx++;
    }
    
    data.push(["", item.key, item.value]);
    rowStyles.push({ row: dataRowIdx, type: "DATA", idx: i, sec: currentSec });
    dataRowIdx++;
  }
  
  var numRows = data.length;
  var dataRange = sheet.getRange(4, 1, numRows, 3);
  dataRange.setValues(data);
  
  dataRange.setFontSize(10);
  dataRange.setVerticalAlignment("middle"); 
  
  for (var k = 0; k < rowStyles.length; k++) {
    var style = rowStyles[k];
    var r = style.row;
    var rowRange = sheet.getRange(r, 1, 1, 3);
    
    if (style.type === "SECTION") {
      rowRange.merge();
      if (style.sec.indexOf("TỔNG MỨC ĐẦU TƯ") !== -1) {
        rowRange.setBackground("#b91c1c"); // Đỏ đun
      } else {
        rowRange.setBackground("#1e40af"); // Xanh dương đậm
      }
      rowRange.setFontColor("#ffffff"); 
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 30); 
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#f1f5f9"); 
      rowRange.setFontColor("#1d4ed8");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(10);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 26); 
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      cellKey.setFontWeight("bold");
      
      var keyStr = String(cellKey.getValue());
      if(keyStr.indexOf('VNĐ') !== -1 || keyStr.indexOf('VND') !== -1) {
        cellKey.setFontColor("#b91c1c"); // Số tiền tô màu đỏ
        cellKey.setHorizontalAlignment("right");
      } else {
        cellKey.setFontColor("#0f172a");
        cellKey.setHorizontalAlignment("left");
      }
      
      cellValue.setFontColor("#475569");
      cellValue.setWrap(true); 
      cellValue.setHorizontalAlignment("left");
      
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#f8fafc");
      }
    }
  }
  
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  sheet.setColumnWidth(1, 280); 
  sheet.setColumnWidth(2, 280); 
  sheet.setColumnWidth(3, 600); 
  
  SpreadsheetApp.flush();
}

function parseBudgetMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    if (line.startsWith("## ")) {
      currentSection = line.replace("## ", "").trim();
      currentSubSection = "";
      continue;
    }
    
    if (line.startsWith("### ")) {
      currentSubSection = line.replace("### ", "").trim();
      continue;
    }
    
    var cleanLine = line.replace(/^[\*\-\s]+/, "").trim();
    if (cleanLine.startsWith("---") || cleanLine === "" || cleanLine.startsWith("#") || cleanLine.startsWith("Dự án") || cleanLine.startsWith("Mục tiêu") || cleanLine.startsWith("Giai đoạn") || cleanLine.startsWith("Đơn vị")) continue;
    
    var colonIdx = cleanLine.indexOf(":");
    
    if (colonIdx !== -1) {
      var rawKey = cleanLine.substring(0, colonIdx).trim();
      var rawVal = cleanLine.substring(colonIdx + 1).trim();
      
      var key = rawKey.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
      var val = rawVal.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
      
      items.push({
        section: currentSection,
        subSection: currentSubSection,
        key: key,
        value: val
      });
    }
  }
  return { items: items };
}
