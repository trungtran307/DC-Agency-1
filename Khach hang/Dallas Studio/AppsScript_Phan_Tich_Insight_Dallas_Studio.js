/**
 * Google Apps Script - TẠO BẢNG PHÂN TÍCH INSIGHT KHÁCH HÀNG DALLAS STUDIO (DIRECT-RUN)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets).
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createCustomerInsightsSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 6. Trang tính sẽ tạo thêm một sheet mới có tên "INSIGHT - DALLAS STUDIO" được định dạng theo tông màu Nâu ấm và Kem sữa của Logo.
 */

function createCustomerInsightsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var baseName = "INSIGHT - DALLAS STUDIO";
  var sheetName = baseName;
  var counter = 1;
  
  // Kiểm tra tên trang tính để tránh trùng lặp và ghi đè
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  
  // 1. Thiết lập phông chữ đồng bộ
  var maxRows = sheet.getMaxRows();
  var maxCols = sheet.getMaxColumns();
  sheet.getRange(1, 1, maxRows, maxCols).setFontFamily("Arial");
  sheet.setHiddenGridlines(false); // Đảm bảo hiện lưới gridline
  
  // --- THIẾT KẾ BANNER CHÍNH (Dòng 1) ---
  sheet.getRange("A1:E1").merge();
  var mainTitle = sheet.getRange("A1");
  mainTitle.setValue("BẢNG PHÂN TÍCH INSIGHT KHÁCH HÀNG MỤC TIÊU - TIỆM CƯỚI DALLAS");
  mainTitle.setBackground("#5a4647"); // Tông nâu sô-cô-la sẫm từ logo Dallas
  mainTitle.setFontColor("#fffaee"); // Chữ màu kem nhạt từ logo
  mainTitle.setFontSize(14);
  mainTitle.setFontWeight("bold");
  mainTitle.setHorizontalAlignment("center");
  mainTitle.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  // Dòng 2 trống để tạo khoảng giãn cách trực quan
  sheet.setRowHeight(2, 15);
  
  // --- PHẦN I: CHÂN DUNG 3 NHÓM ĐỐI TƯỢNG (Dòng 3) ---
  sheet.getRange("A3:E3").merge();
  var secTitle1 = sheet.getRange("A3");
  secTitle1.setValue("I. CHÂN DUNG CÁC NHÓM ĐỐI TƯỢNG KHÁCH HÀNG MỤC TIÊU (B2C)");
  secTitle1.setBackground("#fffaee");
  secTitle1.setFontColor("#5a4647");
  secTitle1.setFontWeight("bold");
  secTitle1.setFontSize(11);
  secTitle1.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 30);
  
  // Tiêu đề cột Phần I (Dòng 4)
  var headers1 = [
    "Nhóm đối tượng",
    "Độ tuổi",
    "Đặc điểm nhân khẩu",
    "Phong cách sống & Hành vi",
    "Quyết định mua hàng"
  ];
  sheet.getRange("A4:E4").setValues([headers1]);
  sheet.getRange("A4:E4").setBackground("#5a4647").setFontColor("#ffffff").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(4, 30);
  
  // Nội dung Phần I (Dòng 5 đến 7)
  var personasData = [
    [
      "1. Cặp đôi trẻ hiện đại (Modern Youth)",
      "18 - 24 tuổi",
      "Học sinh, sinh viên, người mới đi làm thu nhập trung bình (7 - 12 triệu VNĐ/tháng).",
      "Yêu thích mạng xã hội (TikTok, Reels, Instagram), bắt trend nhanh, thích sự tự do, năng động và cởi mở.",
      "Bị ảnh hưởng mạnh bởi hình ảnh/video thực tế trên mạng xã hội, các review chân thực và chia sẻ từ bạn bè."
    ],
    [
      "2. Cặp đôi bận rộn (Busy Professionals)",
      "25 - 34 tuổi",
      "Nhân viên văn phòng, công chức, tiểu thương, freelancer thu nhập ổn định (12 - 25 triệu VNĐ/tháng).",
      "Bận rộn với công việc, có ít thời gian chuẩn bị đám cưới độc lập, thích sự tiện lợi, chuyên nghiệp và nhanh gọn.",
      "Đánh giá cao quy trình phục vụ rõ ràng, cam kết hợp đồng minh bạch không phát sinh, và sự tối ưu thời gian."
    ],
    [
      "3. Cặp đôi cao cấp / Kỹ tính (High-end Custom)",
      "24 - 34 tuổi",
      "Doanh nhân, quản lý cấp cao, người có thu nhập cao (Ngân sách chụp ảnh cưới sẵn sàng chi >20 triệu VNĐ).",
      "Có gu thẩm mỹ cao, yêu thích sự tinh tế, độc bản, sang trọng mang phong cách châu Âu hoặc chiều sâu nghệ thuật.",
      "Sẵn sàng trả chi phí cao để đổi lấy chất lượng váy cưới thiết kế độc bản và một ekip chụp ảnh riêng có danh tiếng."
    ]
  ];
  sheet.getRange("A5:E7").setValues(personasData);
  sheet.getRange("A5:E7").setFontSize(9.5).setVerticalAlignment("top").setWrap(true);
  
  for (var r = 5; r <= 7; r++) {
    sheet.getRange(r, 1).setFontWeight("bold").setFontColor("#5a4647");
    var rowBg = (r % 2 === 1) ? "#ffffff" : "#fcfbf9";
    sheet.getRange(r, 1, 1, 5).setBackground(rowBg);
  }
  
  // Dòng 8 trống
  sheet.setRowHeight(8, 15);
  
  // --- PHẦN II: NỖI ĐAU THẦM KÍN VÀ KỲ VỌNG SÂU SẮC (Dòng 9) ---
  sheet.getRange("A9:E9").merge();
  var secTitle2 = sheet.getRange("A9");
  secTitle2.setValue("II. BẢN ĐỒ NỖI ĐAU THẦM KÍN & KỲ VỌNG SÂU SẮC CỦA DÂU RỂ");
  secTitle2.setBackground("#fffaee");
  secTitle2.setFontColor("#5a4647");
  secTitle2.setFontWeight("bold");
  secTitle2.setFontSize(11);
  secTitle2.setVerticalAlignment("middle");
  sheet.setRowHeight(9, 30);
  
  // Tiêu đề cột Phần II (Dòng 10)
  sheet.getRange("A10:C10").merge().setValue("NỖI ĐAU THẦM KÍN (HIDDEN PAIN POINTS)").setBackground("#5a4647").setFontColor("#fffaee").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");
  sheet.getRange("D10:E10").merge().setValue("KỲ VỌNG CỐT LÕI (DESIRES & MOTIVATIONS)").setBackground("#806e6e").setFontColor("#ffffff").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");
  sheet.setRowHeight(10, 25);
  
  // Nội dung Phần II (Dòng 11)
  var painsText = "• Sợ bị 'ĐƠ' trước ống kính: 90% chú rể và dâu rể không quen đứng trước camera chuyên nghiệp. Rất sợ ekip ép tạo dáng gượng gạo, 'sến' và không tự nhiên.\n• Sợ 'ảnh cưới công nghiệp': Ghét cảm giác bộ ảnh của mình giống hệt hàng trăm cặp đôi khác; sợ phim trường công cộng bị quá tải, chen chúc chờ đợi mệt mỏi dưới nắng nóng.\n• Sợ chi phí ẩn phát sinh: Cực kỳ dị ứng việc studio mập mờ giá cả rồi phát sinh phí váy cưới nước 1, phí makeup, phí di chuyển...\n• Sợ váy cưới cũ/lỗi form: Lo sợ form váy cưới thô ráp làm lộ khuyết điểm cơ thể (bắp tay to, eo bánh mì...).";
  var desiresText = "• Album ảnh là cuốn 'Nhật ký tình yêu': Muốn bắt trọn ánh mắt, nụ cười và cảm xúc tự nhiên, chân thực của hai người khi ở bên nhau.\n• Làm phiên bản lộng lẫy nhất một cách dễ dàng: Khoác lên chiếc váy cưới thiết kế cao cấp tôn dáng cực tốt, chất vải mềm nhẹ thoải mái.\n• Trải nghiệm chụp ảnh thảnh thơi: Buổi chụp như một chuyến hẹn hò lãng mạn tại phim trường độc quyền riêng tư của studio, được chăm sóc chu đáo A-Z.";
  
  sheet.getRange("A11:C11").merge().setValue(painsText).setVerticalAlignment("top").setFontSize(9.5).setWrap(true);
  sheet.getRange("D11:E11").merge().setValue(desiresText).setVerticalAlignment("top").setFontSize(9.5).setWrap(true);
  sheet.setRowHeight(11, 130);
  
  // Dòng 12 trống
  sheet.setRowHeight(12, 15);
  
  // --- PHẦN III: ĐỀ XUẤT THÔNG ĐIỆP & MARKETING HOOKS (Dòng 13) ---
  sheet.getRange("A13:E13").merge();
  var secTitle3 = sheet.getRange("A13");
  secTitle3.setValue("III. ĐỀ XUẤT THÔNG ĐIỆP MARKETING & MARKETING HOOKS THỰC CHIẾN");
  secTitle3.setBackground("#fffaee");
  secTitle3.setFontColor("#5a4647");
  secTitle3.setFontWeight("bold");
  secTitle3.setFontSize(11);
  secTitle3.setVerticalAlignment("middle");
  sheet.setRowHeight(13, 30);
  
  // Tiêu đề cột Phần III (Dòng 14)
  var headers3 = [
    "Insight khai thác",
    "Thông điệp truyền thông chủ đạo (Core Message)",
    "Marketing Hooks thực chiến (Phòng Content triển khai)",
    "", // Merged
    ""  // Merged
  ];
  sheet.getRange("A14:B14").setValues([headers3.slice(0,2)]);
  sheet.getRange("C14:E14").merge().setValue(headers3[2]);
  sheet.getRange("A14:E14").setBackground("#5a4647").setFontColor("#ffffff").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(14, 25);
  
  // Nội dung Phần III (Dòng 15 đến 18)
  var marketingData = [
    [
      "1. Sợ tạo dáng bị đơ cứng, mất tự nhiên",
      "\"Bạn chỉ việc yêu nhau, bắt trọn cảm xúc tự nhiên cứ để Dallas lo.\"",
      "• “Chú rể sợ đơ trước ống kính? Đọc ngay 3 bí kíp cười tự nhiên từ ekip chụp ảnh của Dallas Studio.”\n• “Không rập khuôn, không ép dáng. Dallas bắt trọn những khoảnh khắc bạn đùa vui tự nhiên nhất bên người ấy.”"
    ],
    [
      "2. Sợ chen chúc xếp hàng ở phim trường lớn",
      "\"Trải nghiệm không gian chụp ảnh cưới lãng mạn riêng tư tại Phim trường độc quyền Dallas.\"",
      "• “Quên đi cảnh xếp hàng chờ đợi dưới cái nóng mùa hè. Dallas sở hữu phim trường độc quyền riêng tư mát mẻ chỉ dành riêng cho bạn.”\n• “Góc riêng tư cho cảm xúc thăng hoa. Chụp ảnh cưới thảnh thơi như một buổi hẹn hò cuối tuần.”"
    ],
    [
      "3. Sợ bảng giá mập mờ, phát sinh chi phí ẩn",
      "\"Dallas Studio cam kết bảng giá trọn gói 100% - Không phát sinh dù chỉ 1 đồng.\"",
      "• “Ký hợp đồng là yên tâm cưới. Dallas công khai minh bạch mọi chi phí từ chụp ảnh, trang điểm tới váy cưới từ A-Z ngay từ đầu.”\n• “Không phí ẩn, không phụ thu thuê váy thiết kế nước 1. Trải nghiệm dịch vụ cưới chuẩn mực 5 sao.”"
    ],
    [
      "4. Sợ váy cưới cũ thô, không chuẩn tôn dáng",
      "\"Tự tin lộng lẫy với BST váy cưới thiết kế độc bản, chuẩn form tôn dáng cho dâu Hải Phòng.\"",
      "• “Mọi cô dâu đều có khuyết điểm, nhưng váy cưới của Dallas sinh ra để làm bạn trở nên hoàn hảo và tự tin nhất.”\n• “Ưu đãi đặc quyền thử miễn phí váy cưới thiết kế cao cấp độc bản cho mùa cưới tháng 6. Đặt lịch ngay!”"
    ]
  ];
  
  // Ghi dữ liệu vào bảng
  for (var i = 0; i < marketingData.length; i++) {
    var r = 15 + i;
    sheet.getRange(r, 1).setValue(marketingData[i][0]);
    sheet.getRange(r, 2).setValue(marketingData[i][1]);
    sheet.getRange(r, 3, 1, 3).merge().setValue(marketingData[i][2]);
    
    sheet.getRange(r, 1).setFontWeight("bold").setFontColor("#5a4647");
    var rowBg = (r % 2 === 1) ? "#ffffff" : "#fcfbf9";
    sheet.getRange(r, 1, 1, 5).setBackground(rowBg);
  }
  sheet.getRange("A15:E18").setFontSize(9.5).setVerticalAlignment("top").setWrap(true);
  
  // --- THIẾT LẬP ĐƯỜNG VIỀN ---
  // Viền Phần I
  sheet.getRange("A4:E7").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  // Viền Phần II
  sheet.getRange("A10:C11").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange("D10:E11").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  // Viền Phần III
  sheet.getRange("A14:E18").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  
  // --- THIẾT LẬP ĐỘ RỘNG CỘT ---
  sheet.setColumnWidth(1, 180); // Cột Nhóm đối tượng / Insight
  sheet.setColumnWidth(2, 230); // Độ tuổi / Thông điệp truyền thông
  sheet.setColumnWidth(3, 220); // Nhân khẩu / Hooks cột 1
  sheet.setColumnWidth(4, 220); // Hành vi / Hooks cột 2
  sheet.setColumnWidth(5, 230); // Quyết định / Hooks cột 3
  
  SpreadsheetApp.flush();
  Logger.log("Đã tạo bảng phân tích insight khách hàng thành công tại sheet '" + sheetName + "'!");
}
