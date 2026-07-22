function pushProposalToSheets() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Ví dụ công thức tuân thủ Rule 1: Sử dụng dấu chấm phẩy (;)
  const formulaExample = '=HYPERLINK("https://www.facebook.com/profile.php?id=61586472345614"; "Facebook Giai Điệu Biển")';
  
  const markdownContent = `- Khách hàng: Anh Nguyễn Nam
- Vị trí: Cát Bà (View pháo hoa)
- [TikTok Giai Điệu Biển](https://www.tiktok.com/@nhahanggiaidieubien)
- [Facebook Giai Điệu Biển](https://www.facebook.com/profile.php?id=61586472345614)
- Đơn vị tư vấn: Đất Cảng Agency`;

  const parsedText = parseBriefMarkdown(markdownContent);
  const richTextValue = createRichTextWithLinks(parsedText);
  
  // Ghi dữ liệu mẫu vào sheet
  sheet.getRange(1, 1).setValue("Công thức Test");
  sheet.getRange(1, 2).setFormula(formulaExample);
  
  sheet.getRange(2, 1).setValue("Nội dung Proposal (Tóm tắt)");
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
      // Break logic per rule 2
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

  // Lặp để tìm tất cả các links và tính toán vị trí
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

  // Thay thế text hiển thị
  for (let i = 0; i < linksInfo.length; i++) {
    cleanText = cleanText.replace(linksInfo[i].fullMatch, linksInfo[i].linkText);
  }

  let richTextBuilder = SpreadsheetApp.newRichTextValue().setText(cleanText);

  // Gắn link vào RichText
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
