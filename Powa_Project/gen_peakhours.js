const fs = require('fs');

const data = fs.readFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Danh_Sach_Chi_Tiet.md', 'utf8');
const shops = [];
const shopBlocks = data.split(/\*\*(\d+\.\s+.*?)\*\*/g);

for (let i = 1; i < shopBlocks.length; i += 2) {
    const shopName = shopBlocks[i].trim();
    const shopDetails = shopBlocks[i+1];
    
    const domainMatch = shopDetails.match(/- \*\*Lĩnh vực:\*\* (.*)/);
    const domain = domainMatch ? domainMatch[1].trim() : "";
    
    shops.push({ name: shopName, domain: domain });
}

const categories = {
    "Nhóm 1: Sáng & Đi làm (06h00 - 09h00)": [],
    "Nhóm 2: Trưa (11h00 - 13h30)": [],
    "Nhóm 3: Chiều & Tan tầm (16h00 - 18h30)": [],
    "Nhóm 4: Tối & Mua sắm (19h00 - 22h00)": [],
    "Nhóm 5: Đêm Khuya (Sau 22h00)": [],
    "Nhóm 6: Giờ Hành Chính & Cả Ngày": []
};

function categorize(shop) {
    let domain = shop.domain.toLowerCase();
    let name = shop.name.toLowerCase();
    let text = domain + " " + name;

    // Đêm Khuya
    if (text.match(/xuyên đêm|pub|bar|nhậu đêm|chuyên đêm/)) {
        return "Nhóm 5: Đêm Khuya (Sau 22h00)";
    }
    
    // Tối & Mua sắm
    if (text.match(/thời trang|quần áo|giày|túi|kính|trang sức|lẩu|nướng|nhậu|bia hơi|ốc|cafe|cà phê|trà cúc/)) {
        if (!text.match(/ăn vặt|chè/)) { 
            return "Nhóm 4: Tối & Mua sắm (19h00 - 22h00)";
        }
    }
    
    // Chiều Tan tầm
    if (text.match(/kem|mixue|trà sữa|sinh tố|nước ép|chè|ăn vặt|chả mực|trái cây|hoa quả|thịt|circle k|tiện lợi/)) {
        return "Nhóm 3: Chiều & Tan tầm (16h00 - 18h30)";
    }
    
    // Sáng & Đi làm
    if (text.match(/bánh mỳ|bánh mì|cháo|xôi/)) {
        return "Nhóm 1: Sáng & Đi làm (06h00 - 09h00)";
    }
    
    // Trưa
    if (text.match(/cơm|bún|phở|mỳ|hủ tiếu|vằn thắn|bít tết/)) {
        if (text.match(/cơm|bít tết/)) return "Nhóm 2: Trưa (11h00 - 13h30)";
        return "Nhóm 1: Sáng & Đi làm (06h00 - 09h00)"; 
    }
    
    // Hành chính & Cả ngày
    if (text.match(/spa|thẩm mỹ|hair|nail|y tế|phòng khám|bệnh viện|nhà thuốc|ngân hàng|sửa chữa|điện thoại|laptop|nội thất|khách sạn|luật|pháp lý|in ấn/)) {
        return "Nhóm 6: Giờ Hành Chính & Cả Ngày";
    }
    
    return "Nhóm 6: Giờ Hành Chính & Cả Ngày";
}

shops.forEach(s => {
    let cat = categorize(s);
    categories[cat].push(s);
});

// CREATE MARKDOWN
let md = "# ⏰ Thống Kê Phân Nhóm Theo Khung Giờ Khách Đông\n\n";
md += `Dựa trên mô hình kinh doanh của ${shops.length} cơ sở trên phố Lê Lợi, dưới đây là bảng dự báo và phân nhóm theo "Peak Hours" (thời gian lưu lượng khách hàng cao nhất trong ngày):\n\n`;

md += "| Khung Giờ Đỉnh Điểm | Điển Hình | Số lượng | Tỷ lệ |\n";
md += "| --- | --- | :---: | :---: |\n";

let summaryValues = [["Khung Giờ Đỉnh Điểm", "Điển Hình", "Số lượng", "Tỷ lệ"]];
let listValues = [];

Object.entries(categories).forEach(([cat, list]) => {
    let percent = ((list.length / shops.length) * 100).toFixed(1) + "%";
    
    let typical = "";
    if (cat.includes("Nhóm 1")) typical = "Ăn sáng nhanh, Bánh mì, Cháo...";
    if (cat.includes("Nhóm 2")) typical = "Cơm, Ăn trưa văn phòng...";
    if (cat.includes("Nhóm 3")) typical = "Trà sữa, Ăn vặt, Tạp hóa, Tiện lợi...";
    if (cat.includes("Nhóm 4")) typical = "Thời trang, Lẩu nướng, Cafe, Bia...";
    if (cat.includes("Nhóm 5")) typical = "Nhậu đêm, Pub, 24/7...";
    if (cat.includes("Nhóm 6")) typical = "Y tế, Ngân hàng, Sửa chữa, Dịch vụ...";

    let nameMatch = cat.match(/^(.*?): (.*?)$/);
    let name = nameMatch ? nameMatch[2].trim() : cat;
    
    md += `| **${name}** | *${typical}* | ${list.length} | ${percent} |\n`;
    summaryValues.push([name, typical, list.length.toString(), percent]);
    
    listValues.push([name, ""]);
    list.forEach(s => {
        listValues.push(["", s.name]);
    });
});
summaryValues.push(["Tổng Cộng", "", shops.length.toString(), "100%"]);
md += `| **Tổng Cộng** | | **${shops.length}** | **100%** |\n\n`;

md += "---\n\n## 📋 Chi tiết các cơ sở theo khung giờ\n\n";

Object.entries(categories).forEach(([cat, list]) => {
    let nameMatch = cat.match(/^(.*?): (.*?)$/);
    let name = nameMatch ? nameMatch[2].trim() : cat;
    md += `### 🕘 ${name} (${list.length} cơ sở)\n`;
    list.forEach(s => {
        md += `- ${s.name}\n`;
    });
    md += "\n";
});

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Thong_Ke_Khung_Gio_Peak.md', md);

// CREATE APPS SCRIPT
const scriptCode = `// ==========================================
// CODE APPS SCRIPT IMPORT THỐNG KÊ KHUNG GIỜ KHÁCH ĐÔNG
// ==========================================

function importPeakHoursShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  let sheetName = "Thống Kê Khung Giờ";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Thống Kê Khung Giờ " + count;
    count++;
  }
  const sheet = spreadsheet.insertSheet(sheetName);
  
  const summaryValues = ${JSON.stringify(summaryValues, null, 2)};
  const listValues = ${JSON.stringify(listValues, null, 2)};
  
  // Write Summary Table
  if (summaryValues.length > 0) {
    sheet.getRange(1, 1, 1, 1).setValue("BẢNG TÓM TẮT").setFontWeight("bold").setFontSize(14);
    const sumRange = sheet.getRange(2, 1, summaryValues.length, 4);
    sumRange.setValues(summaryValues);
    sheet.getRange(2, 1, 1, 4).setFontWeight("bold").setBackground("#e6f2ff").setHorizontalAlignment("center");
    sheet.getRange(summaryValues.length + 1, 1, 1, 4).setFontWeight("bold").setBackground("#fff2cc");
    sheet.getRange(3, 3, summaryValues.length - 1, 2).setHorizontalAlignment("center");
  }
  
  // Write Details List
  if (listValues.length > 0) {
    let startRow = summaryValues.length + 4;
    sheet.getRange(startRow, 1, 1, 1).setValue("DANH SÁCH CHI TIẾT THEO KHUNG GIỜ").setFontWeight("bold").setFontSize(14);
    
    const headerRow = startRow + 1;
    sheet.getRange(headerRow, 1, 1, 2).setValues([["Khung Giờ Đỉnh Điểm", "Cửa Hàng"]]);
    sheet.getRange(headerRow, 1, 1, 2).setFontWeight("bold").setBackground("#e2efda");
    
    const listRange = sheet.getRange(headerRow + 1, 1, listValues.length, 2);
    listRange.setValues(listValues);
    
    for (let i = 0; i < listValues.length; i++) {
      if (listValues[i][0] !== "") {
        sheet.getRange(headerRow + 1 + i, 1, 1, 2).setFontWeight("bold").setBackground("#f8cbad");
      }
    }
    
    sheet.getRange(headerRow + 1, 1, listValues.length, 2).setWrap(true);
  }
  
  sheet.setColumnWidth(1, 250);
  sheet.setColumnWidth(2, 350);
  sheet.setColumnWidth(3, 100);
  sheet.setColumnWidth(4, 100);
}
`;

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Import_KhungGio_Shops.gs', scriptCode, 'utf8');
console.log('Done generating Khung Giờ!');
