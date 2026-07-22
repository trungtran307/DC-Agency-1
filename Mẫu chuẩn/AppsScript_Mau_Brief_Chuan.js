function createMauBriefSheetTemplate() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = 'Mẫu Brief Khách Hàng Chuẩn';
  var sheet = ss.getSheetByName(sheetName);
  
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  sheet = ss.insertSheet(sheetName);

  sheet.setColumnWidth(1, 400); // Cột A: Hạng mục khảo sát
  sheet.setColumnWidth(2, 400); // Cột B: Yêu cầu chi tiết
  sheet.setColumnWidth(3, 400); // Cột C: Nội dung phản hồi từ Client

  var data = [
    ['CLIENT BRIEFING - THƯƠNG HIỆU: KHÁCH HÀNG MỚI', '', ''],
    ['', '', ''],
    ['Hạng mục khảo sát', 'Yêu cầu chi tiết', 'Nội dung phản hồi từ Client'],
    ['I. THÔNG TIN CHUNG THƯƠNG HIỆU (GENERAL BRAND INFORMATION)', '', ''],
    ['', 'Tên doanh nghiệp/Thương hiệu', ''],
    ['', 'Sản phẩm/Ngành hàng kinh doanh', ''],
    ['', 'Website/Fanpage hiện tại (nếu có)', ''],
    ['', 'Thông tin người đại diện làm việc', ''],
    ['', 'Họ và tên', ''],
    ['', 'Chức vụ', ''],
    ['', 'Số điện thoại & Email', ''],
    ['II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI (THE 5 PILLARS)', '', ''],
    ['1. Mục tiêu Chiến dịch (Business & Campaign Objectives)', '', ''],
    ['', 'Chỉ số đo lường (KPI) mong muốn cụ thể', ''],
    ['2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (Product & USP)', '', ''],
    ['', 'Mô tả ngắn về sản phẩm/dịch vụ cốt lõi', ''],
    ['', 'Lợi thế bán hàng độc nhất (USP - Unique Selling Proposition)', ''],
    ['', 'Bảng giá bán/Phân khúc giá', ''],
    ['', 'Điểm yếu/Rào cản của sản phẩm (nếu có)', ''],
    ['3. Chân dung Khách hàng Mục tiêu (Target Audience)', '', ''],
    ['', 'Nhóm đối tượng chính (B2C / B2B)', ''],
    ['', 'Đặc điểm nhân khẩu học', ''],
    ['', 'Độ tuổi', ''],
    ['', 'Khu vực địa lý', ''],
    ['', 'Thu nhập', ''],
    ['', 'Nỗi đau thầm kín (Pain Points) khi mua sản phẩm cùng loại trên thị trường', ''],
    ['', 'Mong muốn/Kỳ vọng lớn nhất (Desires)', ''],
    ['4. Bối cảnh Thị trường & Đối thủ Cạnh tranh (Competitors & Market Context)', '', ''],
    ['', 'Top 3 đối thủ cạnh tranh trực tiếp', ''],
    ['', '1. **[Đối thủ 1]', ''],
    ['', 'Điểm mạnh', ''],
    ['', 'Website', ''],
    ['', 'Fanpage', ''],
    ['', '2. **[Đối thủ 2]', ''],
    ['', 'Điểm mạnh', ''],
    ['', 'Website', ''],
    ['', 'Fanpage', ''],
    ['', '3. **[Đối thủ 3]', ''],
    ['', 'Điểm mạnh', ''],
    ['', 'Website', ''],
    ['', 'Fanpage', ''],
    ['', 'Sự khác biệt lớn nhất doanh nghiệp muốn định vị trước đối thủ', ''],
    ['5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)', '', ''],
    ['', 'Tổng ngân sách dự kiến (cho quảng cáo và sản xuất)', ''],
    ['', 'Thời gian mong muốn triển khai', ''],
    ['', 'Ràng buộc đặc thù khác (nếu có)', ''],
    ['III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION & TONE OF VOICE)', '', ''],
    ['', 'Quy chuẩn nhận diện thương hiệu số (nếu có)', ''],
    ['', 'Màu sắc chủ đạo', ''],
    ['', 'Yêu cầu logo', ''],
    ['', 'Cấm kỵ của thương hiệu (Brand Don\'ts)', ''],
    ['', 'Nội dung/Từ ngữ không được dùng', ''],
    ['', 'Quy định hình ảnh', '']
  ];

  sheet.getRange(1, 1, data.length, 3).setValues(data);

  // Định dạng
  sheet.getRange('A1:C1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#2980b9').setFontColor('#ffffff');
  
  sheet.getRange('A3:C3').setFontWeight('bold').setBackground('#34495e').setFontColor('#ffffff').setHorizontalAlignment('center');

  var headers = ['A4:C4', 'A12:C12', 'A48:C48'];
  for (var i = 0; i < headers.length; i++) {
    sheet.getRange(headers[i]).merge().setFontWeight('bold').setFontSize(12).setBackground('#ecf0f1').setFontColor('#2c3e50');
  }

  var subHeaders = ['A13:C13', 'A15:C15', 'A20:C20', 'A28:C28', 'A43:C43'];
  for (var j = 0; j < subHeaders.length; j++) {
    sheet.getRange(subHeaders[j]).merge().setFontWeight('bold').setFontStyle('italic').setBackground('#fdfbf7');
  }

  sheet.getRange('B5:B53').setFontWeight('bold');

  sheet.getRange('C5:C11').setBackground('#fffdeb');
  sheet.getRange('C14:C14').setBackground('#fffdeb');
  sheet.getRange('C16:C19').setBackground('#fffdeb');
  sheet.getRange('C21:C27').setBackground('#fffdeb');
  sheet.getRange('C29:C42').setBackground('#fffdeb');
  sheet.getRange('C44:C46').setBackground('#fffdeb');
  sheet.getRange('C49:C53').setBackground('#fffdeb');

  sheet.getRange('A3:C53').setBorder(true, true, true, true, true, true);
  sheet.getRange('A3:C53').setVerticalAlignment('middle').setWrap(true);
  
  SpreadsheetApp.flush();
}
