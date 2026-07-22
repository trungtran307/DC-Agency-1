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
