function createBaoCaoThiTruongLEDSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Báo Cáo TT LED";
  var sheet = ss.getSheetByName(sheetName);
  
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);
  
  // Thiết lập độ rộng cột
  sheet.setColumnWidth(1, 50);  // STT
  sheet.setColumnWidth(2, 250); // Hạng Mục / Tiêu đề
  sheet.setColumnWidth(3, 600); // Nội dung chi tiết
  
  var data = [
    ["BÁO CÁO TỔNG QUAN THỊ TRƯỜNG CHIẾU SÁNG & ĐÈN LED VIỆT NAM (2025 - 2033)", "", ""],
    ["Khách hàng/Dự án:", "DC Construction", ""],
    ["Nguồn dữ liệu tham khảo:", "IMARC Group, Athaco Lighting & Tổng hợp thị trường.", ""],
    ["", "", ""],
    ["1. QUY MÔ VÀ TỐC ĐỘ TĂNG TRƯỞNG (MARKET SIZE & GROWTH)", "", ""],
    ["", "Quy mô hiện tại (2024)", "Đạt mức 566 triệu USD."],
    ["", "Dự phóng quy mô (2033)", "Dự kiến chạm mốc 1.408 triệu USD."],
    ["", "Tốc độ tăng trưởng kép (CAGR)", "Đạt 10,66% trong giai đoạn từ 2025 đến 2033."],
    ["", "Động lực tăng trưởng chính", "Sự dịch chuyển bắt buộc từ đèn sợi đốt/huỳnh quang sang công nghệ LED tiết kiệm điện, cùng các chính sách thúc đẩy \"Tòa nhà xanh\" (Green Building) và \"Thành phố thông minh\" (Smart City) của chính phủ."],
    ["", "", ""],
    ["2. XU HƯỚNG TIÊU DÙNG ĐÈN LED NĂM 2025 (MARKET TRENDS)", "", ""],
    ["", "Chiếu sáng Thông minh (Smart Lighting / IoT)", "Không chỉ là \"bật/tắt\", khách hàng hiện nay yêu cầu hệ thống đèn LED tích hợp cảm biến, điều khiển qua Smartphone/Voice (Wifi, Bluetooth Mesh, Zigbee). Tích hợp mạnh mẽ vào căn hộ cao cấp, biệt thự."],
    ["", "Chiếu sáng lấy Con người làm trung tâm (HCL)", "Xu hướng sử dụng ánh sáng thay đổi theo nhịp sinh học (đổi màu sắc và cường độ sáng từ sáng đến tối) để bảo vệ mắt và tăng hiệu suất làm việc/nghỉ ngơi."],
    ["", "Cá nhân hóa trong Thiết kế Kiến trúc", "Đèn LED trở thành một phần của kiến trúc (đèn ray nam châm, đèn thả trần nghệ thuật, đèn hắt tường giấu kín). Thẩm mỹ tối giản (Minimalism) đang lên ngôi."],
    ["", "Tiêu chuẩn Xanh & Bền vững", "Các công trình lớn bắt buộc phải sử dụng LED hiệu suất cao (lumen/watt lớn) để đạt các chứng chỉ xanh như LEED, Lotus."],
    ["", "", ""],
    ["3. THÁCH THỨC ĐỐI VỚI DOANH NGHIỆP TRONG NGÀNH (CHALLENGES)", "", ""],
    ["", "Cuộc chiến giá cả (Price War)", "Sự tràn ngập của đèn LED giá rẻ, kém chất lượng nhập lậu từ Trung Quốc gây nhiễu loạn giá cả và làm mất niềm tin của người tiêu dùng."],
    ["", "Rào cản về Tiêu chuẩn Kỹ thuật", "Việc áp dụng và kiểm định các tiêu chuẩn quốc gia (TCVN) về tương thích điện từ (EMC), độ hoàn màu (CRI) và tuổi thọ thực tế vẫn chưa đồng bộ."],
    ["", "Sức ép từ các \"Ông lớn\" Nội địa", "Rạng Đông, Điện Quang, Duhal đang nắm giữ thị phần lớn kênh truyền thống, đòi hỏi các đơn vị gia nhập mới phải có chiến lược ngách cực kỳ sắc bén."],
    ["", "", ""],
    ["4. CƠ HỘI CHIẾN LƯỢC CHO DC CONSTRUCTION (OPPORTUNITIES)", "", ""],
    ["", "Điểm chạm giá trị từ Hệ thống chiếu sáng", "Chiếu sáng là hạng mục mang lại cảm xúc thị giác mạnh nhất khi bàn giao nhà/công trình. DC Construction nên tận dụng điều này để \"Up-sale\" và nâng tầm thương hiệu."],
    ["", "Nên tích hợp Giải pháp \"Smart Home Lighting\"", "DC Construction nên chủ động chào các gói thầu \"Thiết kế & Thi công Chiếu sáng Thông minh\" cho Biệt thự/Nhà phố. Đây là hạng mục biên lợi nhuận (Margin) rất cao."],
    ["", "Nên định vị Công trình Chuẩn Xanh", "DC Construction nên cam kết 100% sử dụng đèn LED hiệu suất cao, an toàn cho mắt (CRI > 90) làm tiêu chuẩn mặc định trong các công trình. Điều này giúp gia chủ tiết kiệm 60% tiền điện và tăng uy tín."],
    ["", "Nên đưa vào Thiết kế Chiếu sáng Kiến trúc", "DC Construction nên đưa hạng mục \"Thiết kế kịch bản ánh sáng\" vào từ khâu vẽ 3D nội thất, sử dụng các dòng đèn cao cấp để tạo ra không gian sang trọng mang đậm dấu ấn riêng."]
  ];
  
  sheet.getRange(1, 1, data.length, 3).setValues(data);
  
  // Định dạng Header Chính
  sheet.getRange("A1:C1").merge().setBackground("#172554").setFontColor("white").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(1, 40);
  
  // Định dạng Tiêu đề phụ
  sheet.getRange("A2:C3").setBackground("#f1f5f9").setFontStyle("italic");
  sheet.getRange("A2:A3").setFontWeight("bold");
  
  // Định dạng các Mục Lớn (Heading 1, 2, 3, 4)
  var headingRows = [5, 11, 17, 22];
  headingRows.forEach(function(row) {
    sheet.getRange(row, 1, 1, 3).merge().setBackground("#ea580c").setFontColor("white").setFontWeight("bold").setFontSize(12).setVerticalAlignment("middle");
    sheet.setRowHeight(row, 30);
  });
  
  // Định dạng các Mục Nhỏ
  var subHeadingRanges = ["B6:B9", "B12:B15", "B18:B20", "B23:B26"];
  subHeadingRanges.forEach(function(range) {
    sheet.getRange(range).setFontWeight("bold").setBackground("#e0e7ff").setVerticalAlignment("middle").setWrap(true);
  });
  
  // Định dạng Nội dung
  var contentRanges = ["C6:C9", "C12:C15", "C18:C20", "C23:C26"];
  contentRanges.forEach(function(range) {
    sheet.getRange(range).setVerticalAlignment("middle").setWrap(true);
  });
  
  // Đóng viền (Borders) cho khu vực có dữ liệu
  var dataRanges = ["B6:C9", "B12:C15", "B18:C20", "B23:C26"];
  dataRanges.forEach(function(range) {
    sheet.getRange(range).setBorder(true, true, true, true, true, true, "black", SpreadsheetApp.BorderStyle.SOLID);
  });
  
  // Đóng băng dòng header
  sheet.setFrozenRows(1);
  
  // Đổi Font
  sheet.getRange("A1:C26").setFontFamily("Arial");
  
  Logger.log("Đã tạo thành công Báo Cáo TT LED!");
}
