function createNewLifeContentPillarSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Ma Trận Nội Dung (Pillar)";
  var sheet = ss.getSheetByName(sheetName);

  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);

  sheet.setColumnWidth(1, 40);   // STT
  sheet.setColumnWidth(2, 200);  // Tuyến Nội Dung
  sheet.setColumnWidth(3, 100);  // Tỷ trọng
  sheet.setColumnWidth(4, 250);  // Mục Đích & Định Dạng
  sheet.setColumnWidth(5, 350);  // Ý Tưởng Triển Khai (Angles)
  sheet.setColumnWidth(6, 350);  // Demo Tiêu Đề

  var data = [
    ['MA TRẬN NỘI DUNG (CONTENT PILLAR): NewLife', '', '', '', '', ''],
    ['(Định vị: Trung tâm Phục hồi Cơ bắp & Trị liệu Thể thao chuẩn Y Khoa)', '', '', '', '', ''],
    ['', '', '', '', '', ''],
    ['STT', 'TUYẾN NỘI DUNG (PILLAR)', 'TỶ TRỌNG', 'MỤC ĐÍCH & ĐỊNH DẠNG', 'Ý TƯỞNG TRIỂN KHAI (ANGLES)', 'DEMO TIÊU ĐỀ THỰC TẾ'],
    [
      '1', 
      'GIÁO DỤC NHẬN THỨC\n(Educate / Chuyên gia)', 
      '40%', 
      'Mục đích: Thay đổi tư duy "đau đâu xoa đấy". Nhận thức tầm quan trọng của trị liệu tận gốc.\n\nĐịnh dạng: Video Short (Chuyên gia giải đáp), Infographic.', 
      '- Giải mã nguyên nhân thực sự gây đau mỏi (yếu cơ, sai tư thế).\n- Sự khác biệt giữa Massage thư giãn và Trị liệu phục hồi.\n- Nhận biết dấu hiệu chấn thương thể thao sớm.', 
      '- "Vì sao đi gội đầu dưỡng sinh hàng tuần nhưng cổ vai gáy vẫn đau rã rời?"\n- "3 lỗi sai tư thế ngồi máy tính khiến cột sống lão hóa trước 40 tuổi."\n- "Dấu hiệu cảnh báo khớp gối đang \'kêu cứu\' sau mỗi trận Tennis."'
    ],
    [
      '2', 
      'THUYẾT PHỤC & CHUYỂN ĐỔI\n(Convince / Case Study)', 
      '40%', 
      'Mục đích: Tạo niềm tin tuyệt đối bằng kết quả thực. Thúc đẩy khách hàng đăng ký trải nghiệm.\n\nĐịnh dạng: Phỏng vấn khách hàng, Before-After, Livestream.', 
      '- Hành trình phục hồi thực tế của khách hàng (Storytelling).\n- Cận cảnh 1 buổi trị liệu 1-1 thực tế tại phòng khám.\n- Bảng cam kết hiệu quả bằng văn bản.', 
      '- "Hành trình phục hồi chấn thương bả vai của anh trưởng phòng sau 3 tuần."\n- "Theo chân khách hàng trải nghiệm 60 phút trị liệu chuyên sâu tại NewLife."\n- "Kết quả siêu âm trước và sau 1 liệu trình phục hồi chấn thương bả vai."'
    ],
    [
      '3', 
      'BRANDING & NIỀM TIN\n(Trust / Inspire)', 
      '20%', 
      'Mục đích: Khẳng định định vị chuyên môn cao, không gian hiện đại, mang lại sự riêng tư và thoải mái tối đa.\n\nĐịnh dạng: Album ảnh không gian, Cinematic Video.', 
      '- Review không gian phòng tập riêng tư.\n- Chân dung đội ngũ Chuyên gia/Bác sĩ.\n- Các bài tập tại nhà hỗ trợ khách hàng tự duy trì sức khỏe.', 
      '- "Không gian phòng tập hiện đại, riêng tư tại Hải Phòng có gì?"\n- "Gặp gỡ đội ngũ Chuyên gia đứng sau các phác đồ phục hồi tại NewLife."\n- "3 bài tập giãn cơ tại nhà dành riêng cho dân văn phòng bận rộn."'
    ]
  ];

  sheet.getRange(1, 1, data.length, 6).setValues(data);

  // Formatting
  sheet.getRange('A1:F1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#2980b9').setFontColor('#ffffff');
  sheet.getRange('A2:F2').merge().setFontStyle('italic').setHorizontalAlignment('center');

  sheet.getRange('A4:F4').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('A5:A7').setHorizontalAlignment('center').setFontWeight('bold');
  sheet.getRange('B5:B7').setFontWeight('bold').setHorizontalAlignment('center');
  sheet.getRange('C5:C7').setFontWeight('bold').setHorizontalAlignment('center').setFontSize(14).setFontColor('#c0392b');

  sheet.getRange('A4:F7').setVerticalAlignment('top').setWrap(true);
  
  sheet.getRange('A4:F7').setBorder(true, true, true, true, true, true);
  
  // Set độ cao dòng cho dễ đọc
  sheet.setRowHeight(5, 120); 
  sheet.setRowHeight(6, 120);  
  sheet.setRowHeight(7, 120);  

  SpreadsheetApp.flush();
}
