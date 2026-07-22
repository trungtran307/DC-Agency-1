function xuatContentPillarFujisync() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Content Pillar & Angle";
  var sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear(); 
  }

  // 1. Cấu hình tiêu đề lớn
  sheet.getRange("A1:C1").merge().setValue("BẢNG PHÂN TÍCH CONTENT PILLAR & ANGLE - FUJISYNC HẢI PHÒNG");
  sheet.getRange("A1").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle").setBackground("#1C4587").setFontColor("#FFFFFF");
  sheet.setRowHeight(1, 40);

  // 2. Data Mảng (Chuẩn văn phong thực chiến, đi sát vào các angle cụ thể)
  var rawData = [
    ["PILLAR 1: SIÊU BẢN ĐỊA & BẰNG CHỨNG THÉP (SOCIAL PROOF) - Tỷ trọng 40%", "", ""],
    ["", "Mục đích Pillar", "Xóa bỏ sự hoài nghi của khách hàng về review ảo (seeding) của đối thủ. Tạo sự gần gũi, quen thuộc để khách hàng thấy hình ảnh của chính mình trong đó."],
    ["1.1", "Nhật ký giao hàng tận ngõ hẻm", "• Nội dung: Kể câu chuyện thực tế về hành trình giao ghế đến nhà khách hàng tại các khu vực cụ thể của Hải Phòng.\n• Cách làm: Chụp ảnh/quay video thật 100% bằng điện thoại. Thấy rõ xe tải Fujisync, thấy rõ ngõ hẻm quen thuộc.\n• Tiêu đề ví dụ: \"Vượt mưa dông, chuyến xe Fujisync len lỏi ngõ nhỏ Cát Bi mang món quà sức khỏe đến tay bác Hòa.\""],
    ["1.2", "Tiếng nói từ người thật (Local Testimonial)", "• Nội dung: Video phỏng vấn ngắn (15-30s) quay ngay tại phòng khách nhà khách hàng sau khi lắp máy xong.\n• Cách làm: Hỏi những câu chân chất: \"Cô/Chú ngồi thấy êm không?\", \"Thợ nhà cháu lắp đặt có nhiệt tình không?\". Để khách tự do trả lời bằng giọng Hải Phòng gốc.\n• Tiêu đề ví dụ: \"Chú Hưng (Lê Chân) chia sẻ cảm nhận sau 3 ngày dùng thử: Đau mỏi vai gáy đỡ hẳn, thợ thì ngoan ngoãn.\""],
    ["1.3", "Chuyện ở Showroom 59 Tôn Đức Thắng", "• Nội dung: Kéo traffic về cửa hàng (Drive-to-Store) bằng hình ảnh khách ghé qua nằm thử ghế và nhận quà.\n• Cách làm: Check-in khách trải nghiệm mộc mạc, không set-up màu mè.\n• Tiêu đề ví dụ: \"Chị Linh tạt qua 59 Tôn Đức Thắng nằm thử 15 phút giờ nghỉ trưa, chốt ngay mã X tặng mẹ, rinh luôn chai xịt bảo dưỡng.\""],

    ["PILLAR 2: DỊCH VỤ CHUẨN ĐIỆN MÁY XANH (PEACE OF MIND) - Tỷ trọng 30%", "", ""],
    ["", "Mục đích Pillar", "Đánh trực diện vào tử huyệt \"Bảo hành xa, ngâm máy\" của đối thủ. Bán sự an tâm tuyệt đối cho khách."],
    ["2.1", "Tốc độ \"4 Giờ Tận Giường\"", "• Nội dung: Truyền thông thông điệp đanh thép về năng lực xử lý sự cố tại địa phương.\n• Cách làm: Chạy ảnh/video cam kết với câu chữ đậm chất sòng phẳng.\n• Tiêu đề ví dụ: \"Mua ghế sợ hỏng không ai sửa? Ở Fujisync, gọi là thợ Hải Phòng có mặt trong 2-4 tiếng, tuyệt đối không bắt khách chờ chuyển máy đi Hà Nội.\""],
    ["2.2", "Chuyện nghề áo xanh", "• Nội dung: Cho khách hàng thấy \"người thật việc thật\" của đội ngũ kỹ thuật.\n• Cách làm: Các video hậu trường quay lén thợ đang lúi húi thay da, lau chùi bảo dưỡng ghế nhễ nhại mồ hôi.\n• Tiêu đề ví dụ: \"Chiếc ghế 3 năm tuổi được thợ Fujisync 'tắm rửa' thay da mới tinh tươm ngay tại phòng khách nhà bác Hải (Thủy Nguyên).\""],
    ["2.3", "Giải mã chính sách bảo hành chính hãng", "• Nội dung: Làm rõ các điều khoản bảo hành một cách minh bạch, không cài cắm \"ngôn ngữ luật sư\".\n• Cách làm: Thiết kế Infographic đơn giản: Hỏng da thì sao? Lỗi bo mạch thì sao?\n• Tiêu đề ví dụ: \"Mua ghế Fujisync: Bảo hành chính hãng tại nhà là gồm những gì? Nói không với đánh tráo khái niệm.\""],

    ["PILLAR 3: SẢN PHẨM & GIÁ TRỊ THẬT (TRUST) - Tỷ trọng 30%", "", ""],
    ["", "Mục đích Pillar", "Tuyên chiến với vấn nạn làm \"giá ảo\" và các tính năng hoa mỹ. Đưa sản phẩm về đúng giá trị y khoa."],
    ["3.1", "Góc Chuyên Gia Local (Nhân viên KOC)", "• Nội dung: Giáo dục thị trường về cách chọn ghế đúng bệnh, đúng người.\n• Cách làm: Nhân viên showroom lên sóng dạng short-video (Tiktok/Reels), mặc áo đồng phục tư vấn rành mạch, chân thật. Dẹp bỏ KOLs xa vời.\n• Tiêu đề ví dụ: \"Con lăn 4D thật và 4D giả khác nhau chỗ nào? Anh Dũng (Quản lý showroom Tôn Đức Thắng) bóc tách chi tiết để khách không bị lừa.\""],
    ["3.2", "Bán giá trị thật - Nói không với Giá Ảo", "• Nội dung: Bóc trần sự thật về các chiêu trò giảm giá sâu của thị trường.\n• Cách làm: Bài viết dạng Text dài chuyên sâu (Long-form) hoặc dạng So sánh song song.\n• Tiêu đề ví dụ: \"Tại sao Fujisync không bao giờ treo biển Giảm Sốc 35 Triệu? Chúng tôi bán giá trị trị liệu thật, không bắt khách trả tiền cho mác giá ảo.\""],
    ["3.3", "Công năng thấu hiểu người già", "• Nội dung: Tập trung review vào các phím bấm vật lý nhanh, thao tác đơn giản, phù hợp với mắt kém tay run của người lớn tuổi.\n• Cách làm: Quay video cận cảnh màn hình và phím bấm phụ.\n• Tiêu đề ví dụ: \"Chưa đầy 3 giây để kích hoạt bài massage trị liệu xương khớp cho người già, không cần mò mẫm phím tiếng Anh.\""]
  ];

  // 3. Đổ dữ liệu và Format
  var startRow = 3;
  
  for (var i = 0; i < rawData.length; i++) {
    var row = rawData[i];
    var isMainHeader = (row[1] === "" && row[2] === ""); // Là hàng Pillar lớn
    var isSubHeader = (row[0] === ""); // Là hàng "Mục đích"
    
    // Ghi dữ liệu
    sheet.getRange(startRow + i, 1).setValue(row[0]);
    sheet.getRange(startRow + i, 2).setValue(row[1]);
    sheet.getRange(startRow + i, 3).setValue(row[2]);

    // Format chung (Wrap text, kẻ viền)
    var range = sheet.getRange(startRow + i, 1, 1, 3);
    range.setVerticalAlignment("top").setWrap(true);
    range.setBorder(true, true, true, true, true, true);

    if (isMainHeader) {
      // Dòng tiêu đề Pillar (Merge 3 cột)
      sheet.getRange(startRow + i, 1, 1, 3).merge();
      sheet.getRange(startRow + i, 1).setFontWeight("bold").setBackground("#2B5C9D").setFontColor("#FFFFFF"); // Màu xanh lạnh chuyên nghiệp
    } else if (isSubHeader) {
      // Dòng Mục đích (Highlight nhẹ để phân cách)
      sheet.getRange(startRow + i, 1).setBackground("#F8F9FA");
      sheet.getRange(startRow + i, 2).setFontStyle("italic").setFontWeight("bold").setBackground("#E2E8F0").setFontColor("#1A365D");
      sheet.getRange(startRow + i, 3).setFontStyle("italic").setBackground("#E2E8F0").setFontColor("#1A365D");
    } else {
      // Dòng Angle bình thường
      sheet.getRange(startRow + i, 1).setHorizontalAlignment("center").setFontWeight("bold"); // Mã số Angle
      sheet.getRange(startRow + i, 2).setFontWeight("bold").setBackground("#F0F4F8"); // Tên Angle
    }
  }

  // 4. Set độ rộng cột cho bảng
  sheet.setColumnWidth(1, 60);  // Cột STT/Mã số
  sheet.setColumnWidth(2, 280); // Cột Góc Khai Thác (Angle)
  sheet.setColumnWidth(3, 650); // Cột Nội dung chi tiết
}
