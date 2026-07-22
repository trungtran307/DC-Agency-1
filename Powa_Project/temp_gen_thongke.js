const fs = require('fs');

const mdContent = fs.readFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Thong_Ke_Nganh_Nghe.md', 'utf8');
const lines = mdContent.split('\n');

let inTable = false;
let summaryValues = [];
let currentGroup = "";
let listValues = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;
  
  if (line.startsWith("| Nhóm ngành nghề")) {
    inTable = true;
    summaryValues.push(["Nhóm ngành nghề", "Số lượng", "Tỷ lệ"]);
    continue;
  }
  if (inTable && line.startsWith("| ---")) continue;
  if (inTable && line.startsWith("|")) {
    const parts = line.split("|").map(p => p.trim().replace(/\*\*/g, ""));
    if (parts.length >= 4) {
      summaryValues.push([parts[1], parts[2], parts[3]]);
    }
    if (line.includes("Tổng Cộng")) {
      inTable = false;
    }
    continue;
  }
  
  if (line.startsWith("### 🛒")) {
    currentGroup = line.replace("### 🛒", "").trim();
    listValues.push([currentGroup, ""]);
    continue;
  }
  if (line.startsWith("- ") && currentGroup) {
    let shopInfo = line.replace("- ", "").trim();
    listValues.push(["", shopInfo]);
  }
}

const scriptCode = `// ==========================================
// CODE APPS SCRIPT IMPORT THỐNG KÊ NGÀNH NGHỀ
// ==========================================

function importThongKeShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  let sheetName = "Thống Kê Ngành Nghề";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Thống Kê Ngành Nghề " + count;
    count++;
  }
  const sheet = spreadsheet.insertSheet(sheetName);
  
  const summaryValues = ${JSON.stringify(summaryValues, null, 2)};
  
  const listValues = ${JSON.stringify(listValues, null, 2)};
  
  // Write Summary Table
  if (summaryValues.length > 0) {
    sheet.getRange(1, 1, 1, 1).setValue("BẢNG TÓM TẮT").setFontWeight("bold").setFontSize(14);
    const sumRange = sheet.getRange(2, 1, summaryValues.length, 3);
    sumRange.setValues(summaryValues);
    sheet.getRange(2, 1, 1, 3).setFontWeight("bold").setBackground("#e6f2ff").setHorizontalAlignment("center");
    sheet.getRange(summaryValues.length + 1, 1, 1, 3).setFontWeight("bold").setBackground("#fff2cc");
    sheet.getRange(3, 2, summaryValues.length - 1, 2).setHorizontalAlignment("center");
  }
  
  // Write Details List
  if (listValues.length > 0) {
    let startRow = summaryValues.length + 4;
    sheet.getRange(startRow, 1, 1, 1).setValue("DANH SÁCH CHI TIẾT THEO NGÀNH").setFontWeight("bold").setFontSize(14);
    
    const headerRow = startRow + 1;
    sheet.getRange(headerRow, 1, 1, 2).setValues([["Nhóm Ngành Nghề", "Cửa Hàng"]]);
    sheet.getRange(headerRow, 1, 1, 2).setFontWeight("bold").setBackground("#e2efda");
    
    const listRange = sheet.getRange(headerRow + 1, 1, listValues.length, 2);
    listRange.setValues(listValues);
    
    // Format groups
    for (let i = 0; i < listValues.length; i++) {
      if (listValues[i][0] !== "") {
        sheet.getRange(headerRow + 1 + i, 1, 1, 2).setFontWeight("bold").setBackground("#f8cbad");
      }
    }
    
    sheet.getRange(headerRow + 1, 1, listValues.length, 2).setWrap(true);
  }
  
  sheet.setColumnWidth(1, 350);
  sheet.setColumnWidth(2, 400);
  sheet.setColumnWidth(3, 100);
}
`;

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Import_ThongKe_Shops.gs', scriptCode, 'utf8');
console.log('Done generating Stats Apps Script!');
