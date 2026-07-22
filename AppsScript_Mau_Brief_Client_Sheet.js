function createClientBriefSheetTemplate() {
  // 1. Mở file hiện tại và tạo Sheet mới (không tạo file mới)
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = 'Brief Khách Hàng';
  var sheet = ss.getSheetByName(sheetName);
  
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  sheet = ss.insertSheet(sheetName);

  // 2. Định dạng các cột
  sheet.setColumnWidth(1, 50);  // Cột A: STT
  sheet.setColumnWidth(2, 400); // Cột B: Hạng mục nội dung
  sheet.setColumnWidth(3, 500); // Cột C: Phần khách hàng điền

  // 3. Chuẩn bị dữ liệu
  var data = [
    ['MẪU THU THẬP THÔNG TIN CLIENT CHUẨN HÓA - ĐẤT CẢNG AGENCY', '', ''],
    ['(Vui lòng điền thông tin vào cột C bên phải)', '', ''],
    ['', '', ''],
    ['I. THÔNG TIN CHUNG THƯƠNG HIỆU', '', ''],
    ['1', 'Tên doanh nghiệp/Thương hiệu', ''],
    ['2', 'Sản phẩm/Ngành hàng kinh doanh', ''],
    ['3', 'Website/Fanpage hiện tại (nếu có)', ''],
    ['4', 'Họ và tên người đại diện', ''],
    ['5', 'Chức vụ người đại diện', ''],
    ['6', 'Số điện thoại & Email liên hệ', ''],
    ['', '', ''],
    ['II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI', '', ''],
    ['1. Mục tiêu Chiến dịch', 'Những mục tiêu cụ thể khách hàng muốn đạt được sau khi kết thúc chiến dịch?', ''],
    ['', '☐ Tạo Lead/Inbox trực tiếp', '(Đánh dấu X nếu chọn)'],
    ['', '☐ Nhận diện thương hiệu', '(Đánh dấu X nếu chọn)'],
    ['', '☐ Phát triển kênh truyền thông', '(Đánh dấu X nếu chọn)'],
    ['', '☐ Ra mắt sản phẩm mới', '(Đánh dấu X nếu chọn)'],
    ['', 'Chỉ số đo lường (KPI) mong muốn cụ thể là gì?', ''],
    ['', '', ''],
    ['2. Sản phẩm & Lợi thế Cạnh tranh', 'Đặc tính sản phẩm và lý do lớn nhất để khách hàng chọn bạn?', ''],
    ['', 'Mô tả ngắn về sản phẩm/dịch vụ cốt lõi', ''],
    ['', 'Lợi thế bán hàng độc nhất (USP)', ''],
    ['', 'Bảng giá bán/Phân khúc giá', ''],
    ['', 'Điểm yếu/Rào cản của sản phẩm (nếu có)', ''],
    ['', '', ''],
    ['3. Chân dung Khách hàng', 'Ai là người chi tiền thực tế cho sản phẩm này?', ''],
    ['', 'Nhóm đối tượng chính (B2C / B2B)', ''],
    ['', 'Độ tuổi', ''],
    ['', 'Khu vực địa lý', ''],
    ['', 'Thu nhập trung bình', ''],
    ['', 'Nỗi đau thầm kín (Pain Points) của khách hàng', ''],
    ['', 'Mong muốn/Kỳ vọng lớn nhất (Desires)', ''],
    ['', '', ''],
    ['4. Đối thủ Cạnh tranh', 'Đối thủ lớn nhất đang lấy đi khách hàng của bạn là ai?', ''],
    ['', 'Top 3 đối thủ cạnh tranh trực tiếp', ''],
    ['', 'Sự khác biệt lớn nhất bạn muốn định vị trước đối thủ', ''],
    ['', '', ''],
    ['5. Ngân sách & Ràng buộc', 'Các thông số giới hạn thực thi dự án', ''],
    ['', 'Tổng ngân sách dự kiến (cho quảng cáo và sản xuất)', ''],
    ['', 'Thời gian mong muốn triển khai', ''],
    ['', 'Ràng buộc đặc thù khác (nếu có)', ''],
    ['', '', ''],
    ['III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH', '', ''],
    ['', 'Phong cách truyền thông (Chuyên nghiệp/Hóm hỉnh/Sang trọng/Chân thực)', ''],
    ['', 'Màu sắc chủ đạo của thương hiệu', ''],
    ['', 'Yêu cầu về Logo (Có file gốc hay không)', ''],
    ['', 'Cấm kỵ (Từ ngữ/Hình ảnh TUYỆT ĐỐI KHÔNG ĐƯỢC dùng)', '']
  ];

  // 4. Ghi dữ liệu vào Sheet
  sheet.getRange(1, 1, data.length, 3).setValues(data);

  // 5. Định dạng (Formatting)
  // Tiêu đề chính
  sheet.getRange('A1:C1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#2980b9').setFontColor('#ffffff');
  sheet.getRange('A2:C2').merge().setFontStyle('italic').setHorizontalAlignment('center');

  // Định dạng các tiêu đề phần (Heading)
  var headers = ['A4:C4', 'A12:C12', 'A44:C44'];
  for (var i = 0; i < headers.length; i++) {
    sheet.getRange(headers[i]).merge().setFontWeight('bold').setFontSize(12).setBackground('#ecf0f1').setFontColor('#2c3e50');
  }

  // Bôi đậm cột B (Hạng mục)
  sheet.getRange('B5:B48').setFontWeight('bold');

  // Đổ màu nền nhạt cho cột C (Phần khách hàng điền) để gợi ý
  sheet.getRange('C5:C10').setBackground('#fffdeb');
  sheet.getRange('C13:C48').setBackground('#fffdeb');

  // Đóng viền (Borders) cho toàn bộ bảng điền
  sheet.getRange('A4:C48').setBorder(true, true, true, true, true, true);

  // Căn lề
  sheet.getRange('A4:C48').setVerticalAlignment('middle').setWrap(true);
  sheet.getRange('A5:A48').setHorizontalAlignment('center');

  // 6. Trả về Link
  Logger.log('Đã tạo thành công Mẫu Brief bằng Google Sheet: ' + ss.getUrl());
}
