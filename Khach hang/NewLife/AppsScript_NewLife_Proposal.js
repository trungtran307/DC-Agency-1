function createNewLifeMasterProposalSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Master Proposal";
  var sheet = ss.getSheetByName(sheetName);

  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);

  sheet.setColumnWidth(1, 50);   // STT
  sheet.setColumnWidth(2, 250);  // Hạng mục
  sheet.setColumnWidth(3, 600);  // Chi tiết triển khai

  var data = [
    ['MASTER PROPOSAL TƯ VẤN CHIẾN LƯỢC', '', ''],
    ['(Dành cho: Trung tâm Phục hồi Cơ bắp NewLife - Đại diện: Anh Toản)', '', ''],
    ['Mục tiêu: Xây dựng định vị chuyên gia, thu hút Lead chất lượng | Thực hiện: Đất Cảng Agency', '', ''],
    ['', '', ''],
    ['I. TÓM TẮT CHIẾN LƯỢC (STRATEGY SUMMARY)', '', ''],
    ['STT', 'Hạng mục cốt lõi', 'Chi tiết triển khai'],
    ['1', 'Vấn đề & Cơ hội', '- Khách hàng tốn nhiều tiền đi massage, spa xoa bóp nhưng chỉ đỡ tạm thời, không khỏi dứt điểm.\n- Lỗ hổng thị trường: Ít nơi có lộ trình kết hợp Trị liệu + Tập luyện chuyên sâu tại Hải Phòng.'],
    ['2', 'Định vị chiến lược', 'BIG IDEA: "CHUYÊN GIA PHỤC HỒI CƠ BẮP - CHỮA LÀNH TẬN GỐC, TRỊ LIỆU 3 TRONG 1"'],
    ['3', 'Cam kết thương hiệu', 'Lộ trình rõ ràng, chẩn đoán đúng bệnh - Bảng cam kết hiệu quả bằng văn bản.'],
    ['', '', ''],
    ['II. KẾ HOẠCH HÀNH ĐỘNG (3 THÁNG)', '', ''],
    ['STT', 'Hạng mục thực thi', 'Chi tiết công việc'],
    ['1', 'Chuẩn hóa Nhận diện & Hình ảnh', '- Concept chụp ảnh Không gian phòng tập, phòng trị liệu và Đội ngũ chuyên gia.\n- Thiết kế lại Cover, Avatar Fanpage chuyên nghiệp.'],
    ['2', 'Sản xuất Media (Video Short)', '- Gói Tiêu chuẩn (15 Video/tháng): Chuyên gia phân tích tư thế, Case study phục hồi, Trải nghiệm khách hàng.\n- Option Cơ bản (5 Video/tháng).'],
    ['3', 'Quản trị Fanpage đa luồng', '- Content Pillar 40-40-20 (Giáo dục - Chuyển đổi - Branding).\n- 15 bài/tháng (Hình ảnh thiết kế chuyên nghiệp, Infographic bài tập).'],
    ['4', 'Chạy Ads', '- Phân phối Video Case Study và Gói Khám Posture miễn phí tới tệp thu nhập >15tr, mê thể thao, dân văn phòng tại Hải Phòng.'],
    ['', '', ''],
    ['III. CAM KẾT CỦA ĐẤT CẢNG AGENCY', '', ''],
    ['', 'Truyền thông Chân thực', 'Sử dụng case study thật, hình ảnh chuyên gia thật. Không dùng hình mạng "sống ảo".'],
    ['', 'Minh bạch Ngân sách', 'NewLife nắm quyền theo dõi tài khoản quảng cáo 24/7.'],
    ['', 'Tối ưu Chuyển đổi', 'Bám sát tỷ lệ chuyển đổi từ Inbox sang Đặt lịch hẹn khám/trị liệu.']
  ];

  sheet.getRange(1, 1, data.length, 3).setValues(data);

  sheet.getRange('A1:C1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#2980b9').setFontColor('#ffffff');
  sheet.getRange('A2:C2').merge().setFontStyle('italic').setHorizontalAlignment('center').setBackground('#2980b9').setFontColor('#ffffff');
  sheet.getRange('A3:C3').merge().setFontWeight('bold').setHorizontalAlignment('center').setBackground('#34495e').setFontColor('#ffffff');

  var headers = ['A5:C5', 'A11:C11', 'A18:C18'];
  for (var i = 0; i < headers.length; i++) {
    sheet.getRange(headers[i]).merge().setFontWeight('bold').setFontSize(12).setBackground('#f39c12').setFontColor('#ffffff');
  }

  sheet.getRange('A6:C6').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.getRange('A12:C12').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('A7:B9').setFontWeight('bold');
  sheet.getRange('A13:B16').setFontWeight('bold');
  sheet.getRange('B19:B21').setFontWeight('bold');

  sheet.getRange('A5:C21').setVerticalAlignment('middle').setWrap(true);
  sheet.getRange('A7:A9').setHorizontalAlignment('center');
  sheet.getRange('A13:A16').setHorizontalAlignment('center');

  sheet.getRange('A6:C9').setBorder(true, true, true, true, true, true);
  sheet.getRange('A12:C16').setBorder(true, true, true, true, true, true);
  sheet.getRange('B19:C21').setBorder(true, true, true, true, true, true);
  
  sheet.setRowHeight(7, 60);
  sheet.setRowHeight(13, 60);
  sheet.setRowHeight(14, 80);
  sheet.setRowHeight(15, 60);
  sheet.setRowHeight(19, 40);
  sheet.setRowHeight(20, 40);

  sheet.getRange('C9').setFontWeight('bold').setFontColor('#c0392b');

  SpreadsheetApp.flush();
}
