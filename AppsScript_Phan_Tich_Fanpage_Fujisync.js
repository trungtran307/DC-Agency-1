/**
 * Google Apps Script - BÁO CÁO PHÂN TÍCH FANPAGE CLIENT FUJISYNC HẢI PHÒNG
 * Giao diện chuyên nghiệp: Xanh dương Công nghệ & Sức khỏe (Deep Blue & Royal Blue)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S) và chọn hàm "createFujisyncFanpageAnalysisSheet" để chạy.
 * 5. Một sheet mới có tên "Phân tích Fanpage Fujisync" sẽ được tạo ra.
 */

function createFujisyncFanpageAnalysisSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Fanpage Fujisync";
  var sheet = ss.getSheetByName(sheetName);

  // Khắc phục lỗi "Không thể xóa tất cả trang tính" bằng cách tạo sheet tạm trước khi xóa
  if (sheet) {
    var tempSheet = ss.insertSheet("temp_fujisync_analysis_holder");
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

  // 2. Dữ liệu báo cáo phân tích Fanpage
  // Chú ý Quy tắc: Sử dụng dấu chấm phẩy (;) trong công thức HYPERLINK cho Locale Việt Nam
  var data = [
    ["BÁO CÁO PHÂN TÍCH FANPAGE CLIENT: FUJISYNC HẢI PHÒNG", "", ""],
    ["Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số", "", ""],
    ["", "", ""],
    ["I. TỔNG QUAN TÀI NGUYÊN FANPAGE", "", ""],
    ["1", "Tên Fanpage", "Ghế Massage Nhật Bản - Fujisync Hải Phòng"],
    ["2", "Đường dẫn Fanpage", '=HYPERLINK("https://www.facebook.com/ghemassagefujiwaga59tonducthang"; "Truy cập Fanpage Fujisync Hải Phòng")'],
    ["3", "Quy mô hiện tại", "~2.100 Người theo dõi, 135 Đang theo dõi."],
    ["4", "Độ uy tín (Social Proof)", "Đạt 100% đề xuất tích cực (19 lượt đánh giá 5 sao thực tế từ người dùng)."],
    ["5", "Địa chỉ Showroom", "Showroom 1: 59 Tôn Đức Thắng, Lê Chân, Hải Phòng\nShowroom 2: 466 Võ Nguyên Giáp, Lê Chân, Hải Phòng"],
    ["", "", ""],
    ["II. ĐÁNH GIÁ NỘI DUNG & THỂ HIỆN (CONTENT AUDIT)", "", ""],
    ["1", "Các tuyến nội dung chủ lực", "• Tuyến trị liệu: Giải thích bệnh xương khớp tuổi 50+ để giới thiệu ghế.\n• Tuyến hiếu nghĩa: Quà tặng báo hiếu cha mẹ (cho tệp con cái 28-45 tuổi).\n• Tuyến khuyến mãi hè: Chiến dịch \"MUA HÀNG NHẬN VÀNG - 100% CÓ QUÀ\" bốc thăm trúng ghế SK128 và vàng SJC 9999.\n• Tuyến phản hồi thật: Feedback từ khách hàng thực tế (như chị Ánh Hồng về hồi phục sau sinh)."],
    ["2", "Tone of Voice & Visual", "• Tone: Chân thành, ấm áp, kết hợp tư vấn chuyên môn và đề cao hiếu nghĩa gia đình.\n• Visual: Màu xanh dương (Blue) chủ đạo. Hình ảnh hiện tại đa phần do AI thiết kế (đẹp mắt nhưng thiếu chân thực và ứng dụng thực tế sản phẩm tại showroom).\n• Video: Reels review tính năng ghế ngắn (1-2 phút) và recap sự kiện offline tại Hải Phòng. Hầu hết các video Reels có lượt view tự nhiên rất thấp (chỉ lẹt đẹt vài chục đến vài trăm views/video)."],
    ["", "", ""],
    ["III. PHÂN TÍCH SWOT FANPAGE", "", ""],
    ["1", "Điểm mạnh (Strengths)", "• Đã có Social Proof uy tín ban đầu (19 lượt đánh giá 5 sao 100% đề xuất).\n• Sự kết hợp hoạt động Offline Ngày hội Sức khỏe đo chỉ số miễn phí giúp kéo khách đến showroom."],
    ["2", "Điểm yếu (Weaknesses)", "• Tiếp cận tự nhiên (Organic Reach) quá kém: Lượt xem video Reels lẹt đẹt vài chục đến vài trăm views, hầu như không có tương tác tự sinh.\n• Phụ thuộc 90% ngân sách marketing vào Facebook Ads để kiếm lead.\n• Lạm dụng thiết kế AI làm giảm tính chân thực của phân khúc sản phẩm giá trị lớn (15M - 30M+).\n• Chưa tối ưu hóa phễu thu lead tự nhiên trên duy nhất 1 fanpage."],
    ["3", "Cơ hội (Opportunities)", "• Nhu cầu chăm sóc sức khỏe xương khớp và giảm stress tại Hải Phòng rất lớn.\n• Cơ hội chuẩn hóa Brand Guideline chuyên nghiệp để nâng tầm hình ảnh.\n• Có thể tính phương án Đẩy mạnh truyền thông khác biệt phong cách \"Điện Máy Xanh\" thân thiện để chiếm cảm tình khách hàng địa phương và cải thiện reach tự nhiên."],
    ["4", "Thách thức (Threats)", "• Đối thủ Kingsport Hải Phòng cực mạnh (6 showroom, có cơ sở đối diện showroom 2 của Fujisync ở Võ Nguyên Giáp), ngân sách Ads lớn, livestream liên tục.\n• Ohari Hải Phòng định vị nội địa Nhật uy tín lâu năm ở Hồ Sen."],
    ["", "", ""],
    ["IV. ĐỀ XUẤT HÀNH ĐỘNG TỪ AGENCY", "", ""],
    ["1", "Chuẩn hóa Visual chuyên nghiệp", "Dừng thiết kế AI thuần túy. Bố trí Designer chuyên nghiệp chụp ảnh sản phẩm thật tại showroom và thiết kế đồng bộ theo Brand Guideline mới."],
    ["2", "Tối ưu hóa Phễu Ads thu Lead", "Ngân sách Ads 50M/tháng phân bổ: 50% chạy phễu sự kiện Ngày hội Sức khỏe tặng quà tại showroom Hải Phòng, 50% chạy video Reels review tính năng ghế chủ lực nhắm tệp báo hiếu."],
    ["3", "Truyền thông khác biệt Điện Máy Xanh", "Lên kịch bản video Reels ngắn mang tính chất hài hước nhẹ nhàng, tình huống đời thường gần gũi để kéo lượng reach tự nhiên và giảm sự phụ thuộc lâu dài vào Ads."]
  ];

  // 3. Đổ dữ liệu vào sheet
  sheet.getRange(1, 1, data.length, 3).setValues(data);

  // 4. Định dạng Banner Tiêu đề chính (Dòng 1) - Deep Blue
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setBackground("#1e3a8a"); // Xanh Deep Blue
  titleCell.setFontColor("#ffffff");
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 50);

  // Banner Tiêu đề phụ (Dòng 2)
  sheet.getRange("A2:C2").merge();
  var subtitleCell = sheet.getRange("A2");
  subtitleCell.setBackground("#2563eb"); // Royal Blue
  subtitleCell.setFontColor("#f3f4f6");
  subtitleCell.setFontStyle("italic");
  subtitleCell.setFontSize(10);
  subtitleCell.setHorizontalAlignment("center");
  subtitleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(2, 25);

  // Hàng 3 để trống làm khoảng thở
  sheet.setRowHeight(3, 15);

  // 5. Định dạng các Header của Section chính (Hàng 4, Hàng 11, Hàng 15, Hàng 21)
  var sectionRows = [4, 11, 15, 21];
  for (var i = 0; i < sectionRows.length; i++) {
    var r = sectionRows[i];
    sheet.getRange(r, 1, 1, 3).merge()
         .setBackground("#3b82f6") // Blue sáng
         .setFontColor("#ffffff")
         .setFontWeight("bold")
         .setFontSize(11)
         .setVerticalAlignment("middle")
         .setHorizontalAlignment("left");
    sheet.setRowHeight(r, 30);
  }

  // 6. Định dạng hàng dữ liệu
  var dataRows = [5, 6, 7, 8, 9, 12, 13, 16, 17, 18, 19, 22, 23, 24];
  sheet.getRange(4, 1, data.length - 3, 3).setVerticalAlignment("top").setWrap(true);

  // Căn giữa cột STT
  sheet.getRange("A5:A9").setHorizontalAlignment("center");
  sheet.getRange("A12:A13").setHorizontalAlignment("center");
  sheet.getRange("A16:A19").setHorizontalAlignment("center");
  sheet.getRange("A22:A24").setHorizontalAlignment("center");

  // Định dạng in đậm cột Tiêu chí (Cột B)
  sheet.getRange("B5:B9").setFontWeight("bold").setFontColor("#4b5563");
  sheet.getRange("B12:B13").setFontWeight("bold").setFontColor("#4b5563");
  sheet.getRange("B16:B19").setFontWeight("bold").setFontColor("#4b5563");
  sheet.getRange("B22:B24").setFontWeight("bold").setFontColor("#4b5563");

  // Áp dụng Zebra striping cho dữ liệu
  for (var k = 0; k < dataRows.length; k++) {
    var r = dataRows[k];
    var rowRange = sheet.getRange(r, 1, 1, 3);
    if (k % 2 === 0) {
      rowRange.setBackground("#ffffff");
    } else {
      rowRange.setBackground("#f8fafc");
    }
  }

  // 7. Kẻ viền (Border) màu xám mờ tinh tế
  var borderRange = sheet.getRange(4, 1, data.length - 3, 3);
  borderRange.setBorder(true, true, true, true, true, true, "#e5e7eb", SpreadsheetApp.BorderStyle.SOLID);

  SpreadsheetApp.flush();
  Logger.log("Đã tạo thành công Sheet phân tích Fanpage Fujisync!");
}
