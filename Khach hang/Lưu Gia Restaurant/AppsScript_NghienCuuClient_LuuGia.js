/**
 * Google Apps Script - BẢNG NGHIÊN CỨU KHÁCH HÀNG (CLIENT RESEARCH)
 * Khách hàng: Lưu Gia Palace (Anh Tùng)
 * Giao diện: Obsidian & Amber Gold
 */

function createClientResearchSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Nghiên Cứu Client";
  var sheet = ss.getSheetByName(sheetName);

  if (sheet) {
    var tempSheet = ss.insertSheet("temp_client_sheet_holder");
    ss.deleteSheet(sheet);
    sheet = ss.insertSheet(sheetName);
    ss.deleteSheet(tempSheet);
  } else {
    sheet = ss.insertSheet(sheetName);
  }

  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");

  // 1. Định dạng chiều rộng
  sheet.setColumnWidth(1, 60);   // STT
  sheet.setColumnWidth(2, 250);  // Hạng mục
  sheet.setColumnWidth(3, 400);  // Hiện trạng
  sheet.setColumnWidth(4, 400);  // Giải pháp / Cơ hội Agency

  // 2. Dữ liệu
  var data = [
    ["BÁO CÁO NGHIÊN CỨU KHÁCH HÀNG (CLIENT RESEARCH) - LƯU GIA PALACE", "", "", ""],
    ["Phân tích chuyên sâu từ các kênh Digital bởi Đất Cảng Agency", "", "", ""],
    ["", "", "", ""],
    ["PHẦN 1: ĐÁNH GIÁ HIỆN TRẠNG KÊNH TRUYỀN THÔNG SỞ HỮU", "", "", ""],
    ["STT", "Hạng mục Phân tích", "Hiện trạng Thực tế", "Vấn đề Tồn đọng (Lỗ hổng)"],
    ["1", "Định vị Thương hiệu\n(Brand Image)", "Hiện tại trên mạng đang định hình là 'Lưu Gia Palace'. Tuy nhiên, mục tiêu khách muốn hướng tới là 'Lưu Gia Restaurant' (phục vụ đa dạng: khách đoàn, công ty, du lịch, khách lẻ, tiệc cưới...).", "Brand Confusion: Tên (Palace) làm hẹp tệp khách. Nhưng phục vụ quá nhiều tệp (cưới, sự kiện, lẻ...) lại khiến định vị bị loãng, thuật toán các nền tảng sẽ bị 'bối rối' khi phân phối nội dung."],
    ["2", "Tone of Voice", "Sôi nổi, đậm tính chốt sale. Dùng nhiều từ giật gân (SỐC, ĐẲNG CẤP, VIP).", "Văn phong quá 'hard-sale', thiếu đi sự tinh tế, thân thiện cần có của một Restaurant phục vụ đa dạng tệp khách hàng."],
    ["3", "Fanpage Facebook\n\n[▶ Nhấn vào đây để xem Fanpage](https://www.facebook.com/LuuGiaPalace/)", "Hình ảnh sảnh tiệc, combo món. Đăng bài đều nhưng tương tác tự nhiên (Organic) gần như bằng 0.", "Nội dung khô khan, thiếu Storytelling. Thiết kế hình ảnh chưa đồng bộ, lạm dụng nhiều AI khiến cho fanpage khó được phân phối."],
    ["4", "TikTok Cá nhân (@tungluugia)\n\n[▶ Nhấn vào đây để xem kênh TikTok](https://www.tiktok.com/@tungluugia)", "Hình tượng 'Ông chú khởi nghiệp' mộc mạc, chân chất rất uy tín. Tuy nhiên đang bị đứt gãy cảm xúc (đang deep lại chuyển sang bán hàng hơi phô).", "1. Quay dựng mộc mạc là tốt, nhưng cần nét hơn khi đặc tả món ăn (không cần hoa mỹ, chỉ cần chân thực và kích thích vị giác).\n2. Lỗ hổng phễu: Bio trống, không có Link/Hotline."],
    ["5", "Social Proof (Google Maps)\n\n[▶ Nhấn vào đây để xem Google Maps](https://www.google.com/maps/search/L%C6%B0u+Gia+Palace+H%E1%BA%A3i+Ph%C3%B2ng)", "Xếp hạng 4.1/5 sao trên Google Maps nhưng CHỈ CÓ 8 REVIEWS.", "Bỏ ngỏ hoàn toàn Local SEO. Một nhà hàng sức chứa 1.000 khách mà chỉ có 8 đánh giá là sự lãng phí tài nguyên lớn."],
    ["", "", "", ""],
    ["PHẦN 2: PHÂN TÍCH VẤN ĐỀ & ĐỀ XUẤT GIẢI PHÁP CHIẾN LƯỢC", "", "", ""],
    ["STT", "Hạng mục Đề xuất", "Phân tích Vấn đề (Pain point)", "Đề xuất Giải pháp từ Đất Cảng Agency"],
    ["1", "Gói Tư vấn Định vị &\nPhân bổ Nội dung", "Tên 'Palace' làm hẹp tệp khách, nhưng mở rộng đa tệp (cưới, lẻ, đoàn) lại làm loãng định vị, khiến thuật toán phân phối bị bối rối.", "Tái định vị thành 'Lưu Gia Restaurant'. Xây dựng chiến lược phân bổ nội dung (VD: Lập 2 kênh, 1 chính 1 phụ, mỗi kênh đánh 1 tệp riêng) để thuật toán phân phối đúng đối tượng."],
    ["2", "Gói Quản trị Fanpage\n(Social Care)", "Khách hàng không tương tác với các bài đăng bán hàng khô khan. Bị Facebook bóp reach.", "Áp dụng Content Pillar mới: Kể chuyện tình yêu, review 360 độ sảnh tiệc, tổ chức Minigame kéo tương tác tự nhiên trở lại."],
    ["3", "Gói Xây dựng Local SEO\n& Social Proof", "Gần như vô hình trên Google Maps. Mất đi lượng khách khổng lồ tìm kiếm 'Nhà hàng Hải Phòng'.", "Setup chiến dịch 'Check-in tặng quà' tại bàn. Tối ưu hóa chuẩn SEO Google Maps để kéo hàng trăm review 5 sao trong 1 tháng."],
    ["4", "Gói Tư vấn & Xây kênh\nTikTok Thực chiến", "Khách hàng muốn giữ sự chân chất, mộc mạc nhưng chưa biết cách lồng ghép khéo léo không gian nhà hàng lớn vào video. Đứt gãy phễu chuyển đổi.", "Chiến lược gộp Nhân hiệu và Thương hiệu: Dùng sự chân thực, kỹ tính của CEO để bảo chứng cho chất lượng nhà hàng. Cấu hình lại phễu Bio để ra đơn."]
  ];

  // 3. Đổ dữ liệu
  // 3. Đổ dữ liệu và Apply Rich Text cho Link
  var dataRange = sheet.getRange(1, 1, data.length, 4);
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

  // 4. Banner Tiêu đề
  sheet.getRange("A1:D1").merge().setBackground("#0f172a").setFontColor("#10b981").setFontSize(14).setFontWeight("bold").setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(1, 50);
  
  sheet.getRange("A2:D2").merge().setBackground("#1e293b").setFontColor("#cbd5e1").setFontStyle("italic").setFontSize(10).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(2, 25);
  sheet.setRowHeight(3, 15);

  // 5. Section Headers
  var sectionRows = [4, 12];
  for (var i = 0; i < sectionRows.length; i++) {
    sheet.getRange(sectionRows[i], 1, 1, 4).merge()
         .setBackground("#047857") // Màu xanh lá ngọc bảo (hợp với Client Research)
         .setFontColor("#ffffff")
         .setFontWeight("bold")
         .setFontSize(11)
         .setVerticalAlignment("middle");
    sheet.setRowHeight(sectionRows[i], 30);
  }

  // 6. Cột Header Table
  var headerRows = [5, 13];
  for (var i = 0; i < headerRows.length; i++) {
    sheet.getRange(headerRows[i], 1, 1, 4)
         .setBackground("#334155")
         .setFontColor("#ffffff")
         .setFontWeight("bold")
         .setHorizontalAlignment("center")
         .setVerticalAlignment("middle");
  }

  // 7. Định dạng dữ liệu bảng 1 (Dòng 6-10)
  var table1 = sheet.getRange(6, 1, 5, 4);
  table1.setVerticalAlignment("top").setWrap(true);
  sheet.getRange("A6:A10").setHorizontalAlignment("center");
  sheet.getRange("B6:B10").setFontWeight("bold").setFontColor("#334155");
  sheet.getRange("D6:D10").setFontColor("#b91c1c"); // Đỏ (Vấn đề)

  for (var r = 6; r <= 10; r++) {
    if (r % 2 === 0) sheet.getRange(r, 1, 1, 4).setBackground("#ffffff");
    else sheet.getRange(r, 1, 1, 4).setBackground("#f8fafc");
  }

  // 8. Định dạng dữ liệu bảng 2 (Dòng 14-17)
  var table2 = sheet.getRange(14, 1, 4, 4);
  table2.setVerticalAlignment("top").setWrap(true);
  sheet.getRange("A14:A17").setHorizontalAlignment("center");
  sheet.getRange("B14:B17").setFontWeight("bold").setFontColor("#047857");
  sheet.getRange("D14:D17").setFontWeight("bold").setFontColor("#1d4ed8"); // Xanh dương (Giải pháp)

  for (var r = 14; r <= 17; r++) {
    if (r % 2 === 0) sheet.getRange(r, 1, 1, 4).setBackground("#ffffff");
    else sheet.getRange(r, 1, 1, 4).setBackground("#f8fafc");
  }

  // 9. Kẻ viền (Border)
  sheet.getRange(5, 1, 6, 4).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange(13, 1, 5, 4).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);

  SpreadsheetApp.flush();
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
