function createHappyHomeAnalysisSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân Tích ĐT - Happy Home";
  var sheet = ss.getSheetByName(sheetName);

  // Xóa nếu đã tồn tại để tránh lỗi trùng lặp
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  sheet = ss.insertSheet(sheetName);

  // 1. Định dạng cột
  sheet.setColumnWidth(1, 40);   // STT
  sheet.setColumnWidth(2, 200);  // Hạng mục
  sheet.setColumnWidth(3, 300);  // Đối thủ 1
  sheet.setColumnWidth(4, 300);  // Đối thủ 2
  sheet.setColumnWidth(5, 300);  // Đối thủ 3

  // 2. Chuẩn bị dữ liệu từ Bản phân tích Happy Home
  var data = [
    ['BẢN PHÂN TÍCH ĐỐI THỦ & ĐỊNH VỊ CHIẾN LƯỢC: NỘI THẤT HAPPY HOME', '', '', '', ''],
    ['(Thực hiện bởi: Đất Cảng Agency - Mục tiêu: Tìm ra "khe hẹp" thị trường để thu hút Lead)', '', '', '', ''],
    ['', '', '', '', ''],
    ['I. PHÂN TÍCH TOP 3 ĐỐI THỦ TRỌNG ĐIỂM TẠI HẢI PHÒNG', '', '', '', ''],
    ['STT', 'Tiêu chí đánh giá', 'XHOME Hải Phòng', 'RIO Design (Kiến trúc & Nội thất)', 'Nội thất Mỹ Duyên'],
    ['1', 'Quy mô & Vị thế', 'Là chi nhánh của hệ thống nội thất lớn nhất toàn quốc. Showroom hoành tráng tại Tòa nhà Bạch Đằng.', 'Doanh nghiệp lớn. Trụ sở tại Vinhomes Imperia, xưởng hàng ngàn m2 tại An Đồng.', 'Cửa hàng kinh doanh nội thất truyền thống/nhỏ lẻ địa phương tại Kiến An.'],
    ['2', 'Điểm mạnh (Strengths)', '- Nhận diện thương hiệu cực tốt.\n- Quy trình thiết kế thi công chuyên nghiệp từ A-Z.\n- Trust (uy tín) tuyệt đối.', '- Hình ảnh cực kỳ bóng bẩy.\n- Vừa có showroom VIP, vừa có xưởng với máy móc hiện đại CNC.', '- Có tệp khách quen quanh khu vực.\n- Giá bình dân, có sẵn hàng hóa lẻ (giường, tủ) mua bán nhanh gọn.'],
    ['3', 'Điểm yếu (Weaknesses)', '- Chi phí cực kỳ đắt đỏ (gánh chi phí mặt bằng).\n- Kén khách, ít nhận đơn hàng lẻ/nhỏ.', '- Mức giá vẫn ở ngưỡng cao.\n- Phù hợp tổng thầu trọn gói hơn là bán lẻ.', '- Hình ảnh truyền thông yếu kém, Fanpage nghiệp dư.\n- Khó tạo trust với tệp Gen Y, Gen Z.'],
    ['4', 'Link Fanpage', 'https://www.facebook.com/xhomehaiphonghaiduong', 'https://www.facebook.com/riodesign.haiphong', 'https://www.facebook.com/NoithatMyDuyen'],
    ['', '', '', '', ''],
    ['II. ĐÁNH GIÁ NỘI TẠI HAPPY HOME', '', '', '', ''],
    ['', 'Lợi thế thực tế', 'Là xưởng sản xuất nội thất trực tiếp, thi công đa dạng chất liệu từ bình dân đến cao cấp, nhận may đo, giá tận gốc.', '', ''],
    ['', 'Điểm yếu lớn nhất', 'Hoàn toàn chưa có thương hiệu, không có hình ảnh truyền thông trên Internet. Khách hàng không biết xưởng ở đâu.', '', ''],
    ['', 'Cảnh báo rủi ro', 'Nếu Happy Home làm hình ảnh kiểu "bóng bẩy, sang chảnh ảo", khách hàng sẽ ngay lập tức so sánh với XHOME/RIO và sẽ thua ngay về độ uy tín.', '', ''],
    ['', '', '', '', ''],
    ['III. ĐỀ XUẤT ĐỊNH VỊ CHIẾN LƯỢC (USP)', '', '', '', ''],
    ['', 'BIG IDEA', 'XƯỞNG NỘI THẤT THỰC CHIẾN - MAY ĐO ĐA CHẤT LIỆU, GIÁ TẬN GỐC', '', ''],
    ['', 'Mũi nhọn 1: Giá tận xưởng', 'Đánh vào điểm yếu giá cao của XHOME. Truyền thông: "Bạn trả tiền cho chất lượng nội thất thực tế, không phải cho showroom".', '', ''],
    ['', 'Mũi nhọn 2: Đa dạng chất liệu', 'Khắc phục điểm yếu của Mỹ Duyên bằng khả năng tùy biến theo mọi góc nhà, cung cấp từ chất liệu bình dân đến cao cấp.', '', ''],
    ['', 'Mũi nhọn 3: Thực chứng mồ hôi', 'Dùng 100% hình ảnh thực tế xưởng (máy CNC, quá trình sản xuất, thợ lắp ráp) để tạo Trust chân thực.', '', ''],
    ['', '', '', '', ''],
    ['IV. KẾ HOẠCH HÀNH ĐỘNG ĐỀ XUẤT', '', '', '', ''],
    ['', 'Kênh truyền thông', 'Không làm Website ngay để tiết kiệm. Dồn toàn lực vào Fanpage Facebook.', '', ''],
    ['', 'Tài nguyên cần có', 'Đội Media xuống tận xưởng quay Video Short các công đoạn sản xuất để làm "đạn" chạy Quảng cáo.', '', ''],
    ['', 'Gói Dịch vụ Đất Cảng', 'Khởi tạo nhận diện (Logo) + Quản trị Fanpage + Quay Video Short + Chạy Ads phễu tin nhắn.', '', '']
  ];

  // 3. Ghi dữ liệu vào sheet
  sheet.getRange(1, 1, data.length, 5).setValues(data);

  // 4. Định dạng (Formatting)
  // Tiêu đề
  sheet.getRange('A1:E1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#2980b9').setFontColor('#ffffff');
  sheet.getRange('A2:E2').merge().setFontStyle('italic').setHorizontalAlignment('center');

  // Các Heading (I, II, III, IV)
  var headers = ['A4:E4', 'A11:E11', 'A16:E16', 'A22:E22'];
  for (var i = 0; i < headers.length; i++) {
    sheet.getRange(headers[i]).merge().setFontWeight('bold').setFontSize(11).setBackground('#ecf0f1').setFontColor('#2c3e50');
  }

  // Header cột bảng phân tích đối thủ
  sheet.getRange('A5:E5').setFontWeight('bold').setBackground('#34495e').setFontColor('#ffffff').setHorizontalAlignment('center');

  // Bôi đậm cột B (Tiêu chí)
  sheet.getRange('B6:B9').setFontWeight('bold');
  sheet.getRange('B12:B14').setFontWeight('bold');
  sheet.getRange('B17:B20').setFontWeight('bold');
  sheet.getRange('B23:B25').setFontWeight('bold');

  // Bôi đậm nội dung quan trọng
  sheet.getRange('C17').setFontWeight('bold').setFontColor('#c0392b').setHorizontalAlignment('center');

  // Hợp nhất các ô không cần chia đối thủ (Phần II, III, IV)
  var mergeRanges = [
    'C12:E12', 'C13:E13', 'C14:E14',
    'C17:E17', 'C18:E18', 'C19:E19', 'C20:E20',
    'C23:E23', 'C24:E24', 'C25:E25'
  ];
  for (var j = 0; j < mergeRanges.length; j++) {
    sheet.getRange(mergeRanges[j]).merge();
  }

  // Căn lề và Wrap text
  sheet.getRange('A4:E25').setVerticalAlignment('top').setWrap(true);
  sheet.getRange('A5:A25').setHorizontalAlignment('center');

  // Kẻ viền (Border)
  sheet.getRange('A4:E9').setBorder(true, true, true, true, true, true);
  sheet.getRange('A11:E14').setBorder(true, true, true, true, true, true);
  sheet.getRange('A16:E20').setBorder(true, true, true, true, true, true);
  sheet.getRange('A22:E25').setBorder(true, true, true, true, true, true);
  
  // Tô màu nền cho Data để dễ đọc
  sheet.getRange('C6:E8').setBackground('#f9fbfc');
  sheet.getRange('C12:C14').setBackground('#fdfbf7');
  sheet.getRange('C18:C20').setBackground('#fdfbf7');
  sheet.getRange('C23:C25').setBackground('#fdfbf7');

  SpreadsheetApp.flush();
}
