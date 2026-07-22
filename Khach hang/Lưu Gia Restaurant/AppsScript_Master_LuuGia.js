/**
 * MASTER SCRIPT - ĐẤT CẢNG AGENCY
 * Khách hàng: Lưu Gia Restaurant
 * Gộp toàn bộ 4 chức năng sinh báo cáo tự động vào 1 file duy nhất.
 */

function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('🔥 Đất Cảng Agency')
    .addItem('1. Tạo Bảng: Nghiên cứu Đối thủ', 'createCompetitorResearchSheet')
    .addItem('2. Tạo Bảng: Nghiên cứu Client', 'createClientResearchSheet')
    .addItem('3. Tạo Bảng: Insight Khách hàng', 'createClientInsightReport')
    .addItem('4. Tạo Bảng: Phân tích TikTok', 'createTikTokStrategyReport')
    .addSeparator()
    .addItem('👉 Tạo TOÀN BỘ 4 Bảng Cùng Lúc', 'createAllReports')
    .addToUi();
}

function createAllReports() {
  createCompetitorResearchSheet();
  createClientResearchSheet();
  createClientInsightReport();
  createTikTokStrategyReport();
  SpreadsheetApp.getUi().alert("Thành công!", "Đã tạo toàn bộ 4 bảng báo cáo chiến lược.", SpreadsheetApp.getUi().ButtonSet.OK);
}

/**
 * Google Apps Script - BẢNG NGHIÊN CỨU ĐỐI THỦ CẠNH TRANH LƯU GIA RESTAURANT
 * Giao diện sang trọng: Obsidian & Amber Gold
 * Tích hợp tự động chuyển đổi Markdown Link thành Link trực quan
 */

function createCompetitorResearchSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Nghiên Cứu Đối Thủ";
  var sheet = ss.getSheetByName(sheetName);

  if (sheet) {
    var tempSheet = ss.insertSheet("temp_research_sheet_holder");
    ss.deleteSheet(sheet);
    sheet = ss.insertSheet(sheetName);
    ss.deleteSheet(tempSheet);
  } else {
    sheet = ss.insertSheet(sheetName);
  }

  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");

  // 1. Định dạng chiều rộng các cột
  sheet.setColumnWidth(1, 50);   // STT
  sheet.setColumnWidth(2, 220);  // Tiêu chí
  sheet.setColumnWidth(3, 350);  // Talata
  sheet.setColumnWidth(4, 350);  // Pandora
  sheet.setColumnWidth(5, 350);  // Gia Viên

  // 2. Dữ liệu Nghiên cứu đối thủ (Cập nhật từ Trình duyệt)
  var data = [
    ["BÁO CÁO NGHIÊN CỨU ĐỐI THỦ CẠNH TRANH - LƯU GIA RESTAURANT", "", "", "", ""],
    ["Phân tích chuyên sâu từ trình duyệt thực tế bởi Đất Cảng Agency", "", "", "", ""],
    ["", "", "", "", ""],
    ["PHẦN 1: BẢNG SO SÁNH TRỰC DIỆN (CẬP NHẬT REALTIME)", "", "", "", ""],
    ["STT", "Tiêu chí Phân tích", "Talata Seafood Restaurant", "Pandora Center Hải Phòng", "Gia Viên"],
    ["1", "Địa chỉ", "• [Link Map](https://www.google.com/maps/search/?api=1&query=Talata+Seafood+Restaurant+20+Minh+Khai+Hai+Phong)\n20 Minh Khai, Hồng Bàng", "• [Link Map](https://www.google.com/maps/search/?api=1&query=Pandora+Center+12+Vo+Nguyen+Giap+Hai+Phong)\n12 Võ Nguyên Giáp, Lê Chân", "• [Link Map](https://www.google.com/maps/search/?api=1&query=Gia+Vien+2B+Bach+Dang+Hai+Phong)\n2B Bạch Đằng, Hồng Bàng"],
    ["2", "Kênh Truyền Thông", "• [Website Talata](https://talataseafood.com/)\n• [Fanpage Facebook](https://www.facebook.com/TalataSeafoodRestaurant)", "• [Website Pandora](https://pandoracenter.com.vn/)\n• [Fanpage Facebook](https://www.facebook.com/Pandora.Center.HP)", "• [Website Gia Viên](https://giavienrestaurant.com/)\n• [Fanpage Facebook](https://www.facebook.com/GiaVienRestaurantandEventCentre)"],
    ["3", "Sản phẩm & Dịch vụ", "Chuyên hải sản tươi sống nhập Cát Bà. Đặc sản: Lẩu cua biển độc quyền, Cua rang me, Ốc hương Tứ Xuyên.", "Tổ chức sự kiện, tiệc cưới trọn gói. Đa dạng sảnh tiệc, cung cấp trọn gói từ decor đến văn nghệ.", "Tiệc cưới, hội nghị Á-Âu. Có dịch vụ Outside catering. Kết hợp cafe và khu vui chơi trẻ em (All-in-one)."],
    ["4", "Sức chứa & Không gian", "Hiện đại, ấm cúng. Đặc trưng là có khu vực ngoài trời và cực kỳ nhiều phòng VIP tiệc nhỏ/gia đình.", "Tổ hợp 9 tầng, 13 sảnh. 2 Đại sảnh Ballroom chứa 1.200 khách/sảnh. Hoành tráng, xa hoa, kiến trúc Châu Âu.", "Không gian xanh sinh thái hiếm hoi. Có hội trường 4 tầng lớn và phòng VIP Karaoke."],
    ["5", "Khuyến mãi Nổi bật", "Ít dùng khuyến mãi giảm giá, tập trung truyền thông độ tươi của hải sản và chất lượng mồi nhậu.", "Khuyến mãi cực sốc: Tặng 100% bia nước ngọt, mâm dùng thử, gói MC/Ca sĩ/Vũ đoàn, voucher nhẫn cưới.", "Khuyến mãi 2026-2027: Đặt 10 tặng 1 mâm, tặng tiết mục múa độc quyền, Photobooth chụp hình lấy ngay."],
    ["6", "Lợi thế Độc nhất (USPs)", "• Trải nghiệm hải sản đang bơi\n• Công thức lẩu cua biển độc quyền\n• Tính riêng tư cao cho VIP", "• Cơ sở vật chất siêu khổng lồ\n• Ưu đãi cực sâu giúp tiết kiệm chi phí cho khách\n• Concept sang chảnh Châu Âu", "• Di sản uy tín 19 năm (từ 2007)\n• Không gian xanh (Eco-friendly)\n• Dịch vụ giải trí All-in-one"],
    ["7", "Điểm yếu & Cần cải thiện", "• Đôi lúc bị phàn nàn giá hải sản cân tay\n• Khẩu phần ăn lúc to lúc nhỏ", "• Hay kín lịch, đặt rất khó\n• Không hợp đi ăn gia đình vài người (có thể chỉ là chiêu trò truyền thông)", "• Dịch vụ chậm lúc cao điểm\n• Đôi lúc phong độ món ăn thất thường"],
    ["8", "Chiến lược Marketing", "Hình ảnh mâm hải sản kích thích vị giác. Tương tác comment chốt bàn rất tốt trên Fanpage.", "Chạy quảng cáo cực mạnh các gói ưu đãi khủng. Ảnh sảnh tiệc lộng lẫy xa hoa.", "Kể câu chuyện tình yêu. Nhấn mạnh trải nghiệm không gian sinh thái và dịch vụ tặng thêm."],
    ["", "", "", "", ""],
    ["PHẦN 2: GÓC NHÌN SO SÁNH & CƠ HỘI CHO LƯU GIA", "", "", "", ""],
    ["1", "Cạnh tranh với Talata", "Talata chiếm ưu thế về mồi nhậu và VIP. Lưu Gia (có 6 phòng VIP) cần tung ra 'Mâm tiệc độc bản' và decor VIP miễn phí để hút khách. Đảm bảo 100% minh bạch giá để lấy niềm tin.", "", ""],
    ["2", "Cạnh tranh với Pandora", "Pandora đánh bằng khuyến mãi khủng và sảnh to. Lưu Gia không đua độ to, hãy đua sự 'Ấm cúng, thanh lịch'. Tạo gói tiệc cưới dưới 300 khách nhắm vào sự tinh tế, riêng tư, không ồn ào.", "", ""],
    ["3", "Cạnh tranh với Gia Viên", "Gia Viên mạnh ở thâm niên và sân vườn. Lưu Gia tiền thân là Ngư Trường nên có câu chuyện lịch sử riêng. Hãy dùng 'View đẹp nhất ngắm toàn bộ dải trung tâm và hồ' để cạnh tranh với không gian vườn của họ.", "", ""]
  ];

  // 3. Đổ dữ liệu
  var dataRange = sheet.getRange(1, 1, data.length, 5);
  dataRange.setValues(data);

  // Áp dụng RichText cho các ô có chứa Markdown links
  function applyRichTextWithLinks(cellRange) {
    var values = cellRange.getValues();
    var richTextValues = [];
    for (var i = 0; i < values.length; i++) {
      var rowRichText = [];
      for (var j = 0; j < values[i].length; j++) {
        var text = values[i][j].toString();
        if (text && text.indexOf("[") !== -1 && text.indexOf("](") !== -1) {
          var richTextBuilder = SpreadsheetApp.newRichTextValue();
          var regex = /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/gi;
          var match;
          var cleanText = "";
          var links = [];
          var lastIndex = 0;
          while ((match = regex.exec(text)) !== null) {
            cleanText += text.substring(lastIndex, match.index);
            var start = cleanText.length;
            cleanText += match[1];
            var end = cleanText.length;
            links.push({start: start, end: end, url: match[2]});
            lastIndex = regex.lastIndex;
          }
          cleanText += text.substring(lastIndex);
          richTextBuilder.setText(cleanText);
          for (var k = 0; k < links.length; k++) {
            richTextBuilder.setLinkUrl(links[k].start, links[k].end, links[k].url);
          }
          rowRichText.push(richTextBuilder.build());
        } else {
          rowRichText.push(SpreadsheetApp.newRichTextValue().setText(text).build());
        }
      }
      richTextValues.push(rowRichText);
    }
    cellRange.setRichTextValues(richTextValues);
  }
  applyRichTextWithLinks(dataRange);

  // 4. Định dạng Banner Tiêu đề
  sheet.getRange("A1:E1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setBackground("#0f172a"); 
  titleCell.setFontColor("#f59e0b");
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 50);

  sheet.getRange("A2:E2").merge();
  var subtitleCell = sheet.getRange("A2");
  subtitleCell.setBackground("#1e293b"); 
  subtitleCell.setFontColor("#cbd5e1");
  subtitleCell.setFontStyle("italic");
  subtitleCell.setFontSize(10);
  subtitleCell.setHorizontalAlignment("center");
  subtitleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(2, 25);
  sheet.setRowHeight(3, 15);

  // 5. Định dạng Header Section (Dòng 4, Dòng 15)
  var sectionRows = [4, 15];
  for (var i = 0; i < sectionRows.length; i++) {
    sheet.getRange(sectionRows[i], 1, 1, 5).merge()
         .setBackground("#334155")
         .setFontColor("#f8fafc")
         .setFontWeight("bold")
         .setFontSize(11)
         .setVerticalAlignment("middle")
         .setHorizontalAlignment("left");
    sheet.setRowHeight(sectionRows[i], 30);
  }

  // 6. Định dạng hàng Tiêu đề Cột (Dòng 5)
  sheet.getRange(5, 1, 1, 5)
       .setBackground("#475569")
       .setFontColor("#ffffff")
       .setFontWeight("bold")
       .setHorizontalAlignment("center")
       .setVerticalAlignment("middle");

  // 7. Định dạng hàng dữ liệu bảng 1 (Dòng 6 đến 13)
  var table1Range = sheet.getRange(6, 1, 8, 5);
  table1Range.setVerticalAlignment("top").setWrap(true);
  sheet.getRange("A6:A13").setHorizontalAlignment("center");
  sheet.getRange("B6:B13").setFontWeight("bold").setFontColor("#334155");

  // Zebra Striping cho bảng 1
  for (var r = 6; r <= 13; r++) {
    var rowRange = sheet.getRange(r, 1, 1, 5);
    if (r % 2 === 0) {
      rowRange.setBackground("#ffffff");
    } else {
      rowRange.setBackground("#f8fafc");
    }
  }

  // 8. Định dạng Phần 2 (Kết luận) (Dòng 16 đến 18)
  for (var r = 16; r <= 18; r++) {
    sheet.getRange(r, 3, 1, 3).merge().setVerticalAlignment("top").setWrap(true);
  }
  sheet.getRange(16, 1, 3, 5).setVerticalAlignment("top").setWrap(true);
  sheet.getRange("A16:A18").setHorizontalAlignment("center");
  sheet.getRange("B16:B18").setFontWeight("bold").setFontColor("#b45309"); // Màu hổ phách
  sheet.getRange(16, 1, 3, 5).setBackground("#f8fafc");

  // 9. Kẻ viền (Border)
  sheet.getRange(5, 1, 9, 5).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange(16, 1, 3, 5).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);

  SpreadsheetApp.flush();
  Logger.log("Đã cập nhật Bảng Nghiên cứu Đối thủ với Link Trực quan và Fixed Bug Format!");
}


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


function createClientInsightReport() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Nghiên Cứu Insight Khách Hàng";
  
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
  
  // 2. Dữ liệu bảng (4 tệp khách hàng lõi)
  var data = [
    ["BÁO CÁO NGHIÊN CỨU INSIGHT KHÁCH HÀNG (CUSTOMER INSIGHTS)", "", "", "", ""],
    ["Dự án: Lưu Gia Restaurant | Phân tích bởi: Đất Cảng Agency", "", "", "", ""],
    ["", "", "", "", ""],
    ["STT", "Tệp Khách Hàng", "Nỗi đau (Pain Point)", "Sự thật ngầm hiểu (Insight)", "Đề xuất Nội dung / Sales"],
    ["1", "Khách Đoàn & Công Ty\n(Corporate / B2B)", "• Khó tìm không gian sức chứa lớn ở trung tâm.\n• Chỗ đỗ xe chật hẹp, khách VIP không có chỗ để ô tô.\n• Lo sợ âm thanh, ánh sáng hội trường kém, sếp phát biểu mất uy tín.\n• Cần xuất hóa đơn (VAT) nhanh, chuẩn.", "Tôi là người tổ chức, tôi cần địa điểm hoành tráng để sếp & nhân viên tự hào, nhưng chi phí phải an toàn, vừa vặn với ngân sách công ty giao phó.", "• PR gói Combo trọn gói (tặng trang trí, MC).\n• Quay video thực tế toàn cảnh bãi đỗ xe và hội trường sức chứa 1000 khách."],
    ["2", "Khách Du Lịch\n(Inbound / Tourist)", "• Sợ nạn chặt chém ở các quán hải sản ven biển.\n• Lo ngại vệ sinh an toàn thực phẩm kém.\n• Cần lên món nhanh vì lịch trình tour bị giới hạn thời gian.", "Tôi đi du lịch để thưởng thức đặc sản địa phương đúng vị, nhưng tôi cần sự an tâm tuyệt đối về chất lượng, an toàn vệ sinh và giá cả minh bạch.", "• Video hải sản tươi sống bơi tại bể, bảng giá niêm yết công khai.\n• Menu đa ngôn ngữ.\n• Chính sách chiết khấu sâu cho cty lữ hành."],
    ["3", "Tiệc Cưới\n(Weddings)", "• Sợ không gian cũ, trần thấp, cột che khuất tầm nhìn.\n• Sợ cỗ cưới 'lèo tèo', nguội lạnh làm mất mặt gia đình.\n• Sợ các 'chi phí ẩn' (tiền điện, phí phục vụ, phí mang đồ uống).", "Đám cưới là chuyện trọng đại. Tôi muốn một không gian lộng lẫy để 'nở mày nở mặt', cỗ ngon để khách khen, và ngân sách chốt cứng không phát sinh.", "• Content Storytelling tình yêu lãng mạn.\n• Quay Macro (cận cảnh) mâm cỗ cưới đầy đặn, bốc khói.\n• Gói Cưới All-in-one không phát sinh phí."],
    ["4", "Khách Lẻ VIP\n(Gia đình, Đối tác)", "• Ghét ồn ào, xô bồ của quán nhậu thông thường.\n• Cần phòng VIP cách âm để bàn chuyện bảo mật.\n• Cần phục vụ tinh tế (rót rượu, bóc hải sản) nhưng không làm gián đoạn câu chuyện.", "Tôi không chỉ mua bữa ăn, tôi mua không gian riêng tư và sự phục vụ tận tậm để thể hiện đẳng cấp, sự tôn trọng với đối tác kinh doanh.", "• Chạy bài PR hệ thống phòng VIP sang trọng.\n• Nhấn mạnh dịch vụ chuẩn 5 sao (nhân viên bóc tôm/cua tại bàn, hầm rượu vang)."]
  ];
  
  // 3. Đổ dữ liệu
  sheet.getRange(1, 1, data.length, data[0].length).setValues(data);
  
  // 4. Format Tiêu đề chính
  sheet.getRange("A1:E1").merge();
  sheet.getRange("A2:E2").merge();
  sheet.getRange("A1:A2")
    .setBackground(primaryColor)
    .setFontColor(accentColor)
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setFontWeight("bold");
  sheet.getRange("A1").setFontSize(16);
  sheet.getRange("A2").setFontSize(11).setFontColor(textColor);
  
  // 5. Format Header Bảng
  var headerRange = sheet.getRange("A4:E4");
  headerRange.setBackground(accentColor)
    .setFontColor(primaryColor)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setWrap(true);
    
  // 6. Format Nội dung Bảng
  var bodyRange = sheet.getRange(5, 1, data.length - 4, data[0].length);
  bodyRange.setBackground(secondaryColor)
    .setFontColor(textColor)
    .setVerticalAlignment("top")
    .setWrap(true);
    
  // Căn giữa cột STT và Tệp Khách hàng
  sheet.getRange(5, 1, data.length - 4, 2).setHorizontalAlignment("center").setVerticalAlignment("middle");
  
  // Căn đều các cột nội dung (Pain point, Insight, Solution)
  sheet.getRange(5, 3, data.length - 4, 3).setHorizontalAlignment("left");
  
  // In đậm chữ Insight để nhấn mạnh
  sheet.getRange(5, 4, data.length - 4, 1).setFontStyle("italic").setFontColor(accentColor);
  
  // 7. Kẻ khung (Borders)
  sheet.getRange(4, 1, data.length - 3, data[0].length).setBorder(true, true, true, true, true, true, accentColor, SpreadsheetApp.BorderStyle.SOLID);
  
  // 8. Chỉnh chiều rộng cột cho đẹp
  sheet.setColumnWidth(1, 50);  // STT
  sheet.setColumnWidth(2, 180); // Tệp KH
  sheet.setColumnWidth(3, 350); // Pain point
  sheet.setColumnWidth(4, 350); // Insight
  sheet.setColumnWidth(5, 300); // Đề xuất
  
  // Đóng băng dòng header
  sheet.setFrozenRows(4);
}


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



