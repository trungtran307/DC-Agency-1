function pushResearchNotesToSheets() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Ví dụ công thức tuân thủ Rule 1: Sử dụng dấu chấm phẩy (;)
  const formulaExample = '=HYPERLINK("https://www.tiktok.com/@nhahanggiaidieubien"; "TikTok Giai Điệu Biển")';
  
  const markdownContent = `- Tên thương hiệu: Nhà Hàng Hải Sản Giai Điệu Biển
- Định vị: View pháo hoa
- [TikTok Giai Điệu Biển](https://www.tiktok.com/@nhahanggiaidieubien)
- [Facebook Giai Điệu Biển](https://www.facebook.com/profile.php?id=61586472345614)
- Map: [Bản đồ Cát Bà](https://www.google.com/maps/place/Nh%C3%A0+H%C3%A0ng+H%E1%BA%A3i+S%E1%BA%A3n+Giai+%C4%90i%E1%BB%87u+Bi%E1%BB%83n+%E2%80%93+View+Ph%C3%A1o+Hoa+C%C3%A1t+B%C3%A0/@20.7223186,107.0435425)`;

  const parsedText = parseBriefMarkdown(markdownContent);
  const richTextValue = createRichTextWithLinks(parsedText);
  
  // Ghi dữ liệu mẫu vào sheet
  sheet.getRange(1, 1).setValue("Công thức Test");
  sheet.getRange(1, 2).setFormula(formulaExample);
  
  sheet.getRange(2, 1).setValue("Nội dung Markdown");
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
      // Xử lý ngắt chuỗi nếu cần thiết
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

  // Lặp để tìm tất cả các links và tính toán vị trí mới sau khi loại bỏ [] và ()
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

  // Replace lần lượt và lưu lại index để setLinkUrl
  for (let i = 0; i < linksInfo.length; i++) {
    cleanText = cleanText.replace(linksInfo[i].fullMatch, linksInfo[i].linkText);
  }

  let richTextBuilder = SpreadsheetApp.newRichTextValue().setText(cleanText);

  // Set link dựa trên cleanText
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
