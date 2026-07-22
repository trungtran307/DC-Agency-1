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
    "Nhóm 1: Siêu Tốc & Mang Đi (Dưới 15 phút)": [],
    "Nhóm 2: Nhanh Chóng & Cơ Bản (15 - 45 phút)": [],
    "Nhóm 3: Thư Giãn & Trải Nghiệm (1 - 2 tiếng)": [],
    "Nhóm 4: Lưu Trú & Kéo Dài (Trên 2 tiếng)": []
};

function categorize(shop) {
    let domain = shop.domain.toLowerCase();
    let name = shop.name.toLowerCase();
    let text = domain + " " + name;

    if (text.match(/nhậu|bia hơi|pub|bar|xuyên đêm|khách sạn|hotel|lưu trú/)) {
        return "Nhóm 4: Lưu Trú & Kéo Dài (Trên 2 tiếng)";
    }
    if (text.match(/lẩu|nướng|buffet|cafe|cà phê|trà cúc|spa|hair|salon|thẩm mỹ|phòng khám|bệnh viện|gội đầu|massage|nail|nha khoa|trung tâm|dạy|ngoại ngữ|ngân hàng|luật|thú cưng/)) {
        if (!text.match(/mang đi|takeaway|chỉ bán mang về/)) {
            return "Nhóm 3: Thư Giãn & Trải Nghiệm (1 - 2 tiếng)";
        }
    }
    if (text.match(/bánh mỳ|bánh mì|kem|trà sữa|sinh tố|nước ép|tạp hóa|tiện lợi|circle k|thuốc|in ấn|sửa chữa|thực phẩm|trái cây|chả mực|đại lý|đồng nhôm|giặt là|thiệp cưới|mua bán/)) {
        return "Nhóm 1: Siêu Tốc & Mang Đi (Dưới 15 phút)";
    }
    return "Nhóm 2: Nhanh Chóng & Cơ Bản (15 - 45 phút)";
}

shops.forEach(s => {
    let cat = categorize(s);
    categories[cat].push(s);
});

// CREATE MARKDOWN
let md = "# ⏳ Thống Kê Phân Nhóm Theo Lưu Lượng & Thời Gian Lưu Lại\n\n";
md += `Dựa trên đặc thù kinh doanh của ${shops.length} cơ sở trên phố Lê Lợi, dưới đây là bảng thống kê ước tính về thời gian lưu lại trung bình của khách hàng (dwell time) và mức độ tập trung lưu lượng:\n\n`;

md += "| Nhóm Khách Hàng | Mô Tả | Số lượng | Tỷ lệ |\n";
md += "| --- | --- | :---: | :---: |\n";

let summaryValues = [["Nhóm Khách Hàng", "Mô Tả", "Số lượng", "Tỷ lệ"]];
let listValues = [];

Object.entries(categories).forEach(([cat, list]) => {
    let percent = ((list.length / shops.length) * 100).toFixed(1) + "%";
    let nameMatch = cat.match(/^(.*?)\\((.*?)\\)$/);
    let name = nameMatch ? nameMatch[1].trim() : cat;
    let desc = nameMatch ? "(" + nameMatch[2].trim() + ")" : "";
    
    md += `| **${name}** | *${desc}* | ${list.length} | ${percent} |\n`;
    summaryValues.push([name, desc, list.length.toString(), percent]);
    
    listValues.push([cat, ""]);
    list.forEach(s => {
        listValues.push(["", s.name]);
    });
});
summaryValues.push(["Tổng Cộng", "", shops.length.toString(), "100%"]);
md += `| **Tổng Cộng** | | **${shops.length}** | **100%** |\n\n`;

md += "---\n\n## 📋 Chi tiết các cơ sở theo nhóm\n\n";

Object.entries(categories).forEach(([cat, list]) => {
    md += `### ⏱️ ${cat} (${list.length} cơ sở)\n`;
    list.forEach(s => {
        md += `- ${s.name}\n`;
    });
    md += "\n";
});

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Thong_Ke_Luu_Luong_Thoi_Gian.md', md);

// CREATE APPS SCRIPT
const scriptCode = `// ==========================================
// CODE APPS SCRIPT IMPORT THỐNG KÊ LƯU LƯỢNG
// ==========================================

function importLuuLuongShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  let sheetName = "Thống Kê Lưu Lượng";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Thống Kê Lưu Lượng " + count;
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
    sheet.getRange(startRow, 1, 1, 1).setValue("DANH SÁCH CHI TIẾT THEO LƯU LƯỢNG").setFontWeight("bold").setFontSize(14);
    
    const headerRow = startRow + 1;
    sheet.getRange(headerRow, 1, 1, 2).setValues([["Nhóm Lưu Lượng", "Cửa Hàng"]]);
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
  
  sheet.setColumnWidth(1, 350);
  sheet.setColumnWidth(2, 400);
  sheet.setColumnWidth(3, 100);
  sheet.setColumnWidth(4, 100);
}
`;

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Import_LuuLuong_Shops.gs', scriptCode, 'utf8');
console.log('Done generating Lưu Lượng!');
