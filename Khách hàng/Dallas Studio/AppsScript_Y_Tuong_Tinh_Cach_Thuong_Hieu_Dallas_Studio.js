/**
 * Google Apps Script - TẠO BẢNG Ý TƯỞNG TÍNH CÁCH THƯƠNG HIỆU DALLAS STUDIO (DIRECT-RUN)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets).
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createBrandPersonalitySheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 6. Trang tính sẽ tạo thêm một sheet mới có tên "TÍNH CÁCH THƯƠNG HIỆU - DALLAS" được định dạng theo tông màu Nâu ấm và Kem sữa của Logo.
 */

function createBrandPersonalitySheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var baseName = "TÍNH CÁCH THƯƠNG HIỆU - DALLAS";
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
  mainTitle.setValue("Ý TƯỞNG TÍNH CÁCH THƯƠNG HIỆU (BRAND PERSONALITY) - DALLAS STUDIO");
  mainTitle.setBackground("#5a4647"); // Tông nâu sô-cô-la sẫm từ logo Dallas
  mainTitle.setFontColor("#fffaee"); // Chữ màu kem nhạt từ logo
  mainTitle.setFontSize(13);
  mainTitle.setFontWeight("bold");
  mainTitle.setHorizontalAlignment("center");
  mainTitle.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  // Dòng 2 trống để tạo khoảng giãn cách trực quan
  sheet.setRowHeight(2, 15);
  
  // --- PHẦN I: HÌNH TƯỢNG ĐỒNG NHẤT (Dòng 3) ---
  sheet.getRange("A3:E3").merge();
  var secTitle1 = sheet.getRange("A3");
  secTitle1.setValue("I. HÌNH TƯỢNG ĐỒNG NHẤT: THE EMPATHETIC ROMANTIC STYLIST");
  secTitle1.setBackground("#fffaee");
  secTitle1.setFontColor("#5a4647");
  secTitle1.setFontWeight("bold");
  secTitle1.setFontSize(11);
  secTitle1.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 30);
  
  // Headers của Phần I (Dòng 4)
  var headersPart1 = ["Nét tính cách cốt lõi", "Vai trò định vị", "Cách biểu hiện truyền thông", "Lợi ích mang lại cho dâu rể", ""];
  sheet.getRange("A4:D4").setValues([headersPart1.slice(0,4)]);
  sheet.getRange("A4:D4").setBackground("#5a4647").setFontColor("#ffffff").setFontWeight("bold").setFontSize(9.5).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(4, 25);
  
  // Nội dung Phần I (Dòng 5 đến 7)
  var part1Data = [
    [
      "1. Người Bạn Đồng Hành\n(The Empathetic Friend)",
      "Lắng nghe, thấu cảm, cởi mở và chân thành.",
      "Sử dụng ngôn từ gần gũi như 'Dallas & dâu rể', 'tụi mình'. Viết bài giải tỏa các nỗi sợ lớn nhất (sợ đơ, sợ chi phí phát sinh, sợ bị gắt).",
      "Dâu rể cảm thấy an tâm tuyệt đối, gạt bỏ lo lắng, tin tưởng ký hợp đồng nhờ cam kết trọn gói 100% minh bạch."
    ],
    [
      "2. Người Kể Chuyện Tình\n(The Romantic Storyteller)",
      "Lãng mạn, tinh tế, giàu chất thơ và tôn trọng cảm xúc tự nhiên.",
      "Khai thác triệt để lợi thế 'Phim trường riêng tư' - nơi dâu rể thoải mái tự do thể hiện cử chỉ yêu thương mà không bị dòm ngó. Viết bài dạng Storytelling ngắn đi kèm album.",
      "Lưu giữ lại trọn vẹn những khoảnh khắc đắt giá nhất, những cái ôm nụ cười cảm xúc thật nhất để làm kỷ niệm trọn đời."
    ],
    [
      "3. Chuyên Gia Phong Cách\n(The Bespoke Stylist)",
      "Chuyên nghiệp, thời thượng, sắc sảo và tỉ mỉ có gu cao.",
      "Tập trung quay cận cảnh quá trình thử váy tôn dáng che khuyết điểm (Bespoke fitting) và phong cách trang điểm trong trẻo chuẩn Hàn làm nổi bật nét thanh tú của cô dâu.",
      "Giúp cô dâu tự tin tỏa sáng tuyệt đối, không còn lo lắng về khuyết điểm ngoại hình (mập, gầy, thấp, bắp tay to...)"
    ]
  ];
  sheet.getRange("A5:D7").setValues(part1Data);
  sheet.getRange("A5:D7").setFontSize(9.5).setVerticalAlignment("top").setWrap(true);
  
  for (var r = 5; r <= 7; r++) {
    sheet.getRange(r, 1).setFontWeight("bold").setFontColor("#5a4647");
    var rowBg = (r % 2 === 1) ? "#ffffff" : "#fcfbf9";
    sheet.getRange(r, 1, 1, 4).setBackground(rowBg);
  }
  
  // Dòng 8 trống
  sheet.setRowHeight(8, 15);
  
  // --- PHẦN II: HÌNH MẪU & GIỌNG ĐIỆU (Dòng 9) ---
  sheet.getRange("A9:E9").merge();
  var secTitle2 = sheet.getRange("A9");
  secTitle2.setValue("II. PHÂN BỔ HÌNH MẪU THƯƠNG HIỆU & QUY TẮC GIỌNG ĐIỆU");
  secTitle2.setBackground("#fffaee");
  secTitle2.setFontColor("#5a4647");
  secTitle2.setFontWeight("bold");
  secTitle2.setFontSize(11);
  secTitle2.setVerticalAlignment("middle");
  sheet.setRowHeight(9, 30);
  
  // Tiêu đề cột Phần II (Dòng 10)
  sheet.getRange("A10:B10").merge().setValue("PHÂN BỔ HÌNH MẪU (ARCHETYPES)").setBackground("#5a4647").setFontColor("#ffffff").setFontWeight("bold").setFontSize(9.5).setHorizontalAlignment("center");
  sheet.getRange("C10:D10").merge().setValue("QUY TẮC GIỌNG ĐIỆU (TONE OF VOICE)").setBackground("#806e6e").setFontColor("#ffffff").setFontWeight("bold").setFontSize(9.5).setHorizontalAlignment("center");
  sheet.setRowHeight(10, 25);
  
  // Nội dung Phần II (Dòng 11)
  var archetypeText = "• 50% THE LOVER (Người Tình): Kết nối sâu sắc về cảm xúc, tôn vinh tình yêu ngọt ngào chân thật qua lăng kính lãng mạn tự nhiên.\n\n" +
                      "• 30% THE CAREGIVER (Người Chăm Sóc): Thấu cảm mọi nỗi sợ của dâu rể, che chở và mang lại sự an tâm bằng quy trình dịch vụ minh bạch.\n\n" +
                      "• 20% THE CREATOR (Người Kiến Tạo): Gu thẩm mỹ tinh tế thời thượng, kiến tạo chiếc váy thiết kế Bespoke ôm khít và makeup trong trẻo chuẩn form dâu.";
                      
  var toneText = "✔️ NÊN (DO):\n" +
                 "• Chân thành & Đồng cảm: Viết như đang trò chuyện cởi mở với dâu rể. Thấu hiểu những lo lắng thực tế.\n" +
                 "• Lãng mạn & Nên thơ: Ngôn từ bay bổng nhẹ nhàng khi kể chuyện tình hay tả chất liệu voan/satin cao cấp.\n" +
                 "• Minh bạch & Chuyên nghiệp: Thông tin rõ ràng, bảng giá trọn gói không ẩn phí.\n\n" +
                 "❌ KHÔNG NÊN (DON'T):\n" +
                 "• Tránh giật tít xả kho, đại hạ giá rẻ tiền làm mất tính cao cấp.\n" +
                 "• Tuyệt đối không tự xưng đao to búa lớn (đẳng cấp hoàng gia, độc nhất vô nhị).\n" +
                 "• Tránh mập mờ chi phí.";
                 
  sheet.getRange("A11:B11").merge().setValue(archetypeText).setVerticalAlignment("top").setFontSize(9.5).setWrap(true);
  sheet.getRange("C11:D11").merge().setValue(toneText).setVerticalAlignment("top").setFontSize(9.5).setWrap(true);
  sheet.setRowHeight(11, 190);
  
  sheet.getRange("A11:B11").setBackground("#ffffff");
  sheet.getRange("C11:D11").setBackground("#fcfbf9");
  
  // Dòng 12 trống
  sheet.setRowHeight(12, 15);
  
  // --- PHẦN III: 3 TRỤ CỘT NỘI DUNG THỰC CHIẾN (Dòng 13) ---
  sheet.getRange("A13:E13").merge();
  var secTitle3 = sheet.getRange("A13");
  secTitle3.setValue("III. 3 TRỤ CỘT NỘI DUNG THỰC CHIẾN (CONTENT PILLARS)");
  secTitle3.setBackground("#fffaee");
  secTitle3.setFontColor("#5a4647");
  secTitle3.setFontWeight("bold");
  secTitle3.setFontSize(11);
  secTitle3.setVerticalAlignment("middle");
  sheet.setRowHeight(13, 30);
  
  // Tiêu đề cột Phần III (Dòng 14)
  var headersPart3 = ["Tên trụ cột nội dung", "Trọng tâm tính cách hướng tới", "Định dạng nội dung triển khai", "Ý tưởng câu tiêu đề (Hooks) thực chiến", ""];
  sheet.getRange("A14:D14").setValues([headersPart3.slice(0,4)]);
  sheet.getRange("A14:D14").setBackground("#5a4647").setFontColor("#ffffff").setFontWeight("bold").setFontSize(9.5).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(14, 25);
  
  // Nội dung Phần III (Dòng 15 đến 17)
  var part3Data = [
    [
      "Trụ cột 1: ĐỒNG HÀNH KHÔNG NỖI SỢ",
      "Thấu cảm, chân thành, giải tỏa âu lo cho dâu rể.",
      "Bài viết tâm sự chia sẻ tips chuẩn bị cưới, checklist dâu rể, video phỏng vấn khách hàng thực tế sau chụp ảnh.",
      "• 'Góc cam kết: 3 chi phí ẩn dễ phát sinh nhất khi chụp ảnh cưới và cách Dallas trọn gói 100% bằng hợp đồng.'\n• 'Nếu chú rể của bạn là người sợ ống kính: Đọc ngay bí quyết bắt trọn khoảnh khắc đùa vui tự nhiên này từ ekip Dallas.'"
    ],
    [
      "Trụ cột 2: BẢN TÌNH CA CẢM XÚC",
      "Lãng mạn, mộc mạc, nên thơ và tự nhiên.",
      "Album ảnh cưới dạng kể chuyện (candid/storytelling), các Reels/TikTok slow-motion hậu trường lãng mạn dưới dạng dọc.",
      "• 'Phim trường độc quyền Dallas: Nơi dâu rể tự do hẹn hò, không lo chen chúc dưới nắng nóng, không lo người lạ nhìn ngó.'\n• 'Chúng tôi không chụp ảnh bắt bạn phải cười gượng gạo, Dallas lưu giữ cái tựa đầu bình yên và ánh mắt siết chặt của riêng hai bạn.'"
    ],
    [
      "Trụ cột 3: ĐO NI TÔN VÁC",
      "Chuyên nghiệp, tỉ mỉ, có gu thẩm mỹ cao.",
      "Video ngắn cận cảnh thử váy (Bespoke fitting), hình ảnh macro chất liệu cao cấp và cẩm nang chọn váy theo dáng người cô dâu.",
      "• 'Dành riêng cho cô dâu lo lắng về bắp tay to hay vòng 2 chưa thon gọn: Trải nghiệm phom dáng nẹp eo độc quyền tại showroom Dallas.'\n• 'Trang điểm cô dâu chuẩn Dallas: Giữ trọn nét thanh tú tự nhiên của gương mặt, chỉ thêm phần rạng rỡ và trong trẻo.'"
    ]
  ];
  sheet.getRange("A15:D17").setValues(part3Data);
  sheet.getRange("A15:D17").setFontSize(9.5).setVerticalAlignment("top").setWrap(true);
  
  for (var r = 15; r <= 17; r++) {
    sheet.getRange(r, 1).setFontWeight("bold").setFontColor("#5a4647");
    var rowBg = (r % 2 === 1) ? "#ffffff" : "#fcfbf9";
    sheet.getRange(r, 1, 1, 4).setBackground(rowBg);
  }
  
  // Dòng 18 trống
  sheet.setRowHeight(18, 15);
  
  // --- PHẦN IV: TRIỂN KHAI ĐA KÊNH (Dòng 19) ---
  sheet.getRange("A19:E19").merge();
  var secTitle4 = sheet.getRange("A19");
  secTitle4.setValue("IV. KẾ HOẠCH TRIỂN KHAI ĐA KÊNH HÀNH ĐỘNG");
  secTitle4.setBackground("#fffaee");
  secTitle4.setFontColor("#5a4647");
  secTitle4.setFontWeight("bold");
  secTitle4.setFontSize(11);
  secTitle4.setVerticalAlignment("middle");
  sheet.setRowHeight(19, 30);
  
  // Tiêu đề cột Phần IV (Dòng 20)
  var headersPart4 = ["Kênh tiếp cận truyền thông", "Cách phối hợp tính cách cốt lõi", "Chi tiết thực thi Marketing", "KPI & Đo lường mong muốn", ""];
  sheet.getRange("A20:D20").setValues([headersPart4.slice(0,4)]);
  sheet.getRange("A20:D20").setBackground("#5a4647").setFontColor("#ffffff").setFontWeight("bold").setFontSize(9.5).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(20, 25);
  
  // Nội dung Phần IV (Dòng 21 đến 23)
  var part4Data = [
    [
      "1. Facebook Messenger Lead Ads",
      "Tính cách 'THẤU CẢM' làm trọng tâm.",
      "Thiết lập chiến dịch chạy quảng cáo tin nhắn tại Hải Phòng, sử dụng hình ảnh thực tế dâu rể, content cam kết trọn gói 100% minh bạch và tặng kèm đặc quyền mặc váy thiết kế nước 1 miễn phí để thu hút đăng ký inbox.",
      "Tập trung thu Lead chất lượng hỏi giá (tỷ lệ Lead/Inbox > 80% có nhu cầu thực tế)."
    ],
    [
      "2. TikTok & Facebook Reels",
      "Tính cách 'LÃNG MẠN' & 'PHONG CÁCH'.",
      "Đăng tải đều đặn hậu trường cô dâu thử váy nẹp eo tôn dáng tại showroom, ekip hướng dẫn dâu rể cười đùa tự nhiên thoải mái tại phim trường riêng tư độc quyền.",
      "Tiếp cận dâu rể Gen Z tự nhiên, kéo tương tác tự nhiên và xây dựng nhận diện thương hiệu lãng mạn."
    ],
    [
      "3. Trải nghiệm tại Showroom",
      "Đồng bộ cả 3 nét tính cách thực tế.",
      "Ekip Quán Toan tiếp đón chân thành như 'Người bạn' (nước uống, cởi mở), stylist tư vấn chọn váy chuẩn phom tôn dáng như 'Chuyên gia phong cách', chụp thử nhẹ nhàng tại góc phim trường riêng tư đầy 'Lãng mạn'.",
      "Tối ưu tỷ lệ chốt hợp đồng trực tiếp tại showroom (Conversion Rate > 75% khách ghé tiệm)."
    ]
  ];
  sheet.getRange("A21:D23").setValues(part4Data);
  sheet.getRange("A21:D23").setFontSize(9.5).setVerticalAlignment("top").setWrap(true);
  
  for (var r = 21; r <= 23; r++) {
    sheet.getRange(r, 1).setFontWeight("bold").setFontColor("#5a4647");
    var rowBg = (r % 2 === 1) ? "#ffffff" : "#fcfbf9";
    sheet.getRange(r, 1, 1, 4).setBackground(rowBg);
  }
  
  // --- THIẾT LẬP ĐƯỜNG VIỀN ---
  // Viền cho Phần I
  sheet.getRange("A4:D7").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  // Viền cho Phần II
  sheet.getRange("A10:D11").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  // Viền cho Phần III
  sheet.getRange("A14:D17").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  // Viền cho Phần IV
  sheet.getRange("A20:D23").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  
  // --- THIẾT LẬP ĐỘ RỘNG CỘT TỐI ƯU ---
  sheet.setColumnWidth(1, 190); // Cột 1: Nét tính cách / Tiêu đề / Kênh
  sheet.setColumnWidth(2, 230); // Cột 2: Vai trò / Chi tiết phối hợp
  sheet.setColumnWidth(3, 330); // Cột 3: Biểu hiện / Thực thi Marketing
  sheet.setColumnWidth(4, 380); // Cột 4: Lợi ích / Hooks / KPI
  sheet.setColumnWidth(5, 40);  // Cột đệm
  
  SpreadsheetApp.flush();
  Logger.log("Đã tạo bảng Ý tưởng Tính cách Thương hiệu thành công tại sheet '" + sheetName + "'!");
}
