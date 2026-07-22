/**
 * Google Apps Script - TẠO BẢNG PHÂN TÍCH ĐỐI THỦ DALLAS STUDIO (DIRECT-RUN)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets).
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createCompetitorAnalysisSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 6. Trang tính sẽ tạo thêm một sheet mới có tên "ĐỐI THỦ - DALLAS STUDIO" được định dạng theo tông màu Nâu ấm và Kem sữa của Logo.
 */

function createCompetitorAnalysisSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var baseName = "ĐỐI THỦ - DALLAS STUDIO";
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
  sheet.getRange("A1:F1").merge();
  var mainTitle = sheet.getRange("A1");
  mainTitle.setValue("BẢNG PHÂN TÍCH ĐỐI THỦ CẠNH TRANH - TIỆM CƯỚI DALLAS");
  mainTitle.setBackground("#5a4647"); // Tông nâu sô-cô-la sẫm từ logo Dallas
  mainTitle.setFontColor("#fffaee"); // Chữ màu kem nhạt từ logo
  mainTitle.setFontSize(14);
  mainTitle.setFontWeight("bold");
  mainTitle.setHorizontalAlignment("center");
  mainTitle.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  // Dòng 2 trống để tạo khoảng giãn cách trực quan
  sheet.setRowHeight(2, 15);
  
  // --- PHÂN PHẦN I: MA TRẬN SO SÁNH (Dòng 3) ---
  sheet.getRange("A3:F3").merge();
  var secTitle1 = sheet.getRange("A3");
  secTitle1.setValue("I. MA TRẬN SO SÁNH ĐỐI THỦ CẠNH TRANH TRỰC TIẾP & GIÁN TIẾP");
  secTitle1.setBackground("#fffaee");
  secTitle1.setFontColor("#5a4647");
  secTitle1.setFontWeight("bold");
  secTitle1.setFontSize(11);
  secTitle1.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 30);
  
  // --- TIÊU ĐỀ CỘT - HEADERS (Dòng 4) ---
  var headers = [
    "Tiêu chí so sánh", 
    "Calila Wedding (HP)", 
    "Layla Bridal Studio", 
    "Hoang Hollywood Bridal", 
    "LAEM Couture Wedding", 
    "DALLAS STUDIO (Định vị)"
  ];
  var headerRange = sheet.getRange("A4:F4");
  headerRange.setValues([headers]);
  headerRange.setBackground("#5a4647");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(10);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(4, 35);
  
  // --- NỘI DUNG MA TRẬN SO SÁNH ---
  var matrixData = [
    [
      "Link Fanpage",
      "https://www.facebook.com/CalilaWedding192ToHieu/",
      "https://www.facebook.com/laylabridal/",
      "https://www.facebook.com/CuahangvaycuoiHaiPhong/",
      "https://www.facebook.com/laemcouturewedding/",
      "https://www.facebook.com/people/Dallas-Studio/100088915753596/"
    ],
    [
      "Phong cách ảnh",
      "Truyền thống, tạo dáng rập khuôn cứng nhắc.",
      "Tối giản, nhẹ nhàng, nước ảnh trong trẻo tự nhiên kiểu thanh xuân Hàn Quốc.",
      "Cinematic (Điện ảnh), ánh sáng khối nghệ thuật, dàn dựng đạo cụ chi tiết và chụp ảnh concept cá nhân/sinh nhật.",
      "Thời trang Hàn Quốc sang trọng, nghệ thuật và thời trang.",
      "Lãng mạn nhẹ nhàng, chú trọng bắt trọn cảm xúc chân thực và kể câu chuyện tình yêu tự nhiên độc bản."
    ],
    [
      "Chất lượng váy cưới",
      "Khá tốt. Tập trung nhiều mẫu váy cưới xòe bồng công chúa lộng lẫy đính đá lấp lánh.",
      "Khá tốt. Thiên về dòng váy satin tối giản, nhẹ nhàng và tôn dáng thanh lịch.",
      "Trung bình. Chủ yếu là váy phổ thông phục vụ concept nghệ thuật chụp ảnh, thiếu các dòng váy cao cấp thiết kế.",
      "Cao cấp. Thế mạnh hàng đầu về áo dài cưới thiết kế, may đo thủ công tỉ mỉ và váy cưới đính cườm đá cao cấp độc bản.",
      "Cao cấp. Váy cưới thiết kế độc bản, tôn dáng tối đa, nhẹ nhàng và liên tục cập nhật xu hướng."
    ],
    [
      "Địa điểm / Phim trường",
      "Chụp tại các phim trường công cộng (dễ trùng bối cảnh).",
      "Chụp tại các phim trường công cộng đại trà.",
      "Góc chụp studio nghệ thuật kết hợp đạo cụ hoặc phim trường công.",
      "Chụp tại các phim trường công cộng hoặc ngoại cảnh tối giản.",
      "Sở hữu PHIM TRƯỜNG ĐỘC QUỀN RIÊNG BIỆT của studio, đảm bảo bối cảnh đa dạng, riêng tư và thoải mái."
    ],
    [
      "Phân khúc giá",
      "10.000.000 VNĐ - 20.000.000 VNĐ",
      "8.000.000 VNĐ - 15.000.000 VNĐ",
      "6.000.000 VNĐ - 15.000.000 VNĐ",
      "15.000.000 VNĐ - 25.000.000 VNĐ",
      "12.500.000 VNĐ - 25.000.000 VNĐ (Phân khúc trung - cao cấp 500$ - 1000$)"
    ],
    [
      "Kênh Marketing & ads",
      "Chạy quảng cáo Facebook cơ bản, tận dụng vị trí mặt tiền Tô Hiệu sầm uất.",
      "Quảng cáo hình ảnh tối giản, thu hút các cặp đôi có gu thanh xuân.",
      "Kênh thương hiệu cá nhân kết hợp quảng cáo dịch vụ đào tạo nhiếp ảnh/makeup.",
      "Quảng cáo áo dài cưới, váy cưới thiết kế cao cấp, lượng tương tác tự nhiên trên page rất lớn.",
      "Khai thác video ngắn Reels/TikTok về hậu trường thử váy, chạy quảng cáo Lead thế hệ mới, làm content đánh trúng nỗi đau khách hàng."
    ]
  ];
  
  var matrixRange = sheet.getRange(5, 1, 6, 6);
  matrixRange.setValues(matrixData);
  matrixRange.setFontSize(9.5);
  matrixRange.setVerticalAlignment("top");
  
  // Định dạng viền và màu nền cho Ma trận so sánh
  for (var r = 5; r <= 10; r++) {
    // Zebra striping cho các đối thủ cạnh tranh (Cột A đến E)
    var rowBg = (r % 2 === 1) ? "#ffffff" : "#fcfbf9";
    sheet.getRange(r, 1, 1, 5).setBackground(rowBg);
    
    // Cột A (Tiêu chí) in đậm chữ nâu sẫm
    var criteriaCell = sheet.getRange(r, 1);
    criteriaCell.setFontWeight("bold");
    criteriaCell.setFontColor("#5a4647");
    
    // Nổi bật cột Dallas Studio (Cột F) bằng màu vàng kem nhạt từ logo để tăng sự chú ý
    var dallasCell = sheet.getRange(r, 6);
    dallasCell.setBackground("#fffaee");
    dallasCell.setFontColor("#5a4647");
    dallasCell.setFontWeight("bold");
  }
  
  // Dòng 11 trống
  sheet.setRowHeight(11, 15);
  
  // --- PHÂN PHẦN II: PHÂN TÍCH SWOT CỦA DALLAS (Dòng 12) ---
  sheet.getRange("A12:F12").merge();
  var secTitle2 = sheet.getRange("A12");
  secTitle2.setValue("II. PHÂN TÍCH SWOT & ĐỊNH VỊ CHIẾN LƯỢC CỦA DALLAS STUDIO");
  secTitle2.setBackground("#fffaee");
  secTitle2.setFontColor("#5a4647");
  secTitle2.setFontWeight("bold");
  secTitle2.setFontSize(11);
  secTitle2.setVerticalAlignment("middle");
  sheet.setRowHeight(12, 30);
  
  // Thiết kế bảng SWOT 4 ô (Dòng 13 đến 17)
  // Tiêu đề SWOT
  sheet.getRange("A13:C13").merge().setValue("ĐIỂM MẠNH (STRENGTHS)").setBackground("#5a4647").setFontColor("#fffaee").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");
  sheet.getRange("D13:F13").merge().setValue("ĐIỂM YẾU (WEAKNESSES)").setBackground("#806e6e").setFontColor("#ffffff").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");
  
  // Nội dung S và W (Dòng 14)
  var strengthsText = "• Có gu ảnh cưới lãng mạn nhẹ nhàng, bắt trọn khoảnh khắc cảm xúc tự nhiên rõ ràng.\n• Sở hữu PHIM TRƯỜNG ĐỘC QUỀN RIÊNG BIỆT giúp khách hàng có bối cảnh riêng tư, không lo chen chúc.\n• Bộ sưu tập váy cưới thiết kế cao cấp độc bản, chuẩn form tôn dáng cô dâu tốt.";
  var weaknessesText = "• Showroom tại Quán Toan nằm khá xa trung tâm thành phố Hải Phòng (Hồng Bàng/Lê Chân), hạn chế lượng khách vãng lai trực tiếp vào cửa hàng.\n• Thương hiệu Dallas Studio còn mới mẻ trên môi trường số, độ phủ truyền thông thấp hơn đối thủ lâu năm.";
  
  sheet.getRange("A14:C14").merge().setValue(strengthsText).setVerticalAlignment("top").setFontSize(9.5).setWrap(true);
  sheet.getRange("D14:F14").merge().setValue(weaknessesText).setVerticalAlignment("top").setFontSize(9.5).setWrap(true);
  sheet.setRowHeight(14, 85);
  
  // Dòng 15 trống phân tách S-W và O-T
  sheet.setRowHeight(15, 10);
  
  // Tiêu đề O và T (Dòng 16)
  sheet.getRange("A16:C16").merge().setValue("CƠ HỘI (OPPORTUNITIES)").setBackground("#a3928c").setFontColor("#ffffff").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");
  sheet.getRange("D16:F16").merge().setValue("THÁCH THỨC (THREATS)").setBackground("#c2b5b0").setFontColor("#5a4647").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");
  
  // Nội dung O và T (Dòng 17)
  var opportunitiesText = "• Tệp khách hàng trẻ Gen Z và Millennials tại Hải Phòng đang chán ghét ảnh cưới công nghiệp rập khuôn và khao khát tính chân thực, cảm xúc.\n• Nhu cầu váy cưới thiết kế tối giản, gọn nhẹ đang lên ngôi mạnh mẽ.";
  var threatsText = "• Cuộc chiến phá giá, tặng quà khuyến mãi khủng từ các studio phân khúc phổ thông làm nhiễu thông tin khách hàng.\n• Đối thủ lớn tại trung tâm Hải Phòng và Hà Nội liên tục đổ ngân sách truyền thông bám đuổi.";
  
  sheet.getRange("A17:C17").merge().setValue(opportunitiesText).setVerticalAlignment("top").setFontSize(9.5).setWrap(true);
  sheet.getRange("D17:F17").merge().setValue(threatsText).setVerticalAlignment("top").setFontSize(9.5).setWrap(true);
  sheet.setRowHeight(17, 85);
  
  // Dòng 18 trống
  sheet.setRowHeight(18, 15);
  
  // --- PHÂN PHẦN III: CHIẾN THUẬT HÀNH ĐỘNG (Dòng 19) ---
  sheet.getRange("A19:F19").merge();
  var secTitle3 = sheet.getRange("A19");
  secTitle3.setValue("III. CHIẾN THUẬT MARKETING HÀNH ĐỘNG DÀNH CHO ĐẤT CẢNG AGENCY");
  secTitle3.setBackground("#fffaee");
  secTitle3.setFontColor("#5a4647");
  secTitle3.setFontWeight("bold");
  secTitle3.setFontSize(11);
  secTitle3.setVerticalAlignment("middle");
  sheet.setRowHeight(19, 30);
  
  // Dòng 20: Headers của Chiến thuật
  var tacticHeaders = ["Kênh triển khai", "Chi tiết hoạt động thực thi", "Nội dung thông điệp cốt lõi", "KPI & Đo lường kỳ vọng", "", ""];
  sheet.getRange("A20:D20").setValues([tacticHeaders.slice(0,4)]);
  sheet.getRange("A20:D20").setBackground("#5a4647").setFontColor("#ffffff").setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center");
  sheet.setRowHeight(20, 25);
  
  // Dòng 21 đến 23: Các hàng chiến thuật
  var tacticsData = [
    [
      "1. Content 'Phá sợ'",
      "Viết bài chia sẻ trên Fanpage nhắm thẳng vào các nỗi lo lớn nhất của dâu rể: sợ tạo dáng bị đơ, sợ váy cưới cũ lỗi mốt, lo ngại phát sinh chi phí sau hợp đồng.",
      "Dallas cam kết bảng giá trọn gói 100% không phát sinh; hướng dẫn chú rể tạo dáng tự nhiên; quy trình chuẩn bị váy thiết kế nước 1 cho cô dâu.",
      "Tăng lượt tương tác tự nhiên, xây dựng lòng tin cốt lõi ban đầu."
    ],
    [
      "2. Video ngắn (Reels/TikTok)",
      "Sản xuất video ngắn ghi lại cảnh thực tế cô dâu thử váy cưới thiết kế bồng bềnh tại showroom, hậu trường ekip setup phim trường riêng tư hướng dẫn cặp đôi đùa vui thoải mái.",
      "Show bận rộn thử váy của cô dâu, biểu cảm hạnh phúc tự nhiên của dâu rể tại phim trường riêng tư (không chen chúc xếp hàng dưới nắng nóng).",
      "Tiếp cận tự nhiên tối đa, kéo lượt theo dõi tự nhiên từ tệp cặp đôi Hải Phòng."
    ],
    [
      "3. Facebook Ads Lead",
      "Thiết lập chiến dịch chạy quảng cáo tin nhắn trực tiếp nhắm chọn tệp khách hàng trong độ tuổi 18-34 sinh sống tại Hải Phòng (tập trung Hồng Bàng, Quán Toan, An Dương). Bắt đầu từ tháng 6.",
      "“Nhận ngay bảng giá trọn gói album ảnh cưới lãng mạn & Ưu đãi đặc quyền thử váy cưới thiết kế độc bản mùa cưới tháng 6.”",
      "Thu thập tối thiểu 80% Lead chất lượng đổ về Inbox hỏi giá và đặt lịch tư vấn."
    ]
  ];
  sheet.getRange("A21:D23").setValues(tacticsData);
  sheet.getRange("A21:D23").setFontSize(9.5).setVerticalAlignment("top").setWrap(true);
  
  for (var r = 21; r <= 23; r++) {
    sheet.getRange(r, 1).setFontWeight("bold").setFontColor("#5a4647");
    var rowBg = (r % 2 === 0) ? "#ffffff" : "#fcfbf9";
    sheet.getRange(r, 1, 1, 4).setBackground(rowBg);
  }
  
  // Tự động căn chiều cao dòng cho các dòng chiến thuật để không bị mất chữ
  // Note: Không dùng setRowHeight cố định cho dòng chứa nhiều chữ
  
  // --- THIẾT LẬP ĐƯỜNG VIỀN TOÀN BẢNG ---
  // Viền cho Ma trận so sánh
  sheet.getRange("A4:F10").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  // Viền cho bảng SWOT
  sheet.getRange("A13:C14").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange("D13:F14").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange("A16:C17").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange("D16:F17").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  // Viền cho Bảng chiến thuật
  sheet.getRange("A20:D23").setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  
  // --- THIẾT LẬP ĐỘ RỘNG CỘT TỐI ƯU ---
  sheet.setColumnWidth(1, 160); // Cột tiêu chí / Kênh
  sheet.setColumnWidth(2, 210); // Calila Wedding
  sheet.setColumnWidth(3, 210); // Layla Bridal Studio
  sheet.setColumnWidth(4, 210); // Hoang Hollywood Bridal
  sheet.setColumnWidth(5, 210); // LAEM Couture Wedding
  sheet.setColumnWidth(6, 260); // DALLAS STUDIO nổi bật hơn hẳn
  
  SpreadsheetApp.flush();
  Logger.log("Đã tạo bảng phân tích đối thủ cạnh tranh thành công tại sheet '" + sheetName + "'!");
}
