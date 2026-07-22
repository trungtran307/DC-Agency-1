function createHappyHomeProposalSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Proposal & Báo Giá";
  var sheet = ss.getSheetByName(sheetName);

  // Xóa nếu đã tồn tại
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  // Tạo sheet mới
  sheet = ss.insertSheet(sheetName);

  // 1. Định dạng các cột
  sheet.setColumnWidth(1, 50);   // STT
  sheet.setColumnWidth(2, 250);  // Hạng mục
  sheet.setColumnWidth(3, 500);  // Chi tiết triển khai
  sheet.setColumnWidth(4, 200);  // Báo giá

  // 2. Chuẩn bị dữ liệu từ Bản Proposal
  var data = [
    ['PROPOSAL TƯ VẤN CHIẾN LƯỢC & BÁO GIÁ', '', '', ''],
    ['(Dành cho: Xưởng Nội thất Happy Home - Đại diện: Anh Phong)', '', '', ''],
    ['Mục tiêu: Tạo Lead trực tiếp, xây dựng thương hiệu từ gốc | Thực hiện: Đất Cảng Agency', '', '', ''],
    ['', '', '', ''],
    ['I. TÓM TẮT CHIẾN LƯỢC (STRATEGY SUMMARY)', '', '', ''],
    ['STT', 'Hạng mục cốt lõi', 'Chi tiết triển khai', 'Ghi chú'],
    ['1', 'Vấn đề & Cơ hội', '- Khách hàng rất khao khát tìm xưởng sản xuất gốc, đa chất liệu để tối ưu chi phí.\n- Sợ bị các showroom lớn chênh giá, sợ bị "treo đầu dê bán thịt chó".', 'Đánh thẳng vào tệp B2C và B2B.'],
    ['2', 'Định vị chiến lược', 'BIG IDEA: "XƯỞNG NỘI THẤT THỰC CHIẾN - MAY ĐO ĐA CHẤT LIỆU, GIÁ TẬN GỐC"', 'Không làm bộ mặt ảo, tập trung vào sự chân thực.'],
    ['3', 'Cam kết thương hiệu', 'Cam kết thép đập tan sự hoài nghi: "Sai 1 tấm gỗ, xưởng không lấy tiền".', 'Tạo Trust tuyệt đối.'],
    ['', '', '', ''],
    ['II. KẾ HOẠCH HÀNH ĐỘNG & BÁO GIÁ (3 THÁNG)', '', '', ''],
    ['STT', 'Hạng mục thực thi', 'Chi tiết công việc', 'Ngân sách dự kiến'],
    ['1', 'Khởi tạo Nhận diện thương hiệu', '- Thiết kế Logo (3 Options).\n- Cập nhật Avatar, Cover Fanpage chuẩn chỉnh.\n- Thiết kế Namecard cho Anh Phong.', '3.499.000 VNĐ\n(Chỉ thu 1 lần)'],
    ['2', 'Vũ khí Media Thực Chiến', '- Gói Tiêu chuẩn: Quay 15 Video Short/tháng. Zoom cận cảnh máy, đo đạc, review gỗ.\n- Option Cơ bản: Quay 5 Video Short/tháng.', 'Gói 15 Video: 12.499.000 đ/tháng\nGói 5 Video: 4.999.000 đ/tháng'],
    ['3', 'Quản trị Fanpage Đa luồng', '- Quản lý nội dung 15 bài/tháng trên Fanpage.\n- Báo giá may đo theo ngân sách, Báo giá gia công CNC cho thợ, Nhật ký thi công.', '6.499.000 VNĐ / tháng'],
    ['4', 'Quản lý Quảng Cáo - Đẩy Số', '- Dùng Video thực chiến để chạy Ads bám đuổi tệp khách 25+ đang tìm hiểu xây sửa nhà, thiết kế nội thất tại Hải Phòng.', 'Phí Agency: 10%\ntrên tổng NS Ads'],
    ['', '', '', ''],
    ['III. TỔNG KẾT NGÂN SÁCH DỰ KIẾN', '', '', ''],
    ['', 'Phí Khởi tạo ban đầu', 'Áp dụng cho tháng đầu tiên (Thiết kế Logo, định vị)', '3.499.000 VNĐ'],
    ['', 'Phí Duy trì vận hành', 'Bao gồm chi phí Media sản xuất Video + Chăm sóc Fanpage', 'Gói Tiêu chuẩn: 18.998.000 đ/tháng\nGói Cơ bản: 11.498.000 đ/tháng'],
    ['', 'Phí chạy Quảng cáo (Ads)', 'Ngân sách do Xưởng tự quyết định. (Khuyến nghị: ~10.000.000đ/tháng, nạp thẳng Facebook, chia làm 4 chiến dịch nhỏ, mỗi chiến dịch 2.500.000đ)', '10% phí dịch vụ'],
    ['', '', '', ''],
    ['IV. CAM KẾT CỦA ĐẤT CẢNG AGENCY', '', '', ''],
    ['', 'Tuyệt đối KHÔNG Sống Ảo', 'Không sử dụng hình ảnh 3D copy mạng. 100% hình ảnh/video tự quay hoặc tự render (chính chủ).', ''],
    ['', 'Minh bạch 100%', 'Khách hàng được trực tiếp xem tài khoản Ads, nắm rõ từng đồng chi phí phân bổ.', ''],
    ['', 'Tối ưu Thực chiến', 'Bám sát mục tiêu ra Lead, A/B Testing kịch bản liên tục để giảm chi phí/Tin nhắn xuống mức thấp nhất.', '']
  ];

  // 3. Ghi dữ liệu vào sheet
  sheet.getRange(1, 1, data.length, 4).setValues(data);

  // 4. Định dạng màu sắc & Font chữ
  sheet.getRange('A1:D1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#c0392b').setFontColor('#ffffff');
  sheet.getRange('A2:D2').merge().setFontStyle('italic').setHorizontalAlignment('center').setBackground('#c0392b').setFontColor('#ffffff');
  sheet.getRange('A3:D3').merge().setFontWeight('bold').setHorizontalAlignment('center').setBackground('#e74c3c').setFontColor('#ffffff');

  // Các Heading (I, II, III, IV)
  var headers = ['A5:D5', 'A11:D11', 'A18:D18', 'A23:D23'];
  for (var i = 0; i < headers.length; i++) {
    sheet.getRange(headers[i]).merge().setFontWeight('bold').setFontSize(12).setBackground('#f39c12').setFontColor('#ffffff');
  }

  // Header cột bảng (Dòng 6 và 12)
  sheet.getRange('A6:D6').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.getRange('A12:D12').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle');

  // Bôi đậm cột STT và Hạng mục
  sheet.getRange('A7:B9').setFontWeight('bold');
  sheet.getRange('A13:B16').setFontWeight('bold');
  sheet.getRange('B19:B21').setFontWeight('bold');
  sheet.getRange('B24:B26').setFontWeight('bold');

  // Bôi đậm cột Báo giá
  sheet.getRange('D13:D16').setFontWeight('bold').setFontColor('#c0392b').setHorizontalAlignment('center').setVerticalAlignment('middle');
  sheet.getRange('D19:D21').setFontWeight('bold').setFontColor('#c0392b').setHorizontalAlignment('center').setVerticalAlignment('middle');

  // Căn lề và Wrap text
  sheet.getRange('A5:D26').setVerticalAlignment('middle').setWrap(true);
  sheet.getRange('A7:A9').setHorizontalAlignment('center');
  sheet.getRange('A13:A16').setHorizontalAlignment('center');

  // Kẻ viền (Border)
  sheet.getRange('A6:D9').setBorder(true, true, true, true, true, true);
  sheet.getRange('A12:D16').setBorder(true, true, true, true, true, true);
  sheet.getRange('B19:D21').setBorder(true, true, true, true, true, true);
  sheet.getRange('B24:C26').setBorder(true, true, true, true, true, true);
  
  // Set độ cao dòng (Row Height) cho những dòng nhiều chữ
  sheet.setRowHeight(7, 60);
  sheet.setRowHeight(13, 60);
  sheet.setRowHeight(14, 80);
  sheet.setRowHeight(15, 80);
  sheet.setRowHeight(19, 60);
  sheet.setRowHeight(20, 60);

  // Làm nổi bật câu cam kết
  sheet.getRange('C9').setFontWeight('bold').setFontColor('#d35400');
  sheet.getRange('C24:C26').setBackground('#fdfbf7'); // Highlight cam kết của Agency

  SpreadsheetApp.flush();
}
