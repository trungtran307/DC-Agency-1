const fs = require('fs');
const mdContent = fs.readFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Danh_Sach_Chi_Tiet.md', 'utf8');
const scriptCode = `// ==========================================
// CODE APPS SCRIPT IMPORT DỮ LIỆU CHI TIẾT
// ==========================================

const MARKDOWN_DATA = \`${mdContent.replace(/\\/g, '\\\\').replace(/\`/g, '\\`').replace(/\$/g, '\\$')}\`;

function importDetailedShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  let sheetName = "Data Chi Tiết Powa";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Data Chi Tiết Powa " + count;
    count++;
  }
  const sheet = spreadsheet.insertSheet(sheetName);
  
  const headers = ["STT", "Tên Cửa Hàng", "Địa Chỉ", "SĐT", "Ảnh Tham Chiếu", "Lĩnh Vực", "Lưu Lượng", "Google Maps", "Facebook", "Tiktok"];
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#e6f2ff").setFontSize(11);
  
  const folderId = '1ZBK-U-CuQo_jxdp6A2BbAEcLSohx0MNl';
  const fileUrlMap = {};
  try {
    const folder = DriveApp.getFolderById(folderId);
    const files = folder.getFiles();
    while (files.hasNext()) {
      const f = files.next();
      fileUrlMap[f.getName()] = f.getUrl();
    }
  } catch (e) {
    Logger.log("Không thể truy cập thư mục Drive: " + e.message);
  }

  const lines = MARKDOWN_DATA.split('\\n');
  let currentShop = null;
  const dataToInsert = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    if (line.startsWith("**") && /^\\*\\*\\d+\\./.test(line)) {
      if (currentShop) {
        dataToInsert.push(currentShop);
      }
      
      let cleanLine = line.replace(/\\*\\*/g, ""); 
      let match = cleanLine.match(/^(\\d+)\\.\\s*(.*)/);
      
      if (match) {
        currentShop = {
          stt: match[1],
          name: match[2],
          address: "",
          phone: "",
          image: "",
          domain: "",
          traffic: "",
          gmap: "",
          fb: "",
          tiktok: ""
        };
      }
    }
    else if (line.startsWith("- **Địa chỉ:**")) {
      if (currentShop) currentShop.address = line.replace("- **Địa chỉ:**", "").trim();
    }
    else if (line.startsWith("- **SĐT:**")) {
      if (currentShop) {
        let p = line.replace("- **SĐT:**", "").trim();
        p = p.replace(/\\s+-\\s+/g, "\\n").replace(/,\\s+/g, "\\n").replace(/\\s*\\/\\s*/g, "\\n");
        currentShop.phone = p;
      }
    }
    else if (line.startsWith("- **Ảnh tham chiếu:**")) {
      if (currentShop) currentShop.image = line.replace("- **Ảnh tham chiếu:**", "").trim();
    }
    else if (line.startsWith("- **Lĩnh vực:**")) {
      if (currentShop) currentShop.domain = line.replace("- **Lĩnh vực:**", "").trim();
    }
    else if (line.startsWith("- **Lưu lượng khách:**")) {
      if (currentShop) currentShop.traffic = line.replace("- **Lưu lượng khách:**", "").trim();
    }
    else if (line.startsWith("- **Google Maps:**")) {
      if (currentShop) currentShop.gmap = line.replace("- **Google Maps:**", "").trim();
    }
    else if (line.startsWith("- **Facebook:**")) {
      if (currentShop) currentShop.fb = line.replace("- **Facebook:**", "").trim();
    }
    else if (line.startsWith("- **Tiktok:**")) {
      if (currentShop) currentShop.tiktok = line.replace("- **Tiktok:**", "").trim();
    }
  }
  
  if (currentShop) {
    dataToInsert.push(currentShop);
  }
  
  const values = [];
  
  dataToInsert.forEach((shop, index) => {
    let imgStr = shop.image;
    let fnMatch = imgStr.match(/\\[([^\\]]+)\\]/); 
    if (fnMatch) {
      let fn = fnMatch[1];
      if (fileUrlMap[fn]) {
        imgStr = \`[\${fn}](\${fileUrlMap[fn]})\`;
      }
    }
    
    values.push([
      index + 1,
      shop.name,
      shop.address,
      shop.phone,
      imgStr,
      shop.domain,
      shop.traffic,
      shop.gmap,
      shop.fb,
      shop.tiktok
    ]);
  });
  
  if (values.length > 0) {
    sheet.getRange(2, 4, values.length, 1).setNumberFormat("@");
    sheet.getRange(2, 1, values.length, 10).setValues(values);
    
    // Xử lý Rich Text Links cho Cột 5 (Ảnh), 8 (Map), 9 (FB), 10 (Tiktok)
    for (let col of [5, 8, 9, 10]) {
      const eRange = sheet.getRange(2, col, values.length, 1);
      const eValues = eRange.getValues();
      const richTexts = [];
      
      for (let r = 0; r < eValues.length; r++) {
        let cellText = String(eValues[r][0]);
        let rt = createRichTextWithLinks(cellText);
        richTexts.push([rt]);
      }
      eRange.setRichTextValues(richTexts);
    }
    
    // Căn chỉnh
    sheet.getRange(1, 1, values.length + 1, 10).setVerticalAlignment("middle");
    sheet.getRange(1, 1, values.length + 1, 1).setHorizontalAlignment("center");
    
    sheet.getRange(2, 2, values.length, 3).setWrap(true);  // Wrap Tên, Địa chỉ, SĐT
    sheet.getRange(2, 5, values.length, 1).setWrap(false); // Ngăn rớt dòng Ảnh
    sheet.getRange(2, 6, values.length, 2).setWrap(true);  // Wrap Lĩnh vực, Lưu lượng
    sheet.getRange(2, 8, values.length, 3).setWrap(false); // Ngăn rớt dòng Map, FB, Tiktok
    
    sheet.setColumnWidth(1, 50);   // STT
    sheet.setColumnWidth(2, 220);  // Tên Cửa Hàng
    sheet.setColumnWidth(3, 200);  // Địa Chỉ
    sheet.setColumnWidth(4, 120);  // SĐT
    sheet.setColumnWidth(5, 160);  // Ảnh Tham Chiếu
    sheet.setColumnWidth(6, 200);  // Lĩnh Vực
    sheet.setColumnWidth(7, 250);  // Lưu lượng
    sheet.setColumnWidth(8, 180);  // Map
    sheet.setColumnWidth(9, 180);  // FB
    sheet.setColumnWidth(10, 180); // Tiktok
  }
}

function createRichTextWithLinks(text) {
  if (!text) return SpreadsheetApp.newRichTextValue().setText("").build();
  const richTextBuilder = SpreadsheetApp.newRichTextValue();
  
  const regex = /\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s\\)]+|file:\\/\\/[^\\s\\)]+)\\)/gi; 
  let cleanText = "";
  let lastIndex = 0;
  let links = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    cleanText += text.substring(lastIndex, match.index);
    let startLink = cleanText.length;
    cleanText += match[1]; 
    let endLink = cleanText.length;
    links.push({
      url: match[2],
      start: startLink,
      end: endLink
    });
    lastIndex = regex.lastIndex;
  }
  cleanText += text.substring(lastIndex);
  
  richTextBuilder.setText(cleanText || text);
  
  links.forEach(link => {
    if (link.url.startsWith('http')) {
      richTextBuilder.setLinkUrl(link.start, link.end, link.url);
    }
  });
  
  return richTextBuilder.build();
}
`;

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Import_ChiTiet_Shops.gs', scriptCode, 'utf8');
console.log('Done generating Detailed Apps Script!');
