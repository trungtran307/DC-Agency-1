const fs = require('fs');

const data = fs.readFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Danh_Sach_Chi_Tiet.md', 'utf8');
const shops = [];
const shopBlocks = data.split(/\*\*(\d+\.\s+.*?)\*\*/g);

for (let i = 1; i < shopBlocks.length; i += 2) {
    const shopName = shopBlocks[i].trim();
    const shopDetails = shopBlocks[i+1];
    
    const domainMatch = shopDetails.match(/- \*\*Lĩnh vực:\*\* (.*)/);
    const domain = domainMatch ? domainMatch[1].trim() : "";
    
    const trafficMatch = shopDetails.match(/- \*\*Lưu lượng khách:\*\* (.*)/);
    const traffic = trafficMatch ? trafficMatch[1].trim() : "";

    shops.push({ name: shopName, domain: domain, traffic: traffic });
}

const categories = {
    "Nhóm 1: Rất Đông & Tấp Nập (Hot Spots)": [],
    "Nhóm 2: Khá Đông & Ổn Định (Lưu lượng tốt)": [],
    "Nhóm 3: Trung Bình & Khách Ngách (Chuyên biệt)": [],
    "Nhóm 4: Ít Dữ Liệu / Cần Khảo Sát Thêm": []
};

function categorize(shop) {
    let traffic = shop.traffic.toLowerCase();
    let text = traffic;

    if (text.match(/rất đông|tấp nập|đông đúc|xuyên suốt|cực kỳ|chật kín|nổi tiếng|thu hút cực đông|luôn đông|rất cao/)) {
        return "Nhóm 1: Rất Đông & Tấp Nập (Hot Spots)";
    }
    
    if (text.match(/khá đông|ổn định|đều đặn|thường xuyên|quen thuộc|thu hút giới trẻ|lưu lượng khá|nhiều khách|đông khách|tốt/)) {
        return "Nhóm 2: Khá Đông & Ổn Định (Lưu lượng tốt)";
    }
    
    if (text.match(/trung bình|chuyên biệt|ngách|vừa phải|đặc thù|nhất định|bình dân|vỉa hè|thấp|ít/)) {
        return "Nhóm 3: Trung Bình & Khách Ngách (Chuyên biệt)";
    }

    if (text.match(/chưa rõ|chưa có thông tin|không rõ|chưa có|không có|khó xác định/) || traffic.length < 5) {
        return "Nhóm 4: Ít Dữ Liệu / Cần Khảo Sát Thêm";
    }

    let domain = shop.domain.toLowerCase();
    if (domain.match(/mixue|tiện lợi 24\/7|nhậu|mỳ cay|lẩu nướng/)) return "Nhóm 1: Rất Đông & Tấp Nập (Hot Spots)";
    if (domain.match(/bún|phở|thời trang|cafe|kem|bánh|y tế/)) return "Nhóm 2: Khá Đông & Ổn Định (Lưu lượng tốt)";
    if (domain.match(/sửa chữa|luật|in ấn|nội thất|khách sạn|ngân hàng|pháp lý/)) return "Nhóm 3: Trung Bình & Khách Ngách (Chuyên biệt)";

    return "Nhóm 2: Khá Đông & Ổn Định (Lưu lượng tốt)";
}

shops.forEach(s => {
    let cat = categorize(s);
    categories[cat].push(s);
});

// CREATE MARKDOWN
let md = "# 🔥 Thống Kê Phân Nhóm Theo Mức Độ Đông Đúc\n\n";
md += `Bảng thống kê đo lường "Độ Nóng" (Crowdedness/Popularity) của ${shops.length} cơ sở trên phố Lê Lợi dựa vào lưu lượng khách ghé thăm:\n\n`;

md += "| Nhóm Mức Độ | Điển Hình | Số lượng | Tỷ lệ |\n";
md += "| --- | --- | :---: | :---: |\n";

let summaryValues = [["Nhóm Mức Độ", "Điển Hình", "Số lượng", "Tỷ lệ"]];
let listValues = [];

Object.entries(categories).forEach(([cat, list]) => {
    let percent = ((list.length / shops.length) * 100).toFixed(1) + "%";
    
    let typical = "";
    if (cat.includes("Nhóm 1")) typical = "Mixue, Circle K, Quán Nhậu, Bệnh Viện Mắt...";
    if (cat.includes("Nhóm 2")) typical = "Bún, Phở, Trà sữa, Thời trang, Cửa hàng tiện ích...";
    if (cat.includes("Nhóm 3")) typical = "Dịch vụ in ấn, Pháp lý, Sửa chữa, Nội thất, Khách sạn...";
    if (cat.includes("Nhóm 4")) typical = "Các quán nhỏ lẻ, chưa có thông tin rõ ràng...";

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

md += "---\n\n## 📋 Chi tiết các cơ sở theo độ đông đúc\n\n";

Object.entries(categories).forEach(([cat, list]) => {
    let nameMatch = cat.match(/^(.*?): (.*?)$/);
    let name = nameMatch ? nameMatch[2].trim() : cat;
    md += `### 🌟 ${name} (${list.length} cơ sở)\n`;
    list.forEach(s => {
        md += `- ${s.name}\n`;
    });
    md += "\n";
});

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Thong_Ke_Do_Dong_Duc.md', md);

// CREATE APPS SCRIPT
const scriptCode = `// ==========================================
// CODE APPS SCRIPT IMPORT THỐNG KÊ ĐỘ ĐÔNG ĐÚC
// ==========================================

function importDoDongDucShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  let sheetName = "Thống Kê Độ Đông Đúc";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Thống Kê Độ Đông Đúc " + count;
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
    sheet.getRange(startRow, 1, 1, 1).setValue("DANH SÁCH CHI TIẾT THEO MỨC ĐỘ ĐÔNG ĐÚC").setFontWeight("bold").setFontSize(14);
    
    const headerRow = startRow + 1;
    sheet.getRange(headerRow, 1, 1, 2).setValues([["Mức Độ Đông Đúc", "Cửa Hàng"]]);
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

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Import_DoDongDuc_Shops.gs', scriptCode, 'utf8');
console.log('Done generating Độ Đông Đúc!');
