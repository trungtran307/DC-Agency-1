/**
 * Apps Script: Báo cáo Phân tích YouTube Nồi Hơi Đông Anh
 * Chức năng: Khi chạy sẽ tạo ra 1 sheet mới (hoặc ghi đè nếu đã có) trong trang tính hiện tại.
 */

function createDongAnhYouTubeAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích YouTube Đông Anh";
  var sheet = ss.getSheetByName(sheetName);
  
  // Nếu chưa có sheet này thì tạo mới
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    // Nếu có rồi thì xóa nội dung cũ để ghi mới
    sheet.clear();
  }

  // 1. Tạo Tiêu đề
  sheet.getRange("A1:B1").merge();
  sheet.getRange("A1").setValue("PHÂN TÍCH KÊNH YOUTUBE ĐỐI THỦ: NỒI HƠI ĐÔNG ANH");
  // Sử dụng tông màu lạnh #21618C theo yêu cầu
  sheet.getRange("A1").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center").setBackground("#21618C").setFontColor("white");

  // 2. Dữ liệu báo cáo
  var reportData = [
    ["Hạng mục", "Chi tiết phân tích"],
    ["Tên Kênh", '=HYPERLINK("https://www.youtube.com/@congtycpthietbiapluconganh6815"; "Truy cập YouTube Nồi Hơi Đông Anh")'],
    ["Quy mô", "~150 Subscribers, 83 Videos."],
    ["Tuyến Nội Dung (Pillars)", "1. Phô diễn tính năng Sản phẩm (Bồn LPG, lò tầng sôi).\n2. Cẩm nang Kỹ thuật & Hướng dẫn bảo trì/vận hành lò hơi.\n3. Hậu trường sản xuất tại xưởng & vận chuyển.\n4. PR & Truyền hình (Đăng lại phóng sự Đài Truyền hình Hà Nội)."],
    ["Chất lượng Hình ảnh", "Pha trộn thập cẩm. Có video truyền hình xịn, nhưng đa số là clip quay bằng điện thoại rung lắc. Thiếu chuyên nghiệp trong xử lý hậu kỳ."],
    ["Tần suất Đăng tải", "Đăng theo đợt ngẫu hứng (1 năm trước, rồi bẵng đi đến 6 tháng trước, 2 tháng trước). Lịch đăng tải bị đứt gãy nghiêm trọng."],
    ["Hiệu suất Kênh (Views)", "Lượt xem rất khiêm tốn (20-150 views). Một vài clip vận hành có nhỉnh hơn tí (hơn 400 views). Hoàn toàn lép vế trước đối thủ Martech."],
    ["Điểm mạnh", "Các clip hướng dẫn vận hành là tài liệu hậu mãi chăm sóc khách hàng cực tốt. Kéo lại uy tín nhờ có phóng sự của Đài truyền hình thủ đô bảo chứng."],
    ["Điểm yếu 1: Tiêu đề Rác", "Viết hoa toàn bộ (ALL CAPS) và nhồi nhét thẳng số điện thoại vào tiêu đề. Việc này làm giảm trầm trọng CTR (Tỉ lệ click) và làm hỏng SEO YouTube."],
    ["Điểm yếu 2: Thiếu Thumbnail", "Lấy luôn cảnh cắt ngẫu nhiên trong clip làm ảnh bìa. Không có Thumbnail thiết kế riêng, không có tính kích thích thị giác với người xem lướt ngang qua."],
    ["Điểm yếu 3: Bỏ rơi Thuật toán", "Đăng bài theo kiểu 'Bữa đực bữa cái' làm YouTube đánh giá kênh không Active, không bao giờ độ đề xuất lên trang chủ người kỹ sư tìm kiếm."]
  ];

  // Ghi dữ liệu vào Sheet
  var startRow = 2;
  var range = sheet.getRange(startRow, 1, reportData.length, 2);
  range.setValues(reportData);

  // 3. Format dữ liệu
  // Header
  sheet.getRange(startRow, 1, 1, 2).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  
  // Cột Hạng mục
  sheet.getRange(startRow + 1, 1, reportData.length - 1, 1).setFontWeight("bold").setVerticalAlignment("top");
  
  // Cột Chi tiết
  sheet.getRange(startRow + 1, 2, reportData.length - 1, 1).setWrap(true).setVerticalAlignment("top");

  // Thay đổi kích thước cột
  sheet.setColumnWidth(1, 250);
  sheet.setColumnWidth(2, 650);

  // Thêm viền (Borders)
  sheet.getRange(1, 1, reportData.length + 1, 2).setBorder(true, true, true, true, true, true);
  
  Browser.msgBox("Đã tạo sheet phân tích YouTube Nồi Hơi Đông Anh thành công!");
}
