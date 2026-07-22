function createHappyHomeCompleteBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Brief Đã Điền Đủ";
  var sheet = ss.getSheetByName(sheetName);

  // Xóa nếu đã tồn tại để tránh lỗi trùng lặp
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  // Tạo sheet mới trong file hiện tại (Chuẩn kỹ năng mới)
  sheet = ss.insertSheet(sheetName);

  // 1. Định dạng các cột
  sheet.setColumnWidth(1, 50);  // STT
  sheet.setColumnWidth(2, 350); // Tiêu chí
  sheet.setColumnWidth(3, 600); // Nội dung chi tiết (Đã điền)

  // 2. Chuẩn bị dữ liệu
  var data = [
    ['MẪU THU THẬP THÔNG TIN CLIENT CHUẨN HÓA (ĐÃ ĐIỀN ĐỦ)', '', ''],
    ['(Thương hiệu: Xưởng Nội thất Happy Home)', '', ''],
    ['', '', ''],
    ['I. THÔNG TIN CHUNG THƯƠNG HIỆU', '', ''],
    ['1', 'Tên doanh nghiệp/Thương hiệu', 'Xưởng nội thất Happy Home'],
    ['2', 'Sản phẩm/Ngành hàng kinh doanh', 'Sản xuất, may đo nội thất tổng thể & cung cấp nội thất lẻ (giường, tủ...). Nhận gia công B2B.'],
    ['3', 'Người đại diện', 'Anh Phong'],
    ['4', 'Số điện thoại & Email liên hệ', '0789 209 579'],
    ['', '', ''],
    ['II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI', '', ''],
    ['1. Mục tiêu Chiến dịch', 'Mục tiêu cốt lõi của chiến dịch', 'Tạo Lead / Inbox trực tiếp'],
    ['', 'Chỉ số đo lường (KPI) mong muốn', 'Số lượng Lead (Khách hàng tiềm năng nhắn tin/gọi điện hỏi giá, xin tư vấn thiết kế thi công).'],
    ['', '', ''],
    ['2. Sản phẩm & Cạnh tranh', 'Mô tả cốt lõi', 'Xưởng sản xuất nội thất trực tiếp, máy móc hiện đại, có khả năng thi công đa dạng chất liệu từ phân khúc bình dân đến cao cấp.'],
    ['', 'Lợi thế bán hàng độc nhất (USP)', 'Giá tận gốc xưởng, không gánh chi phí showroom. Cam kết chất lượng: "Sai 1 tấm gỗ, xưởng không lấy tiền".'],
    ['', 'Phân khúc giá', 'Rất linh hoạt, phục vụ theo ngân sách thực tế của chủ nhà.'],
    ['', 'Điểm yếu lớn nhất', 'Chưa có nhận diện thương hiệu, hình ảnh truyền thông trên Internet bằng 0, khách hàng chưa biết quy mô thực tế.'],
    ['', '', ''],
    ['3. Chân dung Khách hàng', 'Nhóm đối tượng chính', 'Cả B2C (Chủ nhà mua lẻ/hoàn thiện nhà) và B2B (Chủ thầu, thợ nội thất lẻ đặt gia công).'],
    ['', 'Độ tuổi / Khu vực', '25+ tại Hải Phòng'],
    ['', 'Nỗi đau thầm kín (Pain Points)', 'Tệp B2C: Sợ bị các showroom chênh giá "lùa gà", sợ "Treo đầu dê bán thịt chó", dùng vật liệu rẻ tiền, sợ thi công thực tế lệch chuẩn so với ảnh 3D.\nTệp B2B: Sợ xưởng gia công chậm trễ tiến độ, máy móc lởm làm hỏng mép ván, giá gia công quá cao.'],
    ['', 'Mong muốn (Desires)', 'Muốn làm việc trực tiếp với xưởng gốc để tối ưu 20-30% chi phí. Muốn sự chân thực, tận mắt nhìn thấy quy trình cắt dán gỗ.'],
    ['', '', ''],
    ['4. Đối thủ Cạnh tranh', 'Top 3 đối thủ trọng điểm', '1. XHOME Hải Phòng & Hải Dương (Định vị cao cấp, cực đắt đỏ).\n2. RIO Design (Quy mô lớn, hình ảnh cực kỳ bóng bẩy, đánh khách Vinhomes).\n3. Nội thất Mỹ Duyên (Cửa hàng truyền thống tại Kiến An, giá bình dân, truyền thông yếu).'],
    ['', 'Sự khác biệt định vị (Vũ khí)', 'Đứng ngoài cuộc đua "bóng bẩy ảo" của showroom. Định vị "XƯỞNG NỘI THẤT THỰC CHIẾN" - Trả tiền cho chất lượng tấm ván, không trả tiền thuê mặt bằng.'],
    ['', '', ''],
    ['5. Ngân sách & Ràng buộc', 'Thời gian triển khai', 'Giai đoạn 1 (3 tháng).'],
    ['', 'Hạng mục thực thi ưu tiên', 'Chỉ tập trung xây dựng nhận diện Fanpage (chưa làm Website) + Sản xuất Video Short tại xưởng + Chạy Ads phễu thu Lead.'],
    ['', '', ''],
    ['III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH', '', ''],
    ['', 'Phong cách truyền thông', 'Chân thực, mộc mạc, thực chiến.']
  ];

  // 3. Đổ dữ liệu vào sheet
  sheet.getRange(1, 1, data.length, 3).setValues(data);

  // 4. Định dạng màu sắc & Font chữ
  sheet.getRange('A1:C1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#8e44ad').setFontColor('#ffffff');
  sheet.getRange('A2:C2').merge().setFontStyle('italic').setHorizontalAlignment('center').setBackground('#8e44ad').setFontColor('#ffffff');
  
  var headers = ['A4:C4', 'A10:C10', 'A29:C29'];
  for (var i = 0; i < headers.length; i++) {
    sheet.getRange(headers[i]).merge().setFontWeight('bold').setFontSize(11).setBackground('#d2b4de').setFontColor('#2c3e50');
  }

  // Bôi đậm tên mục chính
  sheet.getRange('A5:B8').setFontWeight('bold');
  sheet.getRange('A11:A12').setFontWeight('bold');
  sheet.getRange('A14:A17').setFontWeight('bold');
  sheet.getRange('A19:A22').setFontWeight('bold');
  sheet.getRange('A24:A25').setFontWeight('bold');
  sheet.getRange('A27:A28').setFontWeight('bold');
  sheet.getRange('B30').setFontWeight('bold');

  // Hợp nhất các ô trống cho đẹp
  sheet.getRange('A11:A12').merge();
  sheet.getRange('A14:A17').merge();
  sheet.getRange('A19:A22').merge();
  sheet.getRange('A24:A25').merge();
  sheet.getRange('A27:A28').merge();

  // Wrap text & Căn lề
  sheet.getRange('A4:C30').setVerticalAlignment('top').setWrap(true);
  sheet.getRange('A5:A30').setHorizontalAlignment('center');

  // Kẻ viền (Border)
  sheet.getRange('A4:C8').setBorder(true, true, true, true, true, true);
  sheet.getRange('A10:C28').setBorder(true, true, true, true, true, true);
  sheet.getRange('A29:C30').setBorder(true, true, true, true, true, true);

  // Set Row height cho những dòng nhiều chữ
  sheet.setRowHeight(21, 60); // Pain point
  sheet.setRowHeight(22, 60); // Desires
  sheet.setRowHeight(24, 80); // Đối thủ
  sheet.setRowHeight(25, 60); // Khác biệt

  SpreadsheetApp.flush();
}
