/**
 * Google Apps Script - NHẬP BẢNG DỰ TOÁN NGÂN SÁCH LẦN 2
 */

var rawBudgetMarkdownDeBai2 = `
# 💰 BẢNG DỰ TOÁN NGÂN SÁCH (ĐỀ BÀI 2 - PERFORMANCE ADS)
Dự án: Nhật Tiến Steel
Giai đoạn: 1 Quý (3 tháng)
Đơn vị tính: VNĐ

---

## I. TỔNG HỢP NGÂN SÁCH DỰ KIẾN (ESTIMATED BUDGET)

### 1. Chi phí Setup Khởi tạo (Chỉ thu 1 lần duy nhất)
- Thiết kế Logo và bộ nhận diện: 29.999.000 VNĐ (Phí khởi tạo 1 lần. Bao gồm quy chuẩn Logo và ấn phẩm nhận diện thương hiệu).

### 2. Bảng Tổng Hợp Chi Phí Cố Định Theo Tháng (Fixed Cost)
- Quản trị Fanpage Vệ Tinh: 9.500.000 VNĐ (Quản trị hệ thống 3 Fanpage vệ tinh, phủ nội dung, setup Chatbot báo giá)
- Sản xuất Video Thực Chiến: 12.500.000 VNĐ (Quay dựng hiện trường, edit chuẩn định dạng Video Ads/Reels/Shorts)
- Tổng chi phí cố định: 22.000.000 VNĐ (Duy trì hàng tháng)

### 3. Chi phí Biến đổi (Variable Cost - Ngân sách Chạy Ads)
- Ngân sách Ads An Toàn: 10.000.000 VNĐ / tháng (Tập trung chạy túc tắc test tệp để gom Custom Audience)
- Ngân sách Ads Bùng Nổ: 20.000.000 VNĐ / tháng (Dồn ngân sách vít số khi đã tìm ra Content Win)

---

## II. TỔNG MỨC ĐẦU TƯ TÀI CHÍNH (QUÝ ĐẦU TIÊN)

### 1. Phân bổ Tổng Ngân sách (Cố định + Ads 1 tháng - Không tính Phí Setup Nhận diện)
- Phương án Cơ Bản: 32.000.000 VNĐ (Phí Cố định 22tr + Ads Cơ bản 10tr)
- Phương án Bùng Nổ: 42.000.000 VNĐ (Phí Cố định 22tr + Ads Bùng nổ 20tr)
- Lưu ý phụ phí: Không bao gồm phí mua công cụ, quà tặng minigame, ăn ở, đi lại liên tỉnh cho ekip quay.
`;

function createBudgetDeBai2Sheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var parsed = parseBudgetMarkdown(rawBudgetMarkdownDeBai2);
  var items = parsed.items;
  
  if (items.length === 0) return;
  
  var baseName = "NGÂN SÁCH LẦN 2";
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
  
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("💰 BẢNG DỰ TOÁN NGÂN SÁCH (ĐỀ BÀI 2 - PERFORMANCE)");
  titleCell.setBackground("#1e3a8a");
  titleCell.setFontColor("#facc15");
  titleCell.setFontSize(16);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  var headers = ["Hạng mục Đầu tư", "Chi phí (VNĐ)", "Ghi chú & Giải trình"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#ea580c");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(12);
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
      rowStyles.push({ row: dataRowIdx, type: "SECTION" });
      dataRowIdx++;
    }
    if (item.subSection && item.subSection !== currentSubSec) {
      currentSubSec = item.subSection;
      data.push(["   " + currentSubSec, "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SUBSECTION" });
      dataRowIdx++;
    }
    data.push(["", item.key, item.value]);
    rowStyles.push({ row: dataRowIdx, type: "DATA", isTotal: item.isTotal });
    dataRowIdx++;
  }
  
  var numRows = data.length;
  var dataRange = sheet.getRange(4, 1, numRows, 3);
  dataRange.setValues(data);
  dataRange.setFontSize(11);
  dataRange.setVerticalAlignment("middle"); 
  
  for (var k = 0; k < rowStyles.length; k++) {
    var style = rowStyles[k];
    var r = style.row;
    var rowRange = sheet.getRange(r, 1, 1, 3);
    
    if (style.type === "SECTION") {
      rowRange.merge();
      rowRange.setBackground("#172554");
      rowRange.setFontColor("#ffffff"); 
      rowRange.setFontWeight("bold");
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 35);
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#fef08a");
      rowRange.setFontColor("#b45309");
      rowRange.setFontWeight("bold");
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 30);
    } 
    else {
      var cellName = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      var nameText = cellName.getValue();
      var split = extractMoney(nameText);
      cellName.setValue("• " + split.name);
      sheet.getRange(r, 2).setFontColor("#0f172a");
      sheet.getRange(r, 2).setWrap(true);
      
      if (split.money !== "") {
         cellValue.setValue(split.money);
         cellValue.setFontWeight("bold");
         cellValue.setFontColor("#b91c1c");
         cellValue.setHorizontalAlignment("center");
      }
      
      var noteCell = sheet.getRange(r, 4);
      noteCell.setValue(split.note);
      noteCell.setFontStyle("italic");
      noteCell.setFontColor("#475569");
      noteCell.setWrap(true);
      
      if (style.isTotal) {
         rowRange.setBackground("#ffe4e6");
         cellName.setFontWeight("bold");
      }
    }
  }
  
  var titleNoteRange = sheet.getRange("C3:D3");
  titleNoteRange.setValues([["Chi phí (VNĐ)", "Ghi chú & Giải trình"]]);
  titleNoteRange.setBackground("#ea580c");
  titleNoteRange.setFontColor("#ffffff");
  titleNoteRange.setFontWeight("bold");
  titleNoteRange.setHorizontalAlignment("center");
  titleNoteRange.setVerticalAlignment("middle");
  
  var tableRange = sheet.getRange(3, 1, numRows + 1, 4);
  tableRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  sheet.setColumnWidth(1, 40); 
  sheet.setColumnWidth(2, 350); 
  sheet.setColumnWidth(3, 200); 
  sheet.setColumnWidth(4, 450); 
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
    if (line.startsWith("- ")) {
      var content = line.replace("- ", "").trim();
      var isTotal = content.toLowerCase().indexOf("tổng") !== -1 || content.toLowerCase().indexOf("phương án") !== -1;
      items.push({
        section: currentSection,
        subSection: currentSubSection,
        key: content,
        value: "",
        isTotal: isTotal
      });
    }
  }
  return { items: items };
}

function extractMoney(text) {
  var note = "";
  var name = text;
  var money = "";
  
  var noteMatch = text.match(/\((.*?)\)/);
  if (noteMatch) {
    note = noteMatch[1];
    name = text.replace(noteMatch[0], "").trim();
  }
  
  var moneyMatch = name.match(/:\s*([0-9.,]+.*)/);
  if (moneyMatch) {
    money = moneyMatch[1].trim();
    name = name.replace(moneyMatch[0], "").trim();
  }
  return { name: name, money: money, note: note };
}
