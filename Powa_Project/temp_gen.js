const fs = require('fs');
const mdContent = fs.readFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Danh_Sach_Cua_Hang.md', 'utf8');
const scriptCode = `// ==========================================
// CODE APPS SCRIPT IMPORT DỮ LIỆU CỬA HÀNG
// ==========================================

const MARKDOWN_DATA = \`${mdContent.replace(/\\/g, '\\\\').replace(/\`/g, '\\`').replace(/\$/g, '\\$')}\`;

function importMarketShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  // Tạo sheet mới thay vì ghi đè
  let sheetName = "Danh Sách Cửa Hàng Powa";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Danh Sách Cửa Hàng Powa " + count;
    count++;
  }
  const sheet = spreadsheet.insertSheet(sheetName);
  
  const headers = ["STT", "Tên Cửa Hàng", "Địa Chỉ", "SĐT", "Ảnh Tham Chiếu"];
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#f3f3f3").setFontSize(11);
  
  // Đối chiếu Google Drive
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
          image: ""
        };
      }
    }
    else if (line.startsWith("- **Địa chỉ:**")) {
      if (currentShop) currentShop.address = line.replace("- **Địa chỉ:**", "").trim();
    }
    else if (line.startsWith("- **SĐT:**")) {
      if (currentShop) {
        let p = line.replace("- **SĐT:**", "").trim();
        // Tách các SĐT bằng dấu gạch ngang, dấu phẩy hoặc dấu gạch chéo thành xuống dòng
        p = p.replace(/\\s+-\\s+/g, "\\n").replace(/,\\s+/g, "\\n").replace(/\\s*\\/\\s*/g, "\\n");
        currentShop.phone = p;
      }
    }
    else if (line.startsWith("- **Ảnh tham chiếu:**")) {
      if (currentShop) currentShop.image = line.replace("- **Ảnh tham chiếu:**", "").trim();
    }
  }
  
  if (currentShop) {
    dataToInsert.push(currentShop);
  }
  
  const values = [];
  
  dataToInsert.forEach((shop, index) => {
    let imgStr = shop.image;
    
    // Tìm tên file trong markdown string
    let fnMatch = imgStr.match(/\\[([^\\]]+)\\]/); 
    if (fnMatch) {
      let fn = fnMatch[1];
      if (fileUrlMap[fn]) {
        // Thay thế link local bằng link Google Drive
        imgStr = \`[\${fn}](\${fileUrlMap[fn]})\`;
      }
    }
    
    values.push([
      index + 1,
      shop.name,
      shop.address,
      shop.phone,
      imgStr
    ]);
  });
  
  if (values.length > 0) {
    sheet.getRange(2, 4, values.length, 1).setNumberFormat("@");
    sheet.getRange(2, 1, values.length, 5).setValues(values);
    
    const eRange = sheet.getRange(2, 5, values.length, 1);
    const eValues = eRange.getValues();
    const richTexts = [];
    
    for (let r = 0; r < eValues.length; r++) {
      let cellText = String(eValues[r][0]);
      let rt = createRichTextWithLinks(cellText);
      richTexts.push([rt]);
    }
    eRange.setRichTextValues(richTexts);
    
    // Căn chỉnh nâng cao và chuyên nghiệp
    sheet.getRange(1, 1, values.length + 1, 5).setVerticalAlignment("middle");
    sheet.getRange(1, 1, values.length + 1, 1).setHorizontalAlignment("center");
    
    sheet.getRange(2, 2, values.length, 3).setWrap(true);  // Wrap cho Tên, Địa chỉ, và SĐT
    sheet.getRange(2, 5, values.length, 1).setWrap(false); // Ngăn rớt dòng chỉ cho Ảnh Tham Chiếu
    
    sheet.setColumnWidth(1, 60);   // STT
    sheet.setColumnWidth(2, 320);  // Tên Cửa Hàng
    sheet.setColumnWidth(3, 280);  // Địa Chỉ
    sheet.setColumnWidth(4, 150);  // SĐT
    sheet.setColumnWidth(5, 200);  // Ảnh Tham Chiếu
  }
}

function createRichTextWithLinks(text) {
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

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Import_Powa_Shops.gs', scriptCode, 'utf8');
console.log('Done generating Apps Script with Google Drive parsing!');
