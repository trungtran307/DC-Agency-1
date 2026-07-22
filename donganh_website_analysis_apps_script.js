/**
 * Apps Script: Báo cáo Phân tích Website Nồi Hơi Đông Anh (noihoidonganh.com)
 * Chức năng: Khi chạy sẽ tạo ra 1 sheet mới (hoặc ghi đè nếu đã có) trong trang tính hiện tại.
 */

function createDongAnhWebsiteAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Website Đông Anh";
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
  sheet.getRange("A1").setValue("PHÂN TÍCH WEBSITE ĐỐI THỦ: NỒI HƠI ĐÔNG ANH");
  // Sử dụng tông màu lạnh #21618C theo yêu cầu
  sheet.getRange("A1").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center").setBackground("#21618C").setFontColor("white");

  // 2. Dữ liệu báo cáo
  var reportData = [
    ["Hạng mục", "Chi tiết phân tích"],
    ["Tên Website", '=HYPERLINK("https://noihoidonganh.com/"; "Truy cập noihoidonganh.com")'],
    ["UX/UI & Cấu trúc", "Website B2B đa ngôn ngữ (Việt, Anh, Nhật, Trung). Có sẵn các nút nổi Zalo, Hotline, link tải Profile ngay trên Header."],
    ["Thông điệp cốt lõi", "- Đặt An toàn và Uy tín lên hàng đầu (Pain-point của ngành).\n- Kinh nghiệm 30+ năm, 1000+ dự án, định vị là 'Người Tư Vấn Đúng'."],
    ["Sản phẩm & Dịch vụ", "Chủ lực: Bình áp lực (Khí nén, LPG), Lò hơi, Gia công cơ khí. Có dịch vụ kiểm định và lắp đặt trọn gói."],
    ["Social Proof (Bằng chứng)", "Show logo khách hàng cực khủng (TH True Milk, Hoà Phát, Yamaha). Tham gia các hiệp hội doanh nhân BNI, VJCC. Có trang dự án chi tiết."],
    ["Chiến lược Nội dung", "Giọng văn đậm chất bảo chứng, tư vấn. Thể hiện niềm tự hào doanh nghiệp Việt để tạo thiện cảm với khách hàng trong nước."],
    ["Thu thập Lead (Khách hàng)", "Rải nút gọi khắp nơi. Dùng Video YouTube nhúng trực tiếp lên web để demo sản phẩm thật. Để sẵn Catalog cho tải về."],
    ["Điểm yếu 1: Hổng phễu Data", "Cho tải File Profile/Catalogue trực tiếp (Dạng .zip, .pdf) mà không yêu cầu khách để lại Email/SĐT. Bỏ lỡ một lượng lớn Lead chất lượng."],
    ["Điểm yếu 2: Trải nghiệm Footer", "Để 4-5 số Hotline của nhiều Sale khác nhau (Sale Linh, Hà, Thảo...) mà không ghi chú rõ chức năng. Gây rối loạn lựa chọn cho khách mới."],
    ["Điểm yếu 3: Thiếu Form báo giá", "Ép khách phải gọi điện hoặc chat Zalo. Cần thêm một Form điền thông tin xin báo giá ngay trên trang chủ để phục vụ tệp khách thích gửi thông tin (VD: Khách FDI, sếp lớn)."],
    ["Điểm yếu 4: Mô tả mỏng", "Các danh mục sản phẩm chỉ ghi Keyword khô khan, thiếu một câu copy chốt Sale hoặc nêu bật lợi ích để tăng Tỷ lệ Click."]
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

  Browser.msgBox("Đã tạo sheet phân tích website Nồi Hơi Đông Anh thành công!");
}
