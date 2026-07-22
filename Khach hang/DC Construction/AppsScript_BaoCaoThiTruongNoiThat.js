function createBaoCaoThiTruongNoiThatSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Báo Cáo TT Nội Thất";
  var sheet = ss.getSheetByName(sheetName);
  
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);
  
  // Thiết lập độ rộng cột
  sheet.setColumnWidth(1, 50);  // STT
  sheet.setColumnWidth(2, 250); // Hạng Mục / Tiêu đề
  sheet.setColumnWidth(3, 600); // Nội dung chi tiết
  
  var data = [
    ["BÁO CÁO TỔNG QUAN THỊ TRƯỜNG NỘI THẤT VIỆT NAM (2025)", "", ""],
    ["Khách hàng/Dự án:", "DC Construction", ""],
    ["Nguồn dữ liệu tham khảo:", "Innovative Hub, Báo cáo Bộ Công Thương & Dữ liệu thị trường.", ""],
    ["", "", ""],
    ["1. QUY MÔ & ĐỘNG LỰC THỊ TRƯỜNG (MARKET OVERVIEW)", "", ""],
    ["", "Sức bật từ Thị trường Nội địa", "Tốc độ đô thị hóa 45-50%, sự bùng nổ của tầng lớp trung lưu tạo ra nhu cầu khổng lồ cho nội thất chung cư, nhà phố và biệt thự cao cấp."],
    ["", "Dịch chuyển chuỗi giá trị", "Các doanh nghiệp đang dần từ bỏ mô hình gia công (OEM) để tự thiết kế (ODM) và bán trực tiếp (D2C) xây dựng thương hiệu mạnh."],
    ["", "", ""],
    ["2. XU HƯỚNG THIẾT KẾ & TIÊU DÙNG (KEY TRENDS)", "", ""],
    ["", "Thiết kế Bền vững (Green Design)", "Ưu tiên vật liệu thân thiện môi trường (gỗ tái chế, vật liệu chuẩn FSC, ván E0 không độc hại). Trở thành chuẩn mực cho phân khúc cao cấp."],
    ["", "Nội thất Thông minh (Smart Furniture)", "Tích hợp IoT, AI vào nội thất (giường công thái học cảm biến, tủ quần áo sấy diệt khuẩn, bàn nâng hạ tự động)."],
    ["", "Tối giản & Cá nhân hóa (Japandi/Minimalism)", "Khách hàng không chuộng sự rườm rà phô trương. Phong cách Japandi (giao thoa Nhật - Bắc Âu) đề cao sự tinh tế, mộc mạc lên ngôi."],
    ["", "Nội thất Đa năng (Modular)", "Hệ tủ mô-đun tháo lắp linh hoạt, nội thất 'biến hình' giải quyết bài toán không gian hẹp tại các siêu đô thị."],
    ["", "", ""],
    ["3. THÁCH THỨC CỦA NGÀNH NỘI THẤT (CHALLENGES)", "", ""],
    ["", "Cạnh tranh khốc liệt sân nhà", "Sự đổ bộ của các thương hiệu quốc tế (IKEA, MUJI) cùng với việc phá giá từ hàng ngàn xưởng mộc nhỏ lẻ gây nhiễu loạn thị trường."],
    ["", "Rào cản xuất khẩu & ESG", "Áp lực từ thuế chống bán phá giá của Mỹ và các tiêu chuẩn khắt khe về giảm phát thải (Net Zero) trong chuỗi cung ứng toàn cầu."],
    ["", "Khát nhân sự 'Thực chiến'", "Thiếu hụt KTS/Designer có khả năng dung hòa giữa Thẩm mỹ kiến trúc, Công thái học và Tối ưu chi phí sản xuất công nghiệp."],
    ["", "", ""],
    ["4. CƠ HỘI CHIẾN LƯỢC CHO DC CONSTRUCTION (OPPORTUNITIES)", "", ""],
    ["", "Điểm chạm: Design & Build Trọn gói", "DC Construction nên cung cấp giải pháp 'Chìa khóa trao tay' đồng bộ kiến trúc - nội thất."],
    ["", "Nên tích hợp Vật liệu Xanh làm Lợi thế Cạnh tranh", "DC Construction nên cam kết dùng 100% ván gỗ chuẩn E0/EPA và sơn gốc nước an toàn sức khỏe để đánh trúng tâm lý bảo vệ gia đình của giới nhà giàu."],
    ["", "Nên đẩy mạnh 'Nội thất Kiến trúc'", "Khai thác tư duy xây dựng, DC Construction nên tư vấn tủ âm tường, trần gỗ nghệ thuật, vách ngăn thông minh... thay vì chỉ bán đồ rời."]
  ];
  
  sheet.getRange(1, 1, data.length, 3).setValues(data);
  
  // Định dạng Header Chính
  sheet.getRange("A1:C1").merge().setBackground("#451a03").setFontColor("white").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(1, 40);
  
  // Định dạng Tiêu đề phụ
  sheet.getRange("A2:C3").setBackground("#fef3c7").setFontStyle("italic").setFontColor("#78350f");
  sheet.getRange("A2:A3").setFontWeight("bold");
  
  // Định dạng các Mục Lớn
  var headingRows = [5, 9, 15, 20];
  headingRows.forEach(function(row) {
    sheet.getRange(row, 1, 1, 3).merge().setBackground("#b45309").setFontColor("white").setFontWeight("bold").setFontSize(12).setVerticalAlignment("middle");
    sheet.setRowHeight(row, 30);
  });
  
  // Định dạng các Mục Nhỏ
  var subHeadingRanges = ["B6:B7", "B10:B13", "B16:B18", "B21:B23"];
  subHeadingRanges.forEach(function(range) {
    sheet.getRange(range).setFontWeight("bold").setBackground("#ffedd5").setFontColor("#78350f").setVerticalAlignment("middle").setWrap(true);
  });
  
  // Định dạng Nội dung
  var contentRanges = ["C6:C7", "C10:C13", "C16:C18", "C21:C23"];
  contentRanges.forEach(function(range) {
    sheet.getRange(range).setVerticalAlignment("middle").setWrap(true);
  });
  
  // Đóng viền (Borders)
  var dataRanges = ["B6:C7", "B10:C13", "B16:C18", "B21:C23"];
  dataRanges.forEach(function(range) {
    sheet.getRange(range).setBorder(true, true, true, true, true, true, "#92400e", SpreadsheetApp.BorderStyle.SOLID);
  });
  
  // Đóng băng dòng header
  sheet.setFrozenRows(1);
  
  // Đổi Font
  sheet.getRange("A1:C23").setFontFamily("Arial");
  
  Logger.log("Đã tạo thành công Báo Cáo TT Nội Thất!");
}
