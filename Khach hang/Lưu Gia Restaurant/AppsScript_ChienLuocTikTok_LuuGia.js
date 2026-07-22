function createTikTokStrategyReport() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Tiktok";
  
  // Xóa sheet cũ nếu có
  var oldSheet = ss.getSheetByName(sheetName);
  if (oldSheet) {
    ss.deleteSheet(oldSheet);
  }
  
  // Tạo sheet mới
  var sheet = ss.insertSheet(sheetName);
  
  // 1. Cấu hình màu sắc thương hiệu (Theme Obsidian & Amber Gold)
  var primaryColor = "#0f172a"; // Đen slate sang trọng
  var accentColor = "#f59e0b"; // Vàng Amber/Gold
  var secondaryColor = "#1e293b"; // Xám đậm
  var textColor = "#f8fafc"; // Trắng xám
  
  // 2. Dữ liệu bảng (Tích hợp Nhân hiệu & Thương hiệu)
  var data = [
    ["CHIẾN LƯỢC TIKTOK: TÍCH HỢP NHÂN HIỆU 'TÙNG LƯU GIA' & THƯƠNG HIỆU LƯU GIA RESTAURANT", "", "", ""],
    ["Định hướng Tôn chỉ: Chân thực, chân chất, mộc mạc, không hoa mỹ cầu kỳ.", "", "", ""],
    ["[▶ Nhấn vào đây để truy cập kênh TikTok @tungluugia](https://www.tiktok.com/@tungluugia)", "", "", ""],
    ["STT", "Tuyến Nội dung (Content Pillar)", "Cách thể hiện Nhân hiệu\n(Anh Tùng - Ông chú khởi nghiệp)", "Góc độ Bán hàng / Dẫn dắt\n(Lưu Gia Restaurant)"],
    ["1", "Trăm nghe không bằng một thấy\n(Review Nguyên liệu & Món ăn)", "Trực tiếp lội bể bắt cá, cân cua, kiểm tra độ tươi sống với phong thái sành sỏi, rạch ròi. Lời thoại mộc mạc, thẳng thắn.", "Khoe được bể hải sản khủng, chứng minh chất lượng đồ ăn không độn, không tráo. Chốt: 'Combo này cua phải chắc thế này mới bán'."],
    ["2", "Chuyện nghề & Chuyện quản trị\n(Behind the Scenes)", "Kể về cái khó khi quản lý hàng chục nhân viên, quy trình kiểm soát nhà bếp. Hình ảnh một CEO bao dung nhưng cực kỳ nghiêm khắc về chất lượng.", "Quay lướt qua quy mô bếp ăn công nghiệp sạch sẽ, nhân viên đồng phục chỉnh tề đang chuẩn bị mâm cỗ 1000 khách. Khách xem sẽ cực kỳ an tâm."],
    ["3", "Giải quyết 'Phốt' hoặc Khó khăn\n(Xử lý khủng hoảng)", "Đứng ra nhận trách nhiệm nếu có sai sót, hoặc kể lại cách xử lý sự cố (mất điện, khách đông) một cách chân thành, không đổ lỗi.", "Thể hiện Lưu Gia là một tổ chức có trách nhiệm, đặt quyền lợi khách hàng lên trên hết. Tạo 'Trust' (niềm tin) tuyệt đối để khách đoàn dám xuống tiền."],
    ["4", "Góc nhìn của người Phục vụ\n(Sự tận tâm)", "Đích thân bưng mâm, sắp xếp bàn ghế VIP, lau cái ly trước giờ khách đến. Lời thoại: 'Làm nghề phục vụ là làm dâu trăm họ...'", "Khoe khéo không gian phòng VIP sang trọng, hội trường rộng lớn nhưng dưới góc nhìn khiêm tốn, gần gũi. Khách VIP xem sẽ rất nể người chủ."],
    ["", "", "", ""],
    ["LƯU Ý KỸ THUẬT QUAY DỰNG (BẢO TOÀN SỰ CHÂN CHẤT):", "", "", ""],
    ["", "• Giữ nguyên góc quay điện thoại (Handheld), không cần Gimbal hay set up ánh sáng Studio lố lăng.", "", ""],
    ["", "• BẮT BUỘC: Lau sạch camera trước khi quay, lấy nét chuẩn vào món ăn để đảm bảo sự hấp dẫn (ngon mắt).", "", ""],
    ["", "• Setup Bio: Gắn ngay Linktree & Hotline. Call to Action: 'Anh em cứ qua, tôi trực tiếp kiểm tra đồ cho anh em'.", "", ""]
  ];
  
  // 3. Đổ dữ liệu và Apply Rich Text cho Link
  var dataRange = sheet.getRange(1, 1, data.length, data[0].length);
  dataRange.setValues(data);
  
  var richTextValues = [];
  for (var i = 0; i < data.length; i++) {
    var row = [];
    for (var j = 0; j < data[i].length; j++) {
      var cellValue = String(data[i][j]);
      if (cellValue.indexOf("[") !== -1 && cellValue.indexOf("](") !== -1) {
        row.push(createRichTextWithLinks(cellValue));
      } else {
        row.push(SpreadsheetApp.newRichTextValue().setText(cellValue).build());
      }
    }
    richTextValues.push(row);
  }
  dataRange.setRichTextValues(richTextValues);
  
  // 4. Format Tiêu đề chính & Link
  sheet.getRange("A1:D1").merge();
  sheet.getRange("A2:D2").merge();
  sheet.getRange("A3:D3").merge(); // Merge dòng link
  
  sheet.getRange("A1:A2")
    .setBackground(primaryColor)
    .setFontColor(accentColor)
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setFontWeight("bold");
  sheet.getRange("A1").setFontSize(14);
  sheet.getRange("A2").setFontSize(11).setFontColor(textColor).setFontStyle("italic");
  
  sheet.getRange("A3").setBackground(primaryColor).setFontColor("#3b82f6").setFontSize(11).setHorizontalAlignment("center").setVerticalAlignment("middle").setFontWeight("bold");
  sheet.setRowHeight(3, 25);
  
  // 5. Format Header Bảng
  var headerRange = sheet.getRange("A4:D4");
  headerRange.setBackground(accentColor)
    .setFontColor(primaryColor)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setWrap(true);
    
  // 6. Format Nội dung Bảng chính (4 Pillars)
  var bodyRange = sheet.getRange(5, 1, 4, 4);
  bodyRange.setBackground(secondaryColor)
    .setFontColor(textColor)
    .setVerticalAlignment("top")
    .setWrap(true);
    
  // Căn giữa cột STT và Tên Pillar
  sheet.getRange(5, 1, 4, 2).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.getRange(5, 2, 4, 1).setFontWeight("bold").setFontColor(accentColor);
  
  // Kẻ khung (Borders) cho phần bảng
  sheet.getRange(4, 1, 5, 4).setBorder(true, true, true, true, true, true, accentColor, SpreadsheetApp.BorderStyle.SOLID);
  
  // 7. Format phần Lưu ý kỹ thuật bên dưới
  sheet.getRange("A10:D10").merge().setBackground(primaryColor).setFontColor(accentColor).setFontWeight("bold").setHorizontalAlignment("left");
  sheet.getRange("B11:D11").merge();
  sheet.getRange("B12:D12").merge();
  sheet.getRange("B13:D13").merge();
  sheet.getRange("B11:B13").setFontColor(textColor).setWrap(true).setFontStyle("italic");
  
  // 8. Chỉnh chiều rộng cột
  sheet.setColumnWidth(1, 50);  // STT
  sheet.setColumnWidth(2, 250); // Pillar
  sheet.setColumnWidth(3, 350); // Nhân hiệu
  sheet.setColumnWidth(4, 350); // Bán hàng
  
  // Đóng băng dòng header
  sheet.setFrozenRows(4);
}

// Hàm hỗ trợ tạo RichTextValue từ Markdown (quy tắc 2)
function createRichTextWithLinks(text) {
  var regex = /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/gi;
  var match;
  var richText = SpreadsheetApp.newRichTextValue();
  var cleanText = text;
  var links = [];

  while ((match = regex.exec(text)) !== null) {
    links.push({ title: match[1], url: match[2], original: match[0] });
  }

  for (var i = 0; i < links.length; i++) {
    cleanText = cleanText.replace(links[i].original, links[i].title);
  }
  
  richText.setText(cleanText);

  var startIndex = 0;
  for (var i = 0; i < links.length; i++) {
    var linkStart = cleanText.indexOf(links[i].title, startIndex);
    if (linkStart !== -1) {
      var linkEnd = linkStart + links[i].title.length;
      richText.setLinkUrl(linkStart, linkEnd, links[i].url);
      startIndex = linkEnd;
    }
  }

  return richText.build();
}
