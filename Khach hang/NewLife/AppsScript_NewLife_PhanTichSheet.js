function createNewLifeAnalysisSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân Tích Đối Thủ";
  var sheet = ss.getSheetByName(sheetName);

  // Nếu sheet đã tồn tại, xóa đi để tạo bảng mới
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  // Tạo sheet mới
  sheet = ss.insertSheet(sheetName);

  // 1. Định dạng cột
  sheet.setColumnWidth(1, 40);   // STT
  sheet.setColumnWidth(2, 250);  // Hạng mục
  sheet.setColumnWidth(3, 350);  // Đối thủ 1
  sheet.setColumnWidth(4, 350);  // Đối thủ 2
  sheet.setColumnWidth(5, 350);  // Đối thủ 3

  // 2. Dữ liệu đã được điền phân tích
  var data = [
    ['BẢN PHÂN TÍCH ĐỐI THỦ & ĐỊNH VỊ CHIẾN LƯỢC: NewLife', '', '', '', ''],
    ['(Thực hiện bởi: Đất Cảng Agency)', '', '', '', ''],
    ['', '', '', '', ''],
    ['I. PHÂN TÍCH TOP 3 ĐỐI THỦ TRỌNG ĐIỂM TẠI HẢI PHÒNG', '', '', '', ''],
    ['STT', 'Tiêu chí đánh giá', 'Đối thủ 1: Hồi Spa Đông Y', 'Đối thủ 2: QueenPearl Luxury Spa', 'Đối thủ 3: Các Spa nhỏ lẻ (Trị Liệu Dưỡng Sinh)'],
    ['', 'Link Website', '', '=HYPERLINK("https://queenvietnam.com"; "Link Website")', ''],
    ['', 'Link Fanpage', '=HYPERLINK("https://www.facebook.com/hoispadongyhaiphong"; "Link Facebook")', '=HYPERLINK("https://www.facebook.com/search/top?q=QueenPearl%20Luxury%20Spa%20H%E1%BA%A3i%20Ph%C3%B2ng"; "Link Facebook")', '=HYPERLINK("https://www.facebook.com/profile.php?id=61566958903334"; "Link Facebook")'],
    ['1', 'Quy mô & Vị thế', 'Cơ sở khang trang, chuyên sâu Đông Y cổ truyền Trung Hoa.', 'Chuỗi hệ thống lớn, định vị Luxury, rất nhiều chi nhánh.', 'Quy mô vừa và nhỏ'],
    ['2', 'Điểm mạnh (Strengths)', 'Kỹ thuật đả thông kinh lạc sâu, chạy quảng cáo bài bản, hình ảnh chuyên nghiệp.', 'Mạnh về Gội đầu dưỡng sinh, cơ sở đẹp, truyền thông phủ đa kênh (Tiktok, FB) (có cả dịch vụ trị liệu đau mỏi cơ).', 'Giá rẻ, dễ tiếp cận với tệp bình dân.'],
    ['3', 'Điểm yếu (Weaknesses)', 'Chỉ giải quyết phần ngọn (giảm đau tức thời) bằng massage bị động, không can thiệp thói quen.', 'Pha loãng dịch vụ (giảm béo, làm đẹp mặt...). Không mang tính chuyên gia trị liệu cơ xương khớp.', 'Thiếu chuyên môn y khoa/khoa học thể thao, không có lộ trình cam kết chữa khỏi.'],
    ['4', 'Chân dung khách hàng', 'Người trung niên thích xoa bóp, bấm huyệt truyền thống.', 'Chị em phụ nữ thích làm đẹp kết hợp thư giãn cuối tuần.', 'Khách hàng bình dân, mỏi đâu chữa đấy.'],
    ['5', 'Khoảng trống thị trường', 'Thị trường chưa có đơn vị kết hợp TRỊ LIỆU + TẬP LUYỆN để giải quyết tận gốc cơn đau.', 'Thị trường chưa có đơn vị kết hợp TRỊ LIỆU + TẬP LUYỆN để giải quyết tận gốc cơn đau.', 'Thị trường chưa có đơn vị kết hợp TRỊ LIỆU + TẬP LUYỆN để giải quyết tận gốc cơn đau.'],
    ['', '', '', '', ''],
    ['II. ĐÁNH GIÁ NỘI TẠI NewLife', '', '', '', ''],
    ['', 'Tài nguyên hiện có (Ngân sách, Nhân sự)', 'Dịch vụ cốt lõi rất tốt (Lộ trình Tập + Trị Liệu + Dinh dưỡng). Các phần khác cần trao đổi thêm.', '', ''],
    ['', 'Điểm yếu lớn nhất hiện tại', 'Giá thành dịch vụ cao (kén khách). Chưa có định vị thương hiệu rõ ràng trên Digital.', '', ''],
    ['', 'Cảnh báo rủi ro (Nếu làm sai)', 'Nếu chạy Ads định vị là "Spa Đông Y" sẽ phải đối đầu trực tiếp về giá và cơ sở vật chất với QueenPearl hay Hồi Spa -> Lãng phí ngân sách.', '', ''],
    ['', '', '', '', ''],
    ['III. ĐỊNH VỊ CHIẾN LƯỢC & USP (ĐỀ XUẤT)', '', '', '', ''],
    ['', 'BIG IDEA / Slogan', 'Trung tâm Phục hồi Cơ bắp & Trị liệu Thể thao - Giải quyết tận gốc nỗi đau.', '', ''],
    ['', 'Mũi nhọn 1 (Giá/Chất lượng)', 'Cam kết chữa lành tận gốc nhờ Lộ trình 3 trong 1 (Trị liệu bị động + Tập chủ động + Dinh dưỡng).', '', ''],
    ['', 'Mũi nhọn 2 (Trải nghiệm)', 'Cá nhân hóa theo thể trạng, không gian chuẩn Clinic thể thao/y khoa, không phải Spa thư giãn.', '', ''],
    ['', 'Mũi nhọn 3 (Khác biệt Truyền thông)', 'Tập trung xây dựng hình ảnh Chuyên gia phục hồi chức năng thay vì "Cô thợ massage".', '', ''],
    ['', '', '', '', ''],
    ['IV. ĐỀ XUẤT HÀNH ĐỘNG', '', '', '', ''],
    ['', 'Tài nguyên cần chuẩn bị gấp', 'Hình ảnh/Video khách hàng đang tập luyện kết hợp trị liệu thực tế. Các Case Study đã chữa khỏi.', '', ''],
    ['', 'Kênh truyền thông trọng điểm', 'Fanpage (chạy Ads tạo Lead) + TikTok (Video chia sẻ kiến thức khoa học thể thao).', '', ''],
    ['', 'Gói Dịch vụ Đề xuất (Đất Cảng)', 'Gói Xây dựng Content định vị chuyên gia + Chạy Ads Lead Gen thực chiến.', '', '']
  ];

  // 3. Ghi dữ liệu vào sheet
  sheet.getRange(1, 1, data.length, 5).setValues(data);

  // 4. Định dạng (Formatting)
  // Tiêu đề chính
  sheet.getRange('A1:E1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#2c3e50').setFontColor('#ffffff');
  sheet.getRange('A2:E2').merge().setFontStyle('italic').setHorizontalAlignment('center');

  // Các Heading (I, II, III, IV)
  var headers = ['A4:E4', 'A14:E14', 'A19:E19', 'A25:E25'];
  for (var i = 0; i < headers.length; i++) {
    sheet.getRange(headers[i]).merge().setFontWeight('bold').setFontSize(11).setBackground('#bdc3c7').setFontColor('#000000');
  }

  // Header cột bảng phân tích
  sheet.getRange('A5:E5').setFontWeight('bold').setBackground('#34495e').setFontColor('#ffffff').setHorizontalAlignment('center');

  // Bôi đậm cột B (Tiêu chí)
  sheet.getRange('B6:B12').setFontWeight('bold');
  sheet.getRange('B15:B17').setFontWeight('bold');
  sheet.getRange('B20:B23').setFontWeight('bold');
  sheet.getRange('B26:B28').setFontWeight('bold');

  // Màu xanh cho Link Website và Facebook
  sheet.getRange('C6:E7').setFontColor('#2980b9').setFontStyle('italic').setHorizontalAlignment('center');

  // Hợp nhất các ô không cần chia đối thủ (Phần II, III, IV)
  var mergeRanges = [
    'C15:E15', 'C16:E16', 'C17:E17', 
    'C20:E20', 'C21:E21', 'C22:E22', 'C23:E23', 
    'C26:E26', 'C27:E27', 'C28:E28'
  ];
  for (var i = 0; i < mergeRanges.length; i++) {
    sheet.getRange(mergeRanges[i]).merge();
  }

  // Tô màu nền cho các ô trống để khách hàng điền
  sheet.getRange('C8:E12').setBackground('#fdfbf7');
  sheet.getRange('C15:E17').setBackground('#fdfbf7');
  sheet.getRange('C20:E23').setBackground('#fdfbf7');
  sheet.getRange('C26:E28').setBackground('#fdfbf7');

  // Căn lề và Wrap text
  sheet.getRange('A4:E28').setVerticalAlignment('middle').setWrap(true);
  sheet.getRange('A5:A28').setHorizontalAlignment('center');
  sheet.getRange('C8:E28').setHorizontalAlignment('left'); // Dữ liệu phân tích căn trái cho dễ đọc

  // Kẻ viền (Border)
  sheet.getRange('A4:E12').setBorder(true, true, true, true, true, true);
  sheet.getRange('A14:E17').setBorder(true, true, true, true, true, true);
  sheet.getRange('A19:E23').setBorder(true, true, true, true, true, true);
  sheet.getRange('A25:E28').setBorder(true, true, true, true, true, true);
  
  // Set độ cao dòng cho dễ đọc
  for(var row = 8; row <= 12; row++) sheet.setRowHeight(row, 80);
  for(var row = 15; row <= 17; row++) sheet.setRowHeight(row, 60);
  for(var row = 20; row <= 23; row++) sheet.setRowHeight(row, 60);
  for(var row = 26; row <= 28; row++) sheet.setRowHeight(row, 60);

  SpreadsheetApp.flush();
}
