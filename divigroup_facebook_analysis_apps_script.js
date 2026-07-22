/**
 * Apps Script: Báo cáo Phân tích Facebook Divi Group (Nồi Hơi Đỉnh Việt)
 * Chức năng: Khi chạy sẽ tạo ra 1 sheet mới (hoặc ghi đè nếu đã có) trong trang tính hiện tại.
 */

function createDiviFacebookAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Facebook Divi Group";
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
  sheet.getRange("A1").setValue("BÁO CÁO PHÂN TÍCH ĐỐI THỦ: DIVI GROUP (FACEBOOK)");
  // Sử dụng tông màu lạnh #21618C theo yêu cầu
  sheet.getRange("A1").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center").setBackground("#21618C").setFontColor("white");

  // 2. Dữ liệu báo cáo
  var reportData = [
    ["Hạng mục", "Chi tiết phân tích"],
    ["Tên thương hiệu", "Nồi hơi Đỉnh Việt (Divi Group)"],
    ["Đường dẫn Fanpage", '=HYPERLINK("https://www.facebook.com/diviboiler"; "Truy cập Fanpage Nồi Hơi Đỉnh Việt")'],
    ["Quy mô Fanpage", "~7.500 Người theo dõi (Khá lớn trong ngành B2B thiết bị nặng)."],
    ["Sản phẩm B2B cốt lõi", "- Lò hơi công nghiệp (Đặc biệt: Lò hơi tầng sôi).\n- Cam kết: Tiết kiệm nhiên liệu, ít ồn, bảo hành 5 năm.\n- Nhấn mạnh cực mạnh vào Sinh khối (Biomass) - Nhiên liệu của tương lai."],
    ["Định vị thương hiệu", "Không chỉ là nhà sản xuất, họ định vị mình là 'Chuyên gia cố vấn' (Educator). Xây dựng hình ảnh am hiểu kỹ thuật sâu sắc, giúp khách hàng phá bỏ định kiến."],
    ["Tuyến nội dung chính", "1. Giáo dục Kỹ thuật: Phân tích sâu về nguyên lý hoạt động của lò tầng sôi, giải thích tại sao Biomass lại tiết kiệm.\n2. Lời khuyên chọn mua thiết bị.\n3. Minigame Đố vui kỹ thuật (Đưa ra sự cố, đố anh em cách khắc phục)."],
    ["Phong cách (Tone & Visual)", "Giọng văn chia sẻ kiến thức, không chèo kéo bán hàng. Dùng rất nhiều Video ngắn (Reels) mổ xẻ kỹ thuật thay vì đăng ảnh tĩnh."],
    ["Tương tác", "Rất tốt. View Reel dao động 1.300 - 2.600 views. Có bình luận tranh luận chuyên môn sâu từ dân kỹ thuật."],
    ["S - Điểm mạnh (SWOT)", "- Làm nội dung Video Marketing quá xuất sắc.\n- Thông điệp Biomass/Năng lượng xanh đi đúng trend thời đại (ESG).\n- Tạo được cộng đồng thảo luận nhỏ trên Fanpage."],
    ["W - Điểm yếu (SWOT)", "- Bỏ trống phần Đánh giá (Review) trên Fanpage. Khách hàng không có chỗ xem Feedback thực tế."],
    ["O - Cơ hội (SWOT)", "- Có thể tổ chức Webinar/Hội thảo Online hút các Giám đốc nhà máy dựa trên kiến thức kỹ thuật có sẵn."],
    ["T - Thách thức (SWOT)", "- Rất dễ bị đối thủ khác copy bài bản giáo dục nếu đối thủ bơm nhiều tiền quảng cáo hơn."],
    ["Đề xuất chiến lược", "1. Học ngay cách làm Video Reels đố vui/bắt bệnh lò hơi của họ để kéo tương tác tự nhiên.\n2. Tấn công vào điểm yếu Review: Xin ngay đánh giá 5 sao từ khách cũ trên FB bên mình để ăn đứt họ về độ uy tín thực chiến.\n3. Đừng nói lý thuyết Biomass như họ, hãy tung thẳng Báo cáo Case Study: 'Khách hàng X tiết kiệm 2 tỷ/năm nhờ lò hơi bên mình' để chốt hạ."]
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
  
  Browser.msgBox("Đã tạo sheet phân tích Facebook Divi Group thành công!");
}
