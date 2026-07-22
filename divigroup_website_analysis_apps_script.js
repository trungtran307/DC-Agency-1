/**
 * Apps Script: Báo cáo Phân tích Website Divi Group (divigroup.com.vn)
 * Chức năng: Khi chạy sẽ tạo ra 1 sheet mới (hoặc ghi đè nếu đã có) trong trang tính hiện tại.
 */

function createDiviGroupWebsiteAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Website Divi Group";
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
  sheet.getRange("A1").setValue("PHÂN TÍCH WEBSITE ĐỐI THỦ: DIVIGROUP.COM.VN");
  // Sử dụng tông màu lạnh #21618C theo yêu cầu
  sheet.getRange("A1").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center").setBackground("#21618C").setFontColor("white");

  // 2. Dữ liệu báo cáo
  var reportData = [
    ["Hạng mục", "Chi tiết phân tích"],
    ["Tên Website", '=HYPERLINK("https://divigroup.com.vn/"; "Truy cập divigroup.com.vn")'],
    ["UX/UI & Cấu trúc", "Layout sạch sẽ (Clean), chia khối rõ ràng chuẩn B2B. Có đa ngôn ngữ (VN/EN) và tích hợp các tiện ích Live Chat (fchat/Zalo) để giữ chân khách."],
    ["Thông điệp cốt lõi", "- Cung cấp giải pháp A-Z về lò hơi.\n- Đặc biệt nhấn mạnh vào Năng lượng sinh khối (Biomass) để tối ưu chi phí và bảo vệ môi trường.\n- Cam kết hiệu suất và an toàn kỹ thuật."],
    ["Sản phẩm & Dịch vụ", "Chủ đạo: Bán hơi công nghiệp, Lò hơi tầng sôi đốt sinh khối, Nhà máy điện sinh khối, Lò dầu tải nhiệt. Có thêm dịch vụ cho thuê và cải tạo lò hơi."],
    ["Social Proof (Bằng chứng)", "Con số uy tín: 10+ năm kinh nghiệm, 1000+ dự án. Show logo các tập đoàn khổng lồ (TH True Milk, Tường An, Bia Miền Trung, Giày Thái Bình)."],
    ["Chiến lược Nội dung", "Giọng văn đậm chất B2B, chuyên nghiệp. Xoáy sâu vào các từ khóa 'Giải pháp', 'Bền vững', 'Tối ưu chi phí' để nhắm vào não bộ của giới quản lý nhà máy (C-level)."],
    ["Thu thập Lead (Khách hàng)", "Gắn liên kết mạng xã hội và Hotline/Zalo rõ ràng. Tuy nhiên, các nút CTA ('Tìm hiểu thêm') chỉ điều hướng chứ không phải Form bắt thông tin."],
    ["Điểm yếu 1: Bỏ ngỏ 'Hồ sơ năng lực'", "Biến 'Hồ sơ năng lực' thành một bài đọc công khai thay vì khóa lại (Gated Content) yêu cầu khách hàng nhập Email mới được tải. Bỏ lỡ mỏ vàng thu Lead."],
    ["Điểm yếu 2: Lười xin Form báo giá", "Trang chủ quá sạch sẽ, thiếu vắng hoàn toàn các Form 'Yêu cầu báo giá nhanh'. Ép khách hàng phải tự mò mẫm nhắn tin Zalo hoặc tìm trang Liên hệ."],
    ["Điểm yếu 3: Phí hoài Logo khách lớn", "Có tệp khách hàng rất xịn nhưng không đưa bất kỳ câu nói/nhận xét (Quote/Testimonial) nào của các Giám đốc nhà máy đó lên web để tăng độ 'Trust' (Tin tưởng)."],
    ["Điểm yếu 4: Mô tả dày chữ", "Nhiều đoạn giới thiệu bị viết thành đoạn văn đặc chữ. Sếp và Kỹ sư bận rộn thường lười đọc. Cần đập đi xây lại thành Bullet Point gạch đầu dòng các thông số (Tiết kiệm bao nhiêu %, hiệu suất bao nhiêu)."]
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

  Browser.msgBox("Đã tạo sheet phân tích website Divi Group thành công!");
}
