/**
 * Google Apps Script - TẠO VÀ ĐỊNH DẠNG MẪU CLIENT BRIEF LƯU GIA RESTAURANT
 * Giao diện sang trọng: Obsidian & Amber Gold
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S) và chọn hàm "createLuuGiaCompleteBriefSheet" để chạy.
 * 5. Một sheet mới có tên "Brief Luu Gia" sẽ được tạo ra với đầy đủ thông tin định dạng đẹp mắt.
 */

function createLuuGiaCompleteBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Brief Lưu Gia";
  var sheet = ss.getSheetByName(sheetName);

  // Khắc phục lỗi "Không thể xóa tất cả trang tính" bằng cách tạo sheet tạm trước khi xóa
  if (sheet) {
    var tempSheet = ss.insertSheet("temp_luugia_sheet_holder");
    ss.deleteSheet(sheet);
    sheet = ss.insertSheet(sheetName);
    ss.deleteSheet(tempSheet);
  } else {
    sheet = ss.insertSheet(sheetName);
  }

  // Thiết lập phông chữ đồng bộ cho toàn bộ bảng tính
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");

  // 1. Định dạng chiều rộng các cột (rộng rãi, chuyên nghiệp)
  sheet.setColumnWidth(1, 60);   // STT
  sheet.setColumnWidth(2, 350);  // Tiêu chí khảo sát
  sheet.setColumnWidth(3, 750);  // Nội dung phản hồi từ Client

  // 2. Dữ liệu Brief đã điền đủ thông tin thật
  var data = [
    ["CLIENT BRIEFING - THƯƠNG HIỆU: LƯU GIA RESTAURANT", "", ""],
    ["Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số", "", ""],
    ["", "", ""],
    ["I. THÔNG TIN CHUNG THƯƠNG HIỆU", "", ""],
    ["1", "Tên doanh nghiệp/Thương hiệu", "Trung tâm Hội nghị Tiệc cưới Lưu Gia (Lưu Gia Restaurant)"],
    ["2", "Ngành hàng/Dịch vụ kinh doanh", "Nhà hàng, Trung tâm hội nghị, Tiệc cưới. Đặt tiệc, tổ chức sự kiện, hải sản tươi sống, nấu ăn theo nhu cầu."],
    ["3", "Mô hình vận hành", "Cung cấp không gian VIP (6 phòng), 2 hội trường lớn (70-200 khách), tiệc cưới quy mô dưới 300 khách."],
    ["4", "Người đại diện làm việc", "Anh Tùng"],
    ["5", "Số điện thoại liên hệ", "'0889839719 - Zalo: 0349802142"],
    ["6", "Địa chỉ Cơ sở", "35 Nguyễn Đức Cảnh, Hải Phòng"],
    ["7", "Các kênh truyền thông hiện tại", "• [Link Facebook](https://www.facebook.com/LuuGiaPalace/)\n• [Link TikTok Anh Tùng](https://www.tiktok.com/@tungluugia)\n• [Link Instagram](https://www.instagram.com/explore/locations/273348183046284/trung-tam-hi-ngh-tic-ci-lu-gia-palace/)\n• [Link Map](https://www.google.com/maps/search/?api=1&query=Luu+Gia+Palace+35+Nguyen+Duc+Canh+Hai+Phong)\n• Hiện trạng: Đang làm thương hiệu cá nhân, sản xuất video nhanh, làm theo cảm hứng."],
    ["II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI", "", ""],
    ["1", "Mục tiêu Chiến dịch", "• Mục tiêu cốt lõi: Tăng nhận diện thương hiệu và tạo ra Lead (tập trung mảng Hội thảo / Tiệc). Đẩy khách lẻ và hướng tới đối tượng muốn tổ chức tiệc nơi sang trọng. Lấp đầy 6 phòng VIP.\n• KPI mong muốn: Đạt 50-60% doanh thu tổng vào cuối năm; ngày 3-4 tiệc (quy mô 70-200 khách); bán sản phẩm phễu: Combo 200k/người (chưa tính nước uống), bill từ 3 triệu trở lên."],
    ["2", "Sản phẩm & Lợi thế Cạnh tranh", "• Đặc thù sản phẩm: Mức giá trung bình từ 200k - 400k (khách lẻ).\n• Lợi thế bán hàng độc nhất (USP):\n- Miễn phí tổ chức tiệc hợp, âm thanh, ánh sáng.\n- 6 phòng VIP view đẹp nhìn ra hồ cạn (Tặng gói decor sinh nhật, party...). Có gói decor riêng cho chủ tiệc VIP.\n- View đẹp nhất Hải Phòng, nhìn toàn bộ dải trung tâm, hồ Tam Bạc.\n- Có yếu tố lịch sử (tiền thân là nhà hàng Ngư Trường)."],
    ["3", "Chân dung Khách hàng", "• Khách lẻ: Đến ăn vì món ngon, muốn trải nghiệm không gian bớt phô trương.\n• Khách đặt tiệc: Cần biết tiệc tổ chức ra sao, có ý nghĩa, không ồn ào.\n• Khách nữ lớn tuổi: Hỏi kỹ, cần có chương trình dành riêng cho họ.\n• Độ tuổi: 25-34 và 35+ (Nam & Nữ). Khách có trẻ con. Vị trí địa lý: Hải Phòng."],
    ["4", "Bối cảnh Thị trường & Đối thủ", "• Top 3 đối thủ cạnh tranh trực tiếp tại Hải Phòng:\n1. Talata:\n- [Link Website](https://talataseafood.com/)\n- [Link Facebook](https://www.facebook.com/TalataSeafoodRestaurant)\n- [Link Map](https://www.google.com/maps/search/?api=1&query=Talata+Seafood+Restaurant+20+Minh+Khai+Hai+Phong) (20 Minh Khai, Hồng Bàng)"],
    ["", "", "2. Pandora Center Hải Phòng:\n- [Link Website](https://pandoracenter.com.vn/)\n- [Link Facebook](https://www.facebook.com/Pandora.Center.HP/)\n- [Link Map](https://www.google.com/maps/search/?api=1&query=Pandora+Center+12+Vo+Nguyen+Giap+Hai+Phong) (12 Võ Nguyên Giáp, Lê Chân)"],
    ["", "", "3. Gia Viên:\n- [Link Website](https://giavienrestaurant.com/)\n- [Link Facebook](https://www.facebook.com/GiaVienRestaurantandEventCentre)\n- [Link Map](https://www.google.com/maps/search/?api=1&query=Gia+Vien+2B+Bach+Dang+Hai+Phong) (2B Bạch Đằng, Hồng Bàng)"],
    ["5", "Ngân sách & Lộ trình triển khai", "• Tổng ngân sách chiến dịch: 50.000.000 - 70.000.000 VNĐ / tháng.\n• Lộ trình: Đang cập nhật thêm."],
    ["III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH", "", ""],
    ["1", "Phong cách truyền thông & Nhận diện", "• Tone & Mood: Thực tế, không hoa mỹ. Tập trung vào sản phẩm thực tế, đồ ăn ngon, sang trọng nhưng không phô trương.\n• Định hướng Content:\n- Truyền thông chủ động (Chạy Ads TikTok, FB, Google).\n- Seeding, Review từ khách hàng thực tế (khách tự tạo review), Book KOC.\n- Khai thác thương hiệu cá nhân (người đại diện). Cần video có kỹ năng giao tiếp và phỏng vấn trực tiếp khách hàng.\n• Điều tối kỵ (Don'ts): Tuyệt đối không hoa mỹ, không nói quá về sản phẩm.\n• Yêu cầu thêm: Khách hàng đang có quá nhiều đầu việc, cần đối tác agency giúp sắp xếp đầu ra marketing một cách ổn thỏa."]
  ];

  // 3. Đổ dữ liệu vào sheet
  var range = sheet.getRange(1, 1, data.length, 3);
  range.setValues(data);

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
  applyRichTextWithLinks(range);

  // 4. Định dạng Banner Tiêu đề chính (Dòng 1) - Obsidian & Amber Gold
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setBackground("#0f172a"); // Nền tối Obsidian
  titleCell.setFontColor("#f59e0b"); // Chữ vàng hổ phách Amber Gold
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 50);

  // Banner Tiêu đề phụ (Dòng 2)
  sheet.getRange("A2:C2").merge();
  var subtitleCell = sheet.getRange("A2");
  subtitleCell.setBackground("#1e293b"); // Slate đậm
  subtitleCell.setFontColor("#cbd5e1"); // Xám sáng
  subtitleCell.setFontStyle("italic");
  subtitleCell.setFontSize(10);
  subtitleCell.setHorizontalAlignment("center");
  subtitleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(2, 25);

  // Hàng 3 để trống làm khoảng thở
  sheet.setRowHeight(3, 15);

  // 5. Định dạng các Header của Section chính (Hàng 4, Hàng 12, Hàng 20)
  var sectionRows = [4, 12, 20];
  for (var i = 0; i < sectionRows.length; i++) {
    var r = sectionRows[i];
    sheet.getRange(r, 1, 1, 3).merge()
         .setBackground("#334155") // Slate trung bình
         .setFontColor("#f8fafc")  // Chữ trắng sáng
         .setFontWeight("bold")
         .setFontSize(11)
         .setVerticalAlignment("middle")
         .setHorizontalAlignment("left");
    sheet.setRowHeight(r, 30);
  }

  // 6. Định dạng hàng dữ liệu
  sheet.getRange(4, 1, data.length - 3, 3).setVerticalAlignment("top").setWrap(true);

  // Merge cột A và B cho dòng Bối cảnh Thị trường để gộp 3 dòng đối thủ
  sheet.getRange("A16:A18").merge().setVerticalAlignment("top");
  sheet.getRange("B16:B18").merge().setVerticalAlignment("top");

  // Căn giữa cột STT
  sheet.getRange("A5:A11").setHorizontalAlignment("center");
  sheet.getRange("A13:A19").setHorizontalAlignment("center");
  sheet.getRange("A21").setHorizontalAlignment("center");

  // Định dạng in đậm cột Tiêu chí (Cột B)
  sheet.getRange("B5:B11").setFontWeight("bold").setFontColor("#475569");
  sheet.getRange("B13:B19").setFontWeight("bold").setFontColor("#475569");
  sheet.getRange("B21").setFontWeight("bold").setFontColor("#475569");

  // Định dạng số điện thoại ở cột C hàng 9 là kiểu text
  sheet.getRange(9, 3).setNumberFormat("@");

  // Áp dụng Zebra striping (Màu nền xen kẽ nhẹ nhàng) cho các dòng dữ liệu để tăng tính thẩm mỹ
  var dataBlocks = [
    [5], [6], [7], [8], [9], [10], [11], // Phần I
    [13], [14], [15], [16, 17, 18], [19], // Phần II
    [21] // Phần III
  ];
  for (var k = 0; k < dataBlocks.length; k++) {
    var color = (k % 2 === 0) ? "#ffffff" : "#f8fafc";
    for (var m = 0; m < dataBlocks[k].length; m++) {
      var r = dataBlocks[k][m];
      sheet.getRange(r, 1, 1, 3).setBackground(color);
    }
  }

  // 7. Kẻ viền (Border) màu xám mờ tinh tế
  var borderRange = sheet.getRange(4, 1, data.length - 3, 3);
  borderRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);

  // 8. Tự động điều chỉnh chiều cao của dòng dữ liệu
  
  SpreadsheetApp.flush();
  Logger.log("Đã cập nhật thành công Brief Luu Gia Restaurant!");
}
