function createNewLifePricingSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Dự trù ngân sách";
  var sheet = ss.getSheetByName(sheetName);

  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);

  sheet.setColumnWidth(1, 50);   // STT
  sheet.setColumnWidth(2, 280);  // Hạng mục
  sheet.setColumnWidth(3, 450);  // Chi tiết
  sheet.setColumnWidth(4, 150);  // Đơn giá
  sheet.setColumnWidth(5, 100);  // SL
  sheet.setColumnWidth(6, 150);  // Thành tiền

  var data = [
    ['BẢNG DỰ TRÙ NGÂN SÁCH MARKETING: NEWLIFE', '', '', '', '', ''],
    ['(Mục tiêu: Đẩy mạnh phễu mồi thu Lead & Định vị chuyên gia phục hồi)', '', '', '', '', ''],
    ['', '', '', '', '', ''],
    
    // OPTION 1
    ['OPTION 1: GÓI FULL OPTION (Khuyến nghị để bùng nổ doanh số)', '', '', '', '', ''],
    ['STT', 'Hạng mục dịch vụ', 'Chi tiết công việc', 'Đơn giá (VNĐ)', 'Số lượng', 'Thành tiền (VNĐ)'],
    ['I', 'PHÍ KHỞI TẠO & CHUẨN HÓA (Thanh toán 1 lần)', '', '', '', ''],
    ['1', 'Chụp Ảnh (Gói Concept)', 'Lên Concept chụp ảnh không gian, máy móc công nghệ cao. Setup ánh sáng nghệ thuật, chụp tư thế chuyên gia đang trị liệu (nắn chỉnh, siêu âm) làm tư liệu Key Visual chuẩn.', 8199000, 1, '=D7*E7'],
    ['2', 'Thiết kế Đồ họa (Gói Cơ bản)', 'Thiết kế bộ quy chuẩn nhận diện thương hiệu số: Quy chuẩn màu sắc, font chữ. Thiết kế Cover, Avatar Fanpage chuẩn hiển thị đa thiết bị. Bàn giao file gốc.', 3499000, 1, '=D8*E8'],
    ['II', 'GÓI SẢN XUẤT MEDIA THỰC CHIẾN (Hàng tháng)', '', '', '', ''],
    ['3', 'Sản xuất Video Short (Gói 1)', 'Sản xuất 15 Video dọc. Kịch bản chuyên sâu giáo dục thị trường & đánh mạnh nỗi đau sai tư thế. Sử dụng thiết bị quay chuyên dụng (không quay bằng điện thoại giật giật).', 12499000, 1, '=D10*E10'],
    ['4', 'Video Case Study (TVC Gói 1)', 'Sản xuất 01 TVC phóng sự chân thực hành trình phục hồi của khách (Before/After), quay chi tiết bài tập & máy siêu âm. Tối ưu chạy quảng cáo chuyển đổi.', 4999000, 1, '=D11*E11'],
    ['III', 'QUẢN TRỊ FANPAGE & CHẠY ADS (Hàng tháng)', '', '', '', ''],
    ['5', 'Quản trị Fanpage (Gói 1)', 'Sản xuất 15 bài viết chất lượng cao/tháng. Đa dạng Content Pillar (Kiến thức y khoa, Case Study, Bán hàng gói khám). Kèm thiết kế hình ảnh đồng bộ.', 6499000, 1, '=D13*E13'],
    ['6', 'Phí Quản lý Quảng Cáo', 'Vận hành Ads: 10% / Tổng ngân sách chi tiêu chiến dịch. Bao gồm: Lên camp thu Lead, A/B Testing, Retargeting, tối ưu giá tin nhắn hàng ngày.', '10% Ngân sách', '', '10% Ngân sách'],
    ['', 'TỔNG CHI PHÍ THÁNG ĐẦU (Chưa bao gồm 10% phí Ads)', '', '', '', '=SUM(F7:F8)+SUM(F10:F11)+F13'],
    ['', 'TỔNG CHI PHÍ DUY TRÌ CÁC THÁNG SAU (Chưa bao gồm 10% phí Ads)', '', '', '', '=SUM(F10:F11)+F13'],
    ['', '', '', '', '', ''],

    // OPTION 2
    ['OPTION 2: GÓI TIẾT KIỆM (Duy trì cơ bản)', '', '', '', '', ''],
    ['STT', 'Hạng mục dịch vụ', 'Chi tiết công việc', 'Đơn giá (VNĐ)', 'Số lượng', 'Thành tiền (VNĐ)'],
    ['1', 'Quản trị Fanpage (Gói 1)', 'Sản xuất 15 bài viết chất lượng cao/tháng. Đa dạng Content Pillar (Kiến thức y khoa, Case Study, Bán hàng gói khám). Kèm thiết kế hình ảnh đồng bộ.', 6499000, 1, '=D20*E20'],
    ['2', 'Sản xuất Video Short (Gói 1)', 'Sản xuất 15 Video dọc. Kịch bản chuyên sâu giáo dục thị trường & đánh mạnh nỗi đau sai tư thế. Sử dụng thiết bị quay chuyên dụng.', 12499000, 1, '=D21*E21'],
    ['', 'TỔNG CHI PHÍ OPTION 2 (VNĐ/Tháng)', '', '', '', '=SUM(F20:F21)'],
    ['', '', '', '', '', ''],
    
    // Notes
    ['* Lưu ý chung:', '', '', '', '', ''],
    ['1. Ngân sách chạy Facebook Ads do Đất Cảng tham vấn và đề xuất theo từng giai đoạn. Toàn bộ ngân sách Ads khách hàng cấp quyền để Đất Cảng nạp và vận hành.', '', '', '', '', ''],
    ['2. Khách hàng được cấp quyền "Xem" tài khoản quảng cáo 24/7 để đảm bảo minh bạch chi tiêu.', '', '', '', '', '']
  ];

  sheet.getRange(1, 1, data.length, 6).setValues(data);

  // Formatting Titles
  sheet.getRange('A1:F1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#0f172a').setFontColor('#f59e0b');
  sheet.getRange('A2:F2').merge().setFontStyle('italic').setHorizontalAlignment('center').setBackground('#1e293b').setFontColor('#ffffff');

  // Option 1 Formatting
  sheet.getRange('A4:F4').merge().setFontWeight('bold').setFontSize(12).setBackground('#2980b9').setFontColor('#ffffff').setHorizontalAlignment('center');
  sheet.getRange('A5:F5').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center');
  sheet.getRange('A6:F6').mergeAcross().setFontWeight('bold').setBackground('#ecf0f1').setFontColor('#2c3e50');
  sheet.getRange('A9:F9').mergeAcross().setFontWeight('bold').setBackground('#ecf0f1').setFontColor('#2c3e50');
  sheet.getRange('A12:F12').mergeAcross().setFontWeight('bold').setBackground('#ecf0f1').setFontColor('#2c3e50');
  
  sheet.getRange('A15:F16').setFontWeight('bold').setBackground('#f39c12').setFontColor('#ffffff');
  sheet.getRange('B15:C16').mergeAcross().setHorizontalAlignment('right');

  // Option 2 Formatting
  sheet.getRange('A18:F18').merge().setFontWeight('bold').setFontSize(12).setBackground('#27ae60').setFontColor('#ffffff').setHorizontalAlignment('center');
  sheet.getRange('A19:F19').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center');
  sheet.getRange('A22:F22').setFontWeight('bold').setBackground('#f39c12').setFontColor('#ffffff');
  sheet.getRange('B22:C22').mergeAcross().setHorizontalAlignment('right');

  // Notes Formatting
  sheet.getRange('A24:F24').mergeAcross().setFontWeight('bold').setFontColor('#c0392b');
  sheet.getRange('A25:F25').mergeAcross().setFontStyle('italic').setFontColor('#c0392b');
  sheet.getRange('A26:F26').mergeAcross().setFontStyle('italic').setFontColor('#c0392b');

  // Number formats
  sheet.getRange('D7:D13').setNumberFormat('#,##0');
  sheet.getRange('F7:F16').setNumberFormat('#,##0');
  sheet.getRange('D20:D21').setNumberFormat('#,##0');
  sheet.getRange('F20:F22').setNumberFormat('#,##0');
  
  sheet.getRange('A7:A14').setHorizontalAlignment('center');
  sheet.getRange('E7:E14').setHorizontalAlignment('center');
  sheet.getRange('A20:A21').setHorizontalAlignment('center');
  sheet.getRange('E20:E21').setHorizontalAlignment('center');
  sheet.getRange('F14').setHorizontalAlignment('center'); // 10% Ngân sách

  // Borders
  sheet.getRange('A5:F16').setBorder(true, true, true, true, true, true);
  sheet.getRange('A19:F22').setBorder(true, true, true, true, true, true);

  // Wrap text
  sheet.getRange('C7:C14').setWrap(true).setVerticalAlignment('middle');
  sheet.getRange('C20:C21').setWrap(true).setVerticalAlignment('middle');
  sheet.getRange('A25:F26').setWrap(true);

  SpreadsheetApp.flush();
}
