function createHappyHomeInsightSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân Tích Insight";
  var sheet = ss.getSheetByName(sheetName);

  // Xóa nếu đã tồn tại để tránh lỗi trùng lặp
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  // Tạo sheet mới trong file hiện tại (Chuẩn kỹ năng mới)
  sheet = ss.insertSheet(sheetName);

  // 1. Định dạng cột
  sheet.setColumnWidth(1, 40);   // STT
  sheet.setColumnWidth(2, 200);  // Yếu tố phân tích
  sheet.setColumnWidth(3, 450);  // Tệp B2C
  sheet.setColumnWidth(4, 450);  // Tệp B2B

  // 2. Chuẩn bị dữ liệu từ Bản phân tích Insight
  var data = [
    ['BẢNG PHÂN TÍCH INSIGHT KHÁCH HÀNG: NỘI THẤT HAPPY HOME', '', '', ''],
    ['(Độ tuổi: 25+ | Khu vực: Hải Phòng | Phục vụ cả B2C và B2B)', '', '', ''],
    ['', '', '', ''],
    ['I. PHÂN TÍCH CHUYÊN SÂU TẬP KHÁCH HÀNG', '', '', ''],
    ['STT', 'Yếu tố phân tích', 'TẬP KHÁCH HÀNG B2C (CHỦ NHÀ)', 'TẬP KHÁCH HÀNG B2B (CHỦ THẦU, THỢ LẺ)'],
    ['1', 'Mô tả chung', 'Người mua trực tiếp, vợ chồng trẻ mới mua nhà hoặc chủ nhà đang hoàn thiện công trình.', 'Khách hàng mang lại doanh thu gia công đều đặn. Nhận công trình rồi mang về xưởng đặt gia công.'],
    ['2', 'Nỗi đau thầm kín (Pain Points)', '- Sợ bị "lùa gà" chênh giá qua showroom.\n- Sợ "Treo đầu dê bán thịt chó", dùng vật liệu rẻ tiền.\n- Ám ảnh 3D lung linh nhưng thi công thực tế lởm khởm.\n- Chậm tiến độ, hứa lèo không kịp nhập trạch.', '- Xưởng gia công trả hàng chậm, làm thầu bị phạt tiến độ.\n- Máy móc xưởng lởm (mẻ cạnh, hở keo) khiến đi lắp đặt vất vả.\n- Giá gia công cao bóp nghẹt lợi nhuận của thầu.'],
    ['3', 'Kỳ vọng/Mong muốn (Desires)', '- Tìm Xưởng gốc để cắt giảm 20-30% chi phí trung gian.\n- Minh bạch: Muốn sờ tận tay, xem tận mắt quá trình sản xuất.\n- Linh hoạt phối hợp vật liệu (Rẻ - Cao cấp) để tối ưu túi tiền.', '- Xưởng trang bị dàn máy móc hiện đại.\n- Đúng hẹn 100%, có quy trình kiểm tra lỗi trước khi giao.\n- Bảng giá gia công theo m2 cực kỳ cạnh tranh.'],
    ['4', 'Rào cản mua hàng (Barriers)', '- Xưởng không có bộ mặt hào nhoáng, thiếu sale khéo léo nên dễ sợ xưởng "cỏ" làm ăn chộp giật.\n- Khó hình dung sản phẩm vì xưởng ít khi vẽ 3D VIP.', '- Thói quen làm việc với xưởng cũ (dù chậm nhưng ngại đổi chỗ mới vì sợ rủi ro hỏng hàng công trình).'],
    ['5', 'Điểm chạm chốt Sale (Triggers)', '- Video quay thực tế thợ đang đo đạc tại công trình.\n- Ảnh so sánh: Thực tế thi công vs Bản vẽ 3D.\n- Cam kết mạnh: "Sai 1 tấm gỗ, xưởng không lấy tiền".', '- Video quay sát cận cảnh (zoom-in) các sản phẩm hoàn chỉnh.\n- Bảng giá gia công công khai, minh bạch cho anh em thợ.'],
    ['', '', '', ''],
    ['II. ĐỊNH HƯỚNG CONTENT ỨNG DỤNG CHO FANPAGE', '', '', ''],
    ['', 'Tuyến bài B2C (Đánh vào Giá & Sự an tâm)', 'Content: "Tại sao làm tủ bếp tại xưởng Happy Home lại rẻ hơn Showroom 30%?" -> Chèn video phân tích vật liệu.', ''],
    ['', 'Tuyến bài B2B (Đánh vào Máy móc & Tiến độ)', 'Content: "Xưởng có máy móc đầy đủ, sản phẩm đầu ra chất lượng phục vụ anh em thầu thợ Hải Phòng chạy tiến độ" -> Báo giá gia công.', ''],
    ['', 'Tuyến bài Uy tín (Chuyên gia thực chiến)', 'Content: "Bóc phốt các mánh khóe tráo đổi vật liệu gỗ công nghiệp trên thị trường" -> Tạo hình ảnh người trong nghề.', '']
  ];

  // 3. Ghi dữ liệu vào sheet
  sheet.getRange(1, 1, data.length, 4).setValues(data);

  // 4. Định dạng (Formatting)
  // Tiêu đề chính
  sheet.getRange('A1:D1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#27ae60').setFontColor('#ffffff');
  sheet.getRange('A2:D2').merge().setFontStyle('italic').setHorizontalAlignment('center');

  // Các Heading (I, II)
  sheet.getRange('A4:D4').merge().setFontWeight('bold').setFontSize(11).setBackground('#bdc3c7').setFontColor('#2c3e50');
  sheet.getRange('A12:D12').merge().setFontWeight('bold').setFontSize(11).setBackground('#bdc3c7').setFontColor('#2c3e50');

  // Header cột bảng phân tích
  sheet.getRange('A5:D5').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle');

  // Bôi đậm cột B (Yếu tố)
  sheet.getRange('B6:B10').setFontWeight('bold');
  sheet.getRange('B13:B15').setFontWeight('bold');

  // Hợp nhất ô phần định hướng Content (Gộp cột C và D)
  sheet.getRange('C13:D13').merge();
  sheet.getRange('C14:D14').merge();
  sheet.getRange('C15:D15').merge();

  // Tô màu nền cho Data để dễ đọc
  sheet.getRange('C6:D10').setBackground('#fdfbf7');
  sheet.getRange('C13:D15').setBackground('#fdfbf7');

  // Căn lề và Wrap text
  sheet.getRange('A5:D15').setVerticalAlignment('top').setWrap(true);
  sheet.getRange('A5:A10').setHorizontalAlignment('center');

  // Kẻ viền (Border)
  sheet.getRange('A5:D10').setBorder(true, true, true, true, true, true);
  sheet.getRange('A13:D15').setBorder(true, true, true, true, true, true);
  
  // Set độ cao dòng cho các ô nhiều nội dung
  sheet.setRowHeight(7, 100); // Nỗi đau
  sheet.setRowHeight(8, 80);  // Kỳ vọng
  sheet.setRowHeight(9, 60);  // Rào cản
  sheet.setRowHeight(10, 60); // Triggers

  SpreadsheetApp.flush();
}
