function createNewLifeActionPlanSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Action Plan 3 Tháng";
  var sheet = ss.getSheetByName(sheetName);

  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);

  sheet.setColumnWidth(1, 50);   // STT
  sheet.setColumnWidth(2, 220);  // Giai đoạn
  sheet.setColumnWidth(3, 280);  // Hạng mục
  sheet.setColumnWidth(4, 600);  // Chi tiết / KPI

  var data = [
    ['ACTION PLAN 3 THÁNG TRIỂN KHAI THỰC CHIẾN', '', '', ''],
    ['(Mục tiêu: Đẩy mạnh phễu mồi thu Lead ngay lập tức & Định vị chuyên gia phục hồi)', '', '', ''],
    ['', '', '', ''],
    ['STT', 'Giai đoạn (Timeline)', 'Hạng mục triển khai', 'Chi tiết công việc & Mục tiêu (KPI)'],
    ['1', 'THÁNG 1\n(Đánh Nhanh Thắng Nhanh - Tối Đa Lead)', '1. Khởi tạo "Phễu Mồi" (Tuần 1)', 'Tung ngay offer hấp dẫn để vợt khách: "Miễn phí 100% gói Khám Posture (tư thế) & chẩn đoán đau mỏi với Chuyên gia".\nThiết kế ngay các ấn phẩm quảng cáo cho chiến dịch mồi.'],
    ['', '', '2. Sản xuất Media thần tốc (Tuần 1-2)', 'Chụp ảnh không gian phòng tập, thiết bị, chuyên gia (Hoàn thành gấp trong tuần 1).\nSản xuất ngay 5-10 Video Short xoáy thẳng vào nỗi đau (Đau cổ vai gáy dân văn phòng, đau gối sau tập Gym/Tennis).'],
    ['', '', '3. Vít Ads Chuyển Đổi (Tuần 2-4)', 'Đổ 60% tổng ngân sách truyền thông ngay từ tháng đầu để chạy chiến dịch Tin nhắn (Message) cho Gói mồi.\nTarget hẹp: Tệp thu nhập >15tr, sở thích Golf/Tennis/Ô tô, dân văn phòng bán kính 5-10km.\nKPI: Ra inbox ồ ạt, đưa khách đến phòng tập đo đạc trực tiếp.'],
    ['2', 'THÁNG 2\n(Gia Tăng Niềm Tin & Tối Ưu Chi Phí)', '1. Truyền thông Case Study thật', 'Dùng ngay khách hàng đã đến từ Tháng 1 để quay Video Hành trình phục hồi (Before/After kết quả siêu âm, giảm đau).\nKPI: Đập tan sự hoài nghi của tệp khách hàng còn lưỡng lự (khách xem Ads tháng 1 nhưng chưa mua).'],
    ['', '', '2. Tối ưu vận hành chốt Sale', 'Tinh chỉnh lại kịch bản trả lời Inbox của Fanpage dựa trên hành vi khách hàng tháng 1.\nKPI: Tăng mạnh tỷ lệ Khách hẹn lịch và Có mặt tại cơ sở (Show-up rate).'],
    ['', '', '3. Retargeting (Bám đuổi Ads)', 'Chạy quảng cáo bám đuổi vào tệp khách hàng đã xem video 15s hoặc đã Inbox ở Tháng 1 nhưng chưa chốt.\nCung cấp thêm "Bảng cam kết phục hồi" để thúc giục ra quyết định.'],
    ['3', 'THÁNG 3\n(Bùng Nổ Quy Mô & Mở Rộng)', '1. Khẳng định định vị Chuyên gia', 'Sản xuất Series Video Chuyên Gia phân tích sâu các ca chấn thương khó.\nTặng khách hàng cũ chuỗi Video bài tập tự giãn cơ tại nhà để duy trì sự gắn kết.'],
    ['', '', '2. Chiến dịch Khách giới thiệu Khách', 'Khởi động chương trình Referral: Tặng suất trải nghiệm thư giãn cho người thân/bạn bè của khách hàng đang trị liệu thành công.\nKPI: Lấy khách từ luồng truyền miệng không tốn phí Ads.'],
    ['', '', '3. Scale (Nhân bản) Ads', 'Đẩy mạnh ngân sách vào các chiến dịch đang có giá Lead (CPL) rẻ nhất và tỷ lệ chốt cao nhất ở Tháng 1, 2.\nKPI: Phủ sóng toàn diện tệp trung & cao cấp tại Hải Phòng, lấp đầy công suất phòng tập.']
  ];

  sheet.getRange(1, 1, data.length, 4).setValues(data);

  // Formatting
  sheet.getRange('A1:D1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#27ae60').setFontColor('#ffffff');
  sheet.getRange('A2:D2').merge().setFontStyle('italic').setHorizontalAlignment('center').setBackground('#2ecc71').setFontColor('#ffffff');

  // Table header
  sheet.getRange('A4:D4').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle');

  // Merge cells for Months
  sheet.getRange('B5:B7').merge().setVerticalAlignment('middle').setHorizontalAlignment('center').setFontWeight('bold');
  sheet.getRange('B8:B10').merge().setVerticalAlignment('middle').setHorizontalAlignment('center').setFontWeight('bold');
  sheet.getRange('B11:B13').merge().setVerticalAlignment('middle').setHorizontalAlignment('center').setFontWeight('bold');

  sheet.getRange('A5:A7').merge().setVerticalAlignment('middle').setHorizontalAlignment('center').setFontWeight('bold');
  sheet.getRange('A8:A10').merge().setVerticalAlignment('middle').setHorizontalAlignment('center').setFontWeight('bold');
  sheet.getRange('A11:A13').merge().setVerticalAlignment('middle').setHorizontalAlignment('center').setFontWeight('bold');

  // Bold item names
  sheet.getRange('C5:C13').setFontWeight('bold');

  // Borders
  sheet.getRange('A4:D13').setBorder(true, true, true, true, true, true);

  // Wrap text
  sheet.getRange('A5:D13').setWrap(true).setVerticalAlignment('middle');
  
  // Row Heights for more text
  for (var i = 5; i <= 13; i++) {
    sheet.setRowHeight(i, 80);
  }

  SpreadsheetApp.flush();
}
