function createBieuMauPhanTichDoiThuSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Bảng Phân Tích Đối Thủ";
  var sheet = ss.getSheetByName(sheetName);
  
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);
  
  // Thiết lập độ rộng cột (Cấu trúc so sánh chéo 2 đối thủ)
  sheet.setColumnWidth(1, 250); // Tiêu chí
  sheet.setColumnWidth(2, 450); // Đối thủ 1
  sheet.setColumnWidth(3, 450); // Đối thủ 2
  
  var data = [
    ["BẢNG PHÂN TÍCH & SO SÁNH ĐỐI THỦ CẠNH TRANH (COMPETITOR ANALYSIS)", "", ""],
    ["Tiêu chí Đánh giá", "ĐỐI THỦ 1 (Nhập Tên)", "ĐỐI THỦ 2 (Nhập Tên)"],
    ["", "", ""],
    
    // PHẦN 1
    ["PHẦN 1: TỔNG QUAN (OVERVIEW)", "", ""],
    ["Thị phần / Vị thế hiện tại:", "", ""],
    ["Lợi thế cạnh tranh độc quyền (USP):", "", ""],
    ["", "", ""],
    
    // PHẦN 2
    ["PHẦN 2: SẢN PHẨM & GIÁ BÁN (PRODUCT & PRICING)", "", ""],
    ["Danh mục Sản phẩm/Dịch vụ cốt lõi:", "", ""],
    ["Chính sách giá so với thị trường:", "", ""],
    ["Chương trình Khuyến mãi/Hậu mãi thường làm:", "", ""],
    ["", "", ""],
    
    // PHẦN 3
    ["PHẦN 3: HIỆN DIỆN DIGITAL (DIGITAL FOOTPRINT)", "", ""],
    ["Website (Traffic, UX/UI, SEO):", "", ""],
    ["Social Media (Fanpage, Tiktok, Follower):", "", ""],
    ["Tỷ lệ tương tác thực tế (Engagement):", "", ""],
    ["", "", ""],
    
    // PHẦN 4
    ["PHẦN 4: CHIẾN LƯỢC NỘI DUNG (CONTENT)", "", ""],
    ["Tuyến nội dung chính (Content Pillars):", "", ""],
    ["Định dạng chủ đạo (Video, Hình ảnh, PR):", "", ""],
    ["Giọng điệu thương hiệu (Tone & Mood):", "", ""],
    ["", "", ""],
    
    // PHẦN 5
    ["PHẦN 5: CHIẾN LƯỢC QUẢNG CÁO (PAID ADS)", "", ""],
    ["Các kênh đang đổ tiền chạy Ads:", "", ""],
    ["Thông điệp Quảng cáo chính (Ads Angle):", "", ""],
    ["", "", ""],
    
    // PHẦN 6
    ["PHẦN 6: HEAD-TO-HEAD MATCHUP (SO VỚI CLIENT)", "", ""],
    ["Điểm Mạnh (Client không thể đối đầu trực diện):", "", ""],
    ["Điểm Yếu chí mạng (Cơ hội cho Client 'đánh úp'):", "", ""],
    ["Góc ngách tấn công (Attack Angle chốt lại):", "", ""]
  ];
  
  sheet.getRange(1, 1, data.length, 3).setValues(data);
  
  // Định dạng Header Chính
  sheet.getRange("A1:C1").merge().setBackground("#7f1d1d").setFontColor("white").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(1, 40);
  
  // Định dạng Tiêu đề Đối thủ (Cột)
  sheet.getRange("A2:C2").setBackground("#fee2e2").setFontColor("#991b1b").setFontWeight("bold").setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(2, 35);
  
  // Mảng các dòng tiêu đề phần
  var headingRows = [4, 8, 13, 18, 23, 27];
  headingRows.forEach(function(row) {
    sheet.getRange(row, 1, 1, 3).merge().setBackground("#dc2626").setFontColor("white").setFontWeight("bold").setFontSize(12).setVerticalAlignment("middle");
    sheet.setRowHeight(row, 30);
  });
  
  // Cột A (Câu hỏi/Tiêu chí)
  var leftColRanges = ["A5:A6", "A9:A11", "A14:A16", "A19:A21", "A24:A25", "A28:A30"];
  leftColRanges.forEach(function(range) {
    sheet.getRange(range).setFontWeight("bold").setBackground("#fef2f2").setWrap(true);
  });
  
  // Cột B & C (Nội dung đánh giá đối thủ)
  var contentRanges = ["B5:C6", "B9:C11", "B14:C16", "B19:C21", "B24:C25", "B28:C30"];
  contentRanges.forEach(function(range) {
    sheet.getRange(range).setVerticalAlignment("top").setWrap(true).setBackground("#ffffff");
  });
  
  // Kẻ viền (Borders) cho các khối dữ liệu
  var dataBlocks = ["A5:C6", "A9:C11", "A14:C16", "A19:C21", "A24:C25", "A28:C30"];
  dataBlocks.forEach(function(range) {
    sheet.getRange(range).setBorder(true, true, true, true, true, true, "#f87171", SpreadsheetApp.BorderStyle.SOLID);
  });
  
  // Set độ cao các dòng nhập liệu rộng hơn để dễ viết
  for (var r = 5; r <= 30; r++) {
    if (headingRows.indexOf(r) === -1 && data[r-1] && data[r-1][0] !== "") {
      sheet.setRowHeight(r, 60);
    }
  }
  
  // Đóng băng 2 dòng tiêu đề trên cùng
  sheet.setFrozenRows(2);
  
  // Đổi Font tổng thể
  sheet.getRange("A1:C30").setFontFamily("Arial");
  
  Logger.log("Đã tạo thành công Bảng phân tích Đối thủ!");
}
