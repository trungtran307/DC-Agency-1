/**
 * Apps Script: Báo cáo Phân tích Đối thủ Martech Boiler
 * Chức năng: Khi chạy sẽ tạo ra 1 sheet mới (hoặc ghi đè nếu đã có) trong trang tính hiện tại.
 */

function createMartechAnalysisReport() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Martech Boiler";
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
  sheet.getRange("A1").setValue("BÁO CÁO PHÂN TÍCH ĐỐI THỦ: MARTECH BOILER (@LOHOIMACTICH)");
  sheet.getRange("A1").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center").setBackground("#1D3C78").setFontColor("white");

  // 2. Dữ liệu báo cáo
  var reportData = [
    ["Hạng mục", "Chi tiết phân tích"],
    ["Tên thương hiệu", "Martech Boiler (Thành lập năm 1993, sản xuất lò hơi hàng đầu VN)"],
    ["Đường dẫn Fanpage", '=HYPERLINK("https://www.facebook.com/lohoimactich"; "Truy cập Fanpage Martech")'],
    ["Quy mô Fanpage", "~20.000 người theo dõi"],
    ["Sản phẩm B2B cốt lõi", "- Lò hơi thu hồi nhiệt thải\n- Lò hơi ống nước chữ D\n- Lò hơi tầng sôi\n- Lò hơi sinh khối (Năng lượng xanh)\n- Lò dầu tải nhiệt"],
    ["Định vị thương hiệu", "Chuyên gia hàng đầu, đạt chuẩn quốc tế (ASME, CE), xuất khẩu Anh, Áo, Indonesia..."],
    ["Tuyến nội dung chính", "1. Chứng minh năng lực toàn cầu (xuất khẩu dự án siêu lớn).\n2. Cập nhật tiến độ thi công thực tế tại công trường.\n3. Giáo dục kỹ thuật & xu hướng năng lượng xanh (Hiệu suất 85%, tiêu chuẩn khí thải)."],
    ["Phong cách (Tone & Visual)", "Giọng văn chuyên nghiệp, tự hào, đậm tính kỹ thuật. Dùng song ngữ Việt-Anh. Hình ảnh Flycam hoành tráng, Infographic chuyên nghiệp."],
    ["Tương tác", "Trang B2B có tương tác tốt (15-80 react/bài). Phù hợp làm Profile/Portfolio sống cho khách hàng tham khảo."],
    ["S - Điểm mạnh (SWOT)", "- Hồ sơ năng lực mạnh, chuẩn quốc tế.\n- Content trực quan, hoành tráng.\n- Nhạy bén xu hướng năng lượng xanh."],
    ["W - Điểm yếu (SWOT)", "- Thiếu yếu tố con người (chuyên gia, kỹ sư).\n- Nội dung khô khan toàn máy móc, ít sự kết nối cảm xúc.\n- Ít thảo luận 2 chiều."],
    ["O - Cơ hội (SWOT)", "- Nhu cầu chuyển đổi xanh, giảm phát thải Carbon cấp thiết.\n- Dòng vốn FDI đổ vào VN xây dựng nhà máy mới."],
    ["T - Thách thức (SWOT)", "- Đối thủ nước ngoài.\n- Chi phí thu hút khách hàng B2B Digital cao."],
    ["Đề xuất chiến lược", "1. Bổ sung yếu tố con người (Humanize Brand) - đưa chuyên gia lên hình.\n2. Chuyển hóa thông số kỹ thuật thành BÀI TOÁN TÀI CHÍNH (Tiết kiệm được bao nhiêu tiền).\n3. Đẩy mạnh Webinar & SEO thu thập Lead.\n4. Đánh mạnh vào dịch vụ hậu mãi, bảo trì nhanh chóng thay vì chỉ tập trung chế tạo."]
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

  Browser.msgBox("Đã tạo sheet phân tích đối thủ Martech Boiler thành công!");
}
