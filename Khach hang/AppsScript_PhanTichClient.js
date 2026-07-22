function createBieuMauPhanTichClientSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Bảng Phân Tích Client (Audit)";
  var sheet = ss.getSheetByName(sheetName);
  
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);
  
  // Thiết lập độ rộng cột
  sheet.setColumnWidth(1, 350); // Nhóm Thông Tin
  sheet.setColumnWidth(2, 600); // Đánh giá / Phân tích chi tiết
  sheet.setColumnWidth(3, 250); // Action cần làm / Giải pháp
  
  var data = [
    ["BẢNG KIỂM TOÁN & PHÂN TÍCH KHÁCH HÀNG (CLIENT AUDIT)", "", ""],
    ["Hướng dẫn:", "Bảng dùng cho đội ngũ Agency/AI để 'khám bệnh' hiện trạng của Client", "Giải pháp / Kế hoạch khắc phục"],
    ["", "", ""],
    
    // PHẦN 1
    ["PHẦN 1: TỔNG QUAN DOANH NGHIỆP (BUSINESS OVERVIEW)", "", ""],
    ["Lịch sử hình thành & Uy tín trên thị trường:", "", ""],
    ["Tầm nhìn & Sứ mệnh (Brand Vision & Mission):", "", ""],
    ["Vị thế hiện tại (Leader, Challenger, hay Newcomer?):", "", ""],
    ["", "", ""],
    
    // PHẦN 2
    ["PHẦN 2: PHÂN TÍCH SẢN PHẨM/DỊCH VỤ (PRODUCT AUDIT)", "", ""],
    ["Danh mục sản phẩm chủ lực (Hero Products):", "", ""],
    ["Phân khúc giá & Điểm hòa vốn dự kiến:", "", ""],
    ["Điểm nghẽn của sản phẩm (Bottlenecks - VD: giá cao, khó vận chuyển):", "", ""],
    ["", "", ""],
    
    // PHẦN 3
    ["PHẦN 3: KIỂM TOÁN TÀI SẢN TRUYỀN THÔNG (DIGITAL FOOTPRINT)", "", ""],
    ["Website (Tốc độ, UX/UI, Chuẩn SEO?):", "", ""],
    ["Social Media (Lượng Follower, Mức độ tương tác thực tế?):", "", ""],
    ["Kênh Paid Ads (Cách chạy hiện tại, Hiệu quả ra sao?):", "", ""],
    ["Đánh giá chung Hình ảnh Thương hiệu (Chuyên nghiệp hay chắp vá?):", "", ""],
    ["", "", ""],
    
    // PHẦN 4
    ["PHẦN 4: BENCHMARKING ĐỐI THỦ (COMPETITORS)", "", ""],
    ["Đối thủ 1 (Tên) - Điểm mạnh nhất & Điểm yếu chí mạng:", "", ""],
    ["Đối thủ 2 (Tên) - Điểm mạnh nhất & Điểm yếu chí mạng:", "", ""],
    ["So sánh trực diện: Client đang hơn/thua đối thủ ở điểm nào?", "", ""],
    ["", "", ""],
    
    // PHẦN 5
    ["PHẦN 5: MÔ HÌNH S.W.O.T (SWOT ANALYSIS)", "", ""],
    ["Strengths (Điểm mạnh cốt lõi):", "", ""],
    ["Weaknesses (Điểm yếu chí mạng cần giấu/khắc phục):", "", ""],
    ["Opportunities (Cơ hội vàng từ thị trường):", "", ""],
    ["Threats (Thách thức, Rủi ro kinh doanh):", "", ""],
    ["", "", ""],
    
    // PHẦN 6
    ["PHẦN 6: GÓC NHÌN & ĐỀ XUẤT TỪ AGENCY (STRATEGIC APPROACH)", "", ""],
    ["Chuẩn đoán 'Bệnh' của Client:", "", ""],
    ["Đề xuất Kênh chủ lực (Hero Channel nên dồn tiền):", "", ""],
    ["Góc độ tiếp cận Truyền thông (Communication Angle):", "", ""]
  ];
  
  sheet.getRange(1, 1, data.length, 3).setValues(data);
  
  // Định dạng Header Chính
  sheet.getRange("A1:C1").merge().setBackground("#312e81").setFontColor("white").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(1, 40);
  
  // Định dạng Hướng dẫn
  sheet.getRange("A2:C2").setBackground("#f1f5f9").setFontStyle("italic").setFontColor("#475569");
  sheet.getRange("A2").setFontWeight("bold");
  
  // Mảng các dòng tiêu đề (Màu tím than/Indigo chuyên nghiệp cho phân tích)
  var headingRows = [4, 9, 14, 20, 25, 31];
  headingRows.forEach(function(row) {
    sheet.getRange(row, 1, 1, 3).merge().setBackground("#4f46e5").setFontColor("white").setFontWeight("bold").setFontSize(12).setVerticalAlignment("middle");
    sheet.setRowHeight(row, 30);
  });
  
  // Cột A (Câu hỏi/Tiêu chí)
  var leftColRanges = ["A5:A7", "A10:A12", "A15:A18", "A21:A23", "A26:A29", "A32:A34"];
  leftColRanges.forEach(function(range) {
    sheet.getRange(range).setFontWeight("bold").setBackground("#e0e7ff").setWrap(true);
  });
  
  // Cột B & C (Nội dung đánh giá & Action)
  var contentRanges = ["B5:C7", "B10:C12", "B15:C18", "B21:C23", "B26:C29", "B32:C34"];
  contentRanges.forEach(function(range) {
    sheet.getRange(range).setVerticalAlignment("top").setWrap(true).setBackground("#ffffff");
  });
  
  // Kẻ viền (Borders) cho các khối dữ liệu
  var dataBlocks = ["A5:C7", "A10:C12", "A15:C18", "A21:C23", "A26:C29", "A32:C34"];
  dataBlocks.forEach(function(range) {
    sheet.getRange(range).setBorder(true, true, true, true, true, true, "#818cf8", SpreadsheetApp.BorderStyle.SOLID);
  });
  
  // Set độ cao các dòng nhập liệu rộng hơn để dễ viết báo cáo (loại trừ các dòng trống và heading)
  for (var r = 5; r <= 34; r++) {
    if (headingRows.indexOf(r) === -1 && data[r-1] && data[r-1][0] !== "") {
      sheet.setRowHeight(r, 60);
    }
  }
  
  // Đóng băng dòng tiêu đề trên cùng
  sheet.setFrozenRows(1);
  
  // Đổi Font tổng thể
  sheet.getRange("A1:C34").setFontFamily("Arial");
  
  Logger.log("Đã tạo thành công Bảng phân tích Client!");
}
