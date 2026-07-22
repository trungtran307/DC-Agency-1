function createCompetitorAnalysisSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân Tích Đối Thủ";
  var sheet = ss.getSheetByName(sheetName);

  // Nếu sheet đã tồn tại, xóa đi để tạo bảng mới (tránh lỗi trùng tên)
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  // Tạo sheet mới trong file hiện tại
  sheet = ss.insertSheet(sheetName);

  // 1. Định dạng cột
  sheet.setColumnWidth(1, 40);   // STT
  sheet.setColumnWidth(2, 250);  // Hạng mục
  sheet.setColumnWidth(3, 350);  // Đối thủ 1
  sheet.setColumnWidth(4, 350);  // Đối thủ 2
  sheet.setColumnWidth(5, 350);  // Đối thủ 3

  // 2. Chuẩn bị dữ liệu
  var data = [
    ['BẢN PHÂN TÍCH ĐỐI THỦ & ĐỊNH VỊ CHIẾN LƯỢC', '', '', '', ''],
    ['(Thực hiện bởi: Đất Cảng Agency)', '', '', '', ''],
    ['', '', '', '', ''],
    ['I. PHÂN TÍCH TOP 3 ĐỐI THỦ TRỌNG ĐIỂM', '', '', '', ''],
    ['STT', 'Tiêu chí đánh giá', 'Đối thủ 1: [Tên ĐT 1]', 'Đối thủ 2: [Tên ĐT 2]', 'Đối thủ 3: [Tên ĐT 3]'],
    ['1', 'Quy mô & Vị thế', '', '', ''],
    ['2', 'Điểm mạnh (Strengths)', '', '', ''],
    ['3', 'Điểm yếu (Weaknesses)', '', '', ''],
    ['4', 'Chân dung khách hàng của họ', '', '', ''],
    ['5', 'Khoảng trống thị trường (Niche)', '', '', ''],
    ['', '', '', '', ''],
    ['II. ĐÁNH GIÁ NỘI TẠI KHÁCH HÀNG', '', '', '', ''],
    ['', 'Tài nguyên hiện có (Ngân sách, Nhân sự)', '', '', ''],
    ['', 'Điểm yếu lớn nhất hiện tại', '', '', ''],
    ['', 'Cảnh báo rủi ro (Nếu làm sai)', '', '', ''],
    ['', '', '', '', ''],
    ['III. ĐỊNH VỊ CHIẾN LƯỢC & USP', '', '', '', ''],
    ['', 'BIG IDEA / Slogan', '', '', ''],
    ['', 'Mũi nhọn 1 (Giá/Chất lượng)', '', '', ''],
    ['', 'Mũi nhọn 2 (Trải nghiệm)', '', '', ''],
    ['', 'Mũi nhọn 3 (Khác biệt Truyền thông)', '', '', ''],
    ['', '', '', '', ''],
    ['IV. ĐỀ XUẤT HÀNH ĐỘNG', '', '', '', ''],
    ['', 'Tài nguyên cần chuẩn bị gấp', '', '', ''],
    ['', 'Kênh truyền thông trọng điểm', '', '', ''],
    ['', 'Gói Dịch vụ Đề xuất (Đất Cảng)', '', '', '']
  ];

  // 3. Ghi dữ liệu vào sheet
  sheet.getRange(1, 1, data.length, 5).setValues(data);

  // 4. Định dạng (Formatting)
  // Tiêu đề chính
  sheet.getRange('A1:E1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#2c3e50').setFontColor('#ffffff');
  sheet.getRange('A2:E2').merge().setFontStyle('italic').setHorizontalAlignment('center');

  // Các Heading (I, II, III, IV)
  var headers = ['A4:E4', 'A12:E12', 'A17:E17', 'A23:E23'];
  for (var i = 0; i < headers.length; i++) {
    sheet.getRange(headers[i]).merge().setFontWeight('bold').setFontSize(11).setBackground('#bdc3c7').setFontColor('#000000');
  }

  // Header cột bảng phân tích
  sheet.getRange('A5:E5').setFontWeight('bold').setBackground('#34495e').setFontColor('#ffffff').setHorizontalAlignment('center');

  // Bôi đậm cột B (Tiêu chí)
  sheet.getRange('B6:B10').setFontWeight('bold');
  sheet.getRange('B13:B15').setFontWeight('bold');
  sheet.getRange('B18:B21').setFontWeight('bold');
  sheet.getRange('B24:B26').setFontWeight('bold');

  // Hợp nhất các ô không cần chia đối thủ (Phần II, III, IV)
  sheet.getRange('C13:E13').merge();
  sheet.getRange('C14:E14').merge();
  sheet.getRange('C15:E15').merge();
  sheet.getRange('C18:E18').merge();
  sheet.getRange('C19:E19').merge();
  sheet.getRange('C20:E20').merge();
  sheet.getRange('C21:E21').merge();
  sheet.getRange('C24:E24').merge();
  sheet.getRange('C25:E25').merge();
  sheet.getRange('C26:E26').merge();

  // Tô màu nền cho các ô trống để khách hàng điền
  sheet.getRange('C6:E10').setBackground('#fdfbf7');
  sheet.getRange('C13:E15').setBackground('#fdfbf7');
  sheet.getRange('C18:E21').setBackground('#fdfbf7');
  sheet.getRange('C24:E26').setBackground('#fdfbf7');

  // Căn lề và Wrap text
  sheet.getRange('A4:E26').setVerticalAlignment('middle').setWrap(true);
  sheet.getRange('A5:A26').setHorizontalAlignment('center');

  // Kẻ viền (Border)
  sheet.getRange('A4:E10').setBorder(true, true, true, true, true, true);
  sheet.getRange('A12:E15').setBorder(true, true, true, true, true, true);
  sheet.getRange('A17:E21').setBorder(true, true, true, true, true, true);
  sheet.getRange('A23:E26').setBorder(true, true, true, true, true, true);
  
  // Set độ cao dòng cho dễ điền
  for(var row = 6; row <= 10; row++) sheet.setRowHeight(row, 80);
  for(var row = 13; row <= 15; row++) sheet.setRowHeight(row, 60);
  for(var row = 18; row <= 21; row++) sheet.setRowHeight(row, 60);
  for(var row = 24; row <= 26; row++) sheet.setRowHeight(row, 60);

  SpreadsheetApp.flush();
}
