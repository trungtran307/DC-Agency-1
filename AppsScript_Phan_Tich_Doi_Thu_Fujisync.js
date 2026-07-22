/**
 * Google Apps Script - BÁO CÁO PHÂN TÍCH ĐỐI THỦ CẠNH TRANH FUJISYNC HẢI PHÒNG
 * Giao diện sang trọng: Obsidian & Amber Gold
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S) và chọn hàm "createFujisyncCompetitorAnalysisSheet" để chạy.
 * 5. Một sheet mới có tên "Phân tích Đối thủ Fujisync" sẽ được tạo ra.
 */

function createFujisyncCompetitorAnalysisSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Đối thủ Fujisync";
  var sheet = ss.getSheetByName(sheetName);

  // Khắc phục lỗi "Không thể xóa tất cả trang tính" bằng cách tạo sheet tạm trước khi xóa
  if (sheet) {
    var tempSheet = ss.insertSheet("temp_fujisync_comp_holder");
    ss.deleteSheet(sheet);
    sheet = ss.insertSheet(sheetName);
    ss.deleteSheet(tempSheet);
  } else {
    sheet = ss.insertSheet(sheetName);
  }

  // Thiết lập phông chữ đồng bộ cho toàn bộ bảng tính
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");

  // 1. Định dạng chiều rộng các cột
  sheet.setColumnWidth(1, 60);   // STT
  sheet.setColumnWidth(2, 350);  // Tiêu chí khảo sát
  sheet.setColumnWidth(3, 750);  // Nội dung phân tích chi tiết

  // 2. Dữ liệu báo cáo phân tích đối thủ cạnh tranh
  var data = [
    ["BÁO CÁO PHÂN TÍCH ĐỐI THỦ CẠNH TRANH: FUJISYNC HẢI PHÒNG", "", ""],
    ["Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số", "", ""],
    ["", "", ""],
    ["I. KINGSPORT HẢI PHÒNG", "", ""],
    ["1", "Hệ thống phân phối", "• Showroom 1: [Kingsport Nguyễn Văn Linh](https://www.facebook.com/kingsporthaiphong?locale=vi_VN)\n• Showroom 2: [Kingsport Vinhomes Marina](https://www.facebook.com/kingsportluxuryhaiphong/)."],
    ["2", "Sản phẩm & Phân khúc giá", "• Dải sản phẩm quá rộng từ giá rẻ (5.49M) đến cao cấp (50M+).\n• Điểm yếu: Bán hàng quá rẻ làm pha loãng định vị. Khách mua dòng 15M - 30M+ dễ nảy sinh nghi ngờ về giá trị cốt lõi."],
    ["3", "Nội dung & Visual (Bản địa 0%)", "• KOLs hạng A: [Chiến dịch Đỗ Mỹ Linh](https://vietnamnet.vn/hh-do-my-linh-trao-10000-may-do-huyet-ap-kingsport-cho-nguoi-cao-tuoi-598223.html) và [MV Bích Phương](https://www.youtube.com/@KINGSPORTVNOfficial) tạo độ phủ quốc gia tốt nhưng gây \"khoảng cách vô hình\" với khách hàng địa phương.\n• Điểm yếu: Hoàn toàn vô hồn. KHÔNG có hình ảnh showroom Hải Phòng, KHÔNG video giao hàng tại nhà khách, KHÔNG mặt nhân viên bản địa tạo cảm giác quá xa cách, công nghiệp."],
    ["4", "Thực trạng Traffic (Dead Page)", "• Đăng bài dồn dập rồi bỏ hoang. Tương tác tự nhiên lẹt đẹt 0-1 like.\n• Điểm yếu: Các bài nhiều tương tác là do Share từ page mẹ. Hoàn toàn không chạy Local Ads. Page chỉ như cái bảng hiệu tĩnh."],
    ["5", "Khuyến mãi & Drive-to-Store", "• Sale xả kho, ngày đôi theo hệ thống.\n• Điểm yếu: Bỏ trống mảng Offline. KHÔNG có minigame hay check-in trải nghiệm để lôi kéo khách vãng lai tới cửa hàng."],
    ["6", "Review & Social Proof", "• Điểm yếu: Review cực nghèo nàn (3-12 đánh giá chung chung). KHÔNG hề có video khách hàng chứng thực (Testimonial)."],
    ["II. OHARI HẢI PHÒNG", "", ""],
    ["1", "Trạng thái hoạt động", "• [Ohari Hồ Sen](https://www.facebook.com/oharihaiphongvietnam/?locale=hi_IN) ngưng đăng bài từ tháng 5/2024. Quy mô page cực nhỏ (15 followers). Showroom tại 29 Hồ Sen và 733 Trường Chinh."],
    ["2", "Chiến thuật & Khuyến mãi cũ", "• Chiến thuật: Lập rất nhiều fanpage quy mô nhỏ vệ tinh, chạy Ads thu lead một thời gian rồi bỏ page để lập page khác. Hậu mãi cũ: Thanh lý xả kho giảm 56% dịp Vu Lan. Tặng quà lớn đi kèm (vàng SJC, xe đạp tập, máy chạy bộ, bạt phủ da ghế). Bảo hành 6 năm, bảo trì trọn đời, đổi trả 7 ngày."],
    ["3", "Điểm ngách tấn công cho Fujisync", "• Fujisync đi dài hạn trên 1 Fanpage duy nhất, khẳng định sự hiện diện bền vững và hậu mãi tin cậy để đối lập hoàn toàn với việc lập rồi bỏ page của Ohari. Khách hàng an tâm vì biết chắc dịch vụ hậu mãi luôn sẵn sàng hỗ trợ."],
    ["III. TOSHIKO HẢI PHÒNG", "", ""],
    ["1", "Trạng thái & Nguồn nội dung", "• Fanpage: [Toshiko Trần Nguyên Hãn](https://www.facebook.com/ghemassagetoshikohaiphong) (793 followers) tại 120 Trần Nguyên Hãn.\n• Tần suất đăng bài đều, có đan xen bài từ trang tổng và ảnh chụp nhân viên/khách hàng thực tế tại showroom. Tuy nhiên tương tác vẫn rất lẹt đẹt (0-1 like).\n• Điểm yếu (Thiếu tính thực chiến): Mặc dù có ảnh showroom nhưng lại thiếu hẳn Video Review khách hàng (Testimonial) bằng tiếng địa phương và hình ảnh kỹ thuật viên lăn lộn đi giao hàng/bảo hành tận ngõ hẻm."],
    ["2", "Sản phẩm & Nghịch lý định vị", "• PR rầm rộ mã T85 Pro Max \"Sóng Âm\" với giá 18.900K nhưng lại tự xếp vào \"Phân khúc Phổ Thông\".\n• Điểm yếu: Việc gán mác \"Pro Max\" cùng công nghệ trị liệu chuyên sâu nhưng lại định vị ở mức phổ thông làm giảm sút giá trị cốt lõi trong mắt khách hàng mua vì sức khỏe."],
    ["3", "Yếu điểm Truyền thông Hậu mãi", "• Thực trạng: Fanpage hầu như chỉ tập trung quảng cáo bán hàng, bỏ ngỏ hoàn toàn việc phô diễn năng lực bảo hành/hậu mãi.\n• Điểm yếu: Vắng bóng hình ảnh đội kỹ thuật viên đi bảo hành tại nhà khách địa phương, khiến khách hàng dễ sinh tâm lý hoài nghi về tốc độ hỗ trợ khi máy gặp sự cố."],
    ["4", "Review (Seeding Giả tạo)", "• Có 48 đánh giá 5 sao nhưng 100% là review \"seeding\" với những câu khen cụt lủn.\n• Điểm yếu: KHÔNG có video review thực tế hay ảnh khách Hải Phòng chụp tại nhà. Lòng tin thực sự là con số 0."],
    ["IV. CHIẾN LƯỢC TẤN CÔNG CHO FUJISYNC HẢI PHÒNG (ACTION PLAN)", "", ""],
    ["1", "Chiến lược \"Siêu bản địa hóa\"", "• 100% Ảnh thực tế: Dẹp bỏ ảnh Stock/AI. Chỉ dùng ảnh thật tại showroom 59 Tôn Đức Thắng hoặc ảnh nhà khách hàng.\n• Caption gắn địa danh: \"Chuyến xe Fujisync len lỏi ngõ nhỏ Cát Bi chiều cuối tuần để giao ghế cho bác H.\".\n• Local Ads bám đuổi: Chạy Ads bán kính 10-15km với thông điệp gần gũi: \"Giải pháp xương khớp cho người Hải Phòng\"."],
    ["2", "Nhân viên làm KOC & Video Testimonial", "• Series \"Góc Chuyên Gia Local\": Nhân viên showroom quay video dọc 60s tư vấn bằng giọng Hải Phòng chân chất để đánh bật dàn KOLs xa vời.\n• Vũ khí Social Proof: Kỹ thuật viên đi giao/bảo hành phải xin bằng được video feedback 15-30s của các cô chú lớn tuổi (khen ghế êm, thợ nhiệt tình) để đập tan dàn review text seeding."],
    ["3", "Chiến dịch Drive-to-Store", "• Khai thác lỗ hổng \"lười offline\" của đối thủ bằng Event \"Nằm thử ghế - Nhận quà sức khỏe\" cuối tuần.\n• Phễu Local Ads + Tờ rơi: Chạy Ads và phát tờ rơi bán kính 3km quanh showroom với mồi câu: \"Ghé 59 Tôn Đức Thắng nằm thử 15 phút, nhận ngay chai xịt da bảo dưỡng miễn phí\". Biến showroom thành trạm dừng chân quen thuộc."],
    ["4", "Đòn chí mạng: 10 Năm Tận Cốt - 4h Tận Giường", "• Bán giá trị thật: Tuyệt đối không dùng chiêu trò giá ảo. Bán đúng giá trị trị liệu thật.\n• Dịch vụ siêu tốc 2-4h: Cam kết thợ Hải Phòng xử lý sự cố tại nhà trong 2-4 tiếng, không chờ đợi thợ từ Hà Nội.\n• Trực quan hóa hậu mãi: Đều đặn lên video cảnh thợ đang lúi húi thay da, bảo dưỡng tại nhà khách để làm bằng chứng thép cho dịch vụ tốc độ chuẩn \"Điện Máy Xanh\"."]
  ];

  // 3. Đổ dữ liệu vào sheet
  sheet.getRange(1, 1, data.length, 3).setValues(data);

  // 4. Duyệt qua cột C (cột 3) từ dòng 5 đến hết để parse RichText cho các ô chứa Markdown link
  for (var r = 5; r <= data.length; r++) {
    var cell = sheet.getRange(r, 3);
    var valStr = cell.getValue();
    if (typeof valStr === 'string' && valStr.indexOf("[") !== -1 && valStr.indexOf("](") !== -1) {
      setCellRichText(cell, valStr);
    }
  }

  // 5. Định dạng Banner Tiêu đề chính (Dòng 1) - Obsidian & Amber Gold
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setBackground("#0f172a"); // Nền tối Obsidian
  titleCell.setFontColor("#f59e0b"); // Chữ vàng hổ phách Amber Gold
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 50);

  // Banner Tiêu đề phụ (Dòng 2)
  sheet.getRange("A2:C2").merge();
  var subtitleCell = sheet.getRange("A2");
  subtitleCell.setBackground("#1e293b"); // Slate đậm
  subtitleCell.setFontColor("#cbd5e1"); // Xám sáng
  subtitleCell.setFontStyle("italic");
  subtitleCell.setFontSize(10);
  subtitleCell.setHorizontalAlignment("center");
  subtitleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(2, 25);

  // Hàng 3 để trống làm khoảng thở
  sheet.setRowHeight(3, 15);

  // 6. Định dạng các Header của Section chính
  var sectionRows = [4, 11, 15, 20];
  for (var i = 0; i < sectionRows.length; i++) {
    var r = sectionRows[i];
    sheet.getRange(r, 1, 1, 3).merge()
         .setBackground("#334155") // Slate trung bình
         .setFontColor("#f8fafc")  // Chữ trắng sáng
         .setFontWeight("bold")
         .setFontSize(11)
         .setVerticalAlignment("middle")
         .setHorizontalAlignment("left");
    sheet.setRowHeight(r, 30);
  }

  // 7. Định dạng hàng dữ liệu
  var dataRows = [5, 6, 7, 8, 9, 10, 12, 13, 14, 16, 17, 18, 19, 21, 22, 23, 24];
  sheet.getRange(4, 1, data.length - 3, 3).setVerticalAlignment("top").setWrap(true);

  // Căn giữa cột STT
  sheet.getRange("A5:A10").setHorizontalAlignment("center");
  sheet.getRange("A12:A14").setHorizontalAlignment("center");
  sheet.getRange("A16:A19").setHorizontalAlignment("center");
  sheet.getRange("A21:A24").setHorizontalAlignment("center");

  // Định dạng in đậm cột Tiêu chí (Cột B)
  sheet.getRange("B5:B10").setFontWeight("bold").setFontColor("#475569");
  sheet.getRange("B12:B14").setFontWeight("bold").setFontColor("#475569");
  sheet.getRange("B16:B19").setFontWeight("bold").setFontColor("#475569");
  sheet.getRange("B21:B24").setFontWeight("bold").setFontColor("#475569");

  // Áp dụng Zebra striping
  for (var k = 0; k < dataRows.length; k++) {
    var r = dataRows[k];
    var rowRange = sheet.getRange(r, 1, 1, 3);
    if (k % 2 === 0) {
      rowRange.setBackground("#ffffff");
    } else {
      rowRange.setBackground("#f8fafc"); // Xám cực nhạt
    }
  }

  // 8. Kẻ viền (Border) màu xám mờ tinh tế
  var borderRange = sheet.getRange(4, 1, data.length - 3, 3);
  borderRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);

  SpreadsheetApp.flush();
  Logger.log("Đã tạo thành công Sheet phân tích Đối thủ Fujisync!");
}

/**
 * Hàm hỗ trợ tự động chuyển đổi các Markdown Link [Label](URL) lồng ghép trong văn bản 
 * thành định dạng RichText click được trong Google Sheets mà không phá vỡ các text xung quanh.
 */
function setCellRichText(cell, valStr) {
  var regex = /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/gi;
  var match;
  var cleanText = "";
  var lastIndex = 0;
  var linkData = [];
  
  while ((match = regex.exec(valStr)) !== null) {
    var before = valStr.substring(lastIndex, match.index);
    cleanText += before;
    var startIdx = cleanText.length;
    var label = match[1];
    var url = match[2];
    cleanText += label;
    var endIdx = cleanText.length;
    
    linkData.push({start: startIdx, end: endIdx, url: url});
    lastIndex = regex.lastIndex;
  }
  cleanText += valStr.substring(lastIndex);
  
  if (linkData.length > 0) {
    var rtv = SpreadsheetApp.newRichTextValue().setText(cleanText);
    for (var i = 0; i < linkData.length; i++) {
      rtv.setLinkUrl(linkData[i].start, linkData[i].end, linkData[i].url);
    }
    cell.setRichTextValue(rtv.build());
  } else {
    cell.setValue(valStr);
  }
}
