/**
 * Apps Script: Báo cáo Phân tích Website Martech Boiler (martech.com.vn)
 * Chức năng: Khi chạy sẽ tạo ra 1 sheet mới (hoặc ghi đè nếu đã có) trong trang tính hiện tại.
 */

function createMartechWebsiteAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Website Martech";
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
  sheet.getRange("A1").setValue("PHÂN TÍCH WEBSITE ĐỐI THỦ: MARTECH.COM.VN");
  sheet.getRange("A1").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center").setBackground("#0D3B26").setFontColor("white");

  // 2. Dữ liệu báo cáo
  var reportData = [
    ["Hạng mục", "Chi tiết phân tích"],
    ["Tên Website", '=HYPERLINK("https://martech.com.vn/"; "Truy cập martech.com.vn")'],
    ["UX/UI & Cấu trúc", "Đậm chất công nghiệp B2B. Menu phân chia rõ ràng: Công ty, Sản phẩm, Dịch vụ, Dự án. Đặc biệt có tính năng 'VR Tour' tham quan nhà máy thực tế ảo rất ấn tượng."],
    ["Thông điệp cốt lõi", "- Nhà sản xuất lò hơi số 1 VN, lọt TOP VNR500.\n- Sản xuất theo tiêu chuẩn quốc tế (ASME).\n- Không chỉ bán lò, mà bán 'Giải pháp toàn diện'."],
    ["Sản phẩm & Dịch vụ", "Đa dạng: Lò hơi tầng sôi, sinh khối, thu hồi nhiệt, Lò đốt rác, Hệ thống đồng phát. Kèm dịch vụ bảo trì, chế tạo theo yêu cầu."],
    ["Social Proof (Bằng chứng)", "Đăng rất nhiều báo lớn về xuất khẩu đi Mỹ, Tây Ban Nha. Có trang riêng về Case Study dự án và Video Phỏng vấn khách hàng (Testimonials)."],
    ["Chiến lược Nội dung", "Giọng văn đậm chất kỹ thuật, uy quyền. Đập ngay thông số kỹ thuật (Hiệu suất 83%, 86 barg) vào mắt người xem để lấy niềm tin của kỹ sư/Giám đốc nhà máy."],
    ["Thu thập Lead (Khách hàng)", "Hotline rải khắp nơi. Có tích hợp Live Chat (Subiz). Dùng VR Tour làm mồi nhử giữ chân khách hàng trên web rất lâu."],
    ["Điểm yếu 1: Nút CTA thụ động", "Các nút kêu gọi hành động chủ yếu dùng từ 'CHI TIẾT'. Nên đổi thành 'Nhận báo giá', 'Tải tài liệu' để tăng tính chuyển đổi."],
    ["Điểm yếu 2: Thiếu Gated Content", "Không có các phễu tài liệu tải xuống (như Báo cáo tiết kiệm năng lượng, Cẩm nang chọn lò) để bắt người dùng để lại Email chăm sóc dài hạn."],
    ["Điểm yếu 3: Chưa tối ưu C-Level", "Trang chủ quá tập trung thông số kỹ thuật. Cần bổ sung các block về ROI (Tỉ suất hoàn vốn), TCO (Tổng chi phí sở hữu) cho Giám đốc/CFO dễ đọc."],
    ["Điểm yếu 4: Lỗi Live Chat", "Website tiếng Việt nhưng bot chat tự động chào 'Hey there! How can we help?'. Tạo cảm giác không chuyên nghiệp, máy móc."]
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

  Browser.msgBox("Đã tạo sheet phân tích website Martech.com.vn thành công!");
}
