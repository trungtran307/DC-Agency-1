function pushBaoGiaToSheets() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Rule 1: Sử dụng dấu chấm phẩy (;) trong công thức Google Sheets
  const formulaExample = '=HYPERLINK("https://www.tiktok.com/@nhahanggiaidieubien"; "Link TikTok Khách Hàng")';
  
  const markdownContent = `BẢNG BÁO GIÁ CHIẾN LƯỢC MARKETING
- Dự án: Nhà Hàng Hải Sản Giai Điệu Biển Cát Bà
- Khách hàng: Anh Nguyễn Nam
- [TikTok Giai Điệu Biển](https://www.tiktok.com/@nhahanggiaidieubien)
- Quản trị kênh Tiktok: 3.499.000 VNĐ
- Quản trị Fanpage (Gói Cơ Bản): 6.499.000 VNĐ
- Sản xuất Video Short (Gói 1): 12.499.000 VNĐ
- Seeding Group Du lịch Cát Bà: 3.000.000 VNĐ
- Phí Quản lý Chạy Quảng Cáo: 10% Ngân sách (Tạm tính 1.500.000 VNĐ)
- Ngân sách quảng cáo dự kiến: 10.000.000 VNĐ - 15.000.000 VNĐ`;

  const parsedText = parseBriefMarkdown(markdownContent);
  const richTextValue = createRichTextWithLinks(parsedText);
  
  // Ghi dữ liệu mẫu vào sheet
  sheet.getRange(1, 1).setValue("Công thức Test");
  sheet.getRange(1, 2).setFormula(formulaExample);
  
  sheet.getRange(2, 1).setValue("Nội dung Báo giá (Tóm tắt)");
  sheet.getRange(2, 2).setRichTextValue(richTextValue);
}

function parseBriefMarkdown(text) {
  const lines = text.split('\\n');
  let result = [];
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    let nextLine = lines[i+1] || "";
    
    // Rule 2: Tránh cắt sai tại dấu : của URL
    if (nextLine.indexOf(":") !== -1 && !/\\[[^\\]]+\\]\\(https?:\\/\\//i.test(nextLine.trim())) { 
      // Xử lý ngắt chuỗi nếu cần thiết theo format
      // break;
    }
    result.push(line);
  }
  return result.join('\\n');
}

function createRichTextWithLinks(text) {
  // Regex bắt cú pháp Markdown: [Tên hiển thị](URL)
  const regex = /\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s\\)]+)\\)/gi;
  
  let cleanText = text;
  let linksInfo = [];
  let match;

  // Lặp để tìm tất cả các links và lưu thông tin
  while ((match = regex.exec(text)) !== null) {
    const fullMatch = match[0];
    const linkText = match[1];
    const url = match[2];
    
    linksInfo.push({
      fullMatch: fullMatch,
      linkText: linkText,
      url: url
    });
  }

  // Cắt bỏ ngoặc của text hiển thị
  for (let i = 0; i < linksInfo.length; i++) {
    cleanText = cleanText.replace(linksInfo[i].fullMatch, linksInfo[i].linkText);
  }

  let richTextBuilder = SpreadsheetApp.newRichTextValue().setText(cleanText);

  // Set link vào đúng vị trí chữ trong chuỗi đã dọn
  let searchStartIndex = 0;
  for (let i = 0; i < linksInfo.length; i++) {
    let textToFind = linksInfo[i].linkText;
    let url = linksInfo[i].url;
    let startIndex = cleanText.indexOf(textToFind, searchStartIndex);
    
    if(startIndex !== -1) {
      let endIndex = startIndex + textToFind.length;
      richTextBuilder.setLinkUrl(startIndex, endIndex, url);
      searchStartIndex = endIndex;
    }
  }

  return richTextBuilder.build();
}
