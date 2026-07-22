function createBieuMauBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Biểu Mẫu Nhận Brief";
  var sheet = ss.getSheetByName(sheetName);
  
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);
  
  // Thiết lập độ rộng cột
  sheet.setColumnWidth(1, 350); // Cột Nhóm Thông Tin / Tiêu Chí
  sheet.setColumnWidth(2, 600); // Cột Khách Hàng Điền
  sheet.setColumnWidth(3, 250); // Cột Ghi Chú Của Agency
  
  var data = [
    ["BIỂU MẪU NHẬN BRIEF KHÁCH HÀNG (CLIENT BRIEF)", "", ""],
    ["Hướng dẫn:", "Khách hàng vui lòng điền thông tin chi tiết vào các ô bên dưới.", "Ghi chú nội bộ"],
    ["", "", ""],
    
    // PHẦN 1
    ["PHẦN 1: THÔNG TIN CHUNG (GENERAL INFORMATION)", "", ""],
    ["Tên Thương Hiệu / Doanh nghiệp:", "", ""],
    ["Ngành nghề / Lĩnh vực hoạt động:", "", ""],
    ["Sản phẩm / Dịch vụ cốt lõi (Core Products/Services):", "", ""],
    ["Quy mô doanh nghiệp (Startup, SME, Tập đoàn):", "", ""],
    ["Website / Fanpage / Kênh truyền thông (Kèm Link):", "", ""],
    ["", "", ""],
    
    // PHẦN 2
    ["PHẦN 2: THỊ TRƯỜNG & ĐỐI THỦ (MARKET & COMPETITORS)", "", ""],
    ["Chân dung Khách hàng mục tiêu (Độ tuổi, Thu nhập, Nỗi đau...):", "", ""],
    ["Đối thủ cạnh tranh trực tiếp 1 (Kèm link):", "", ""],
    ["Đối thủ cạnh tranh trực tiếp 2 (Kèm link):", "", ""],
    ["Điểm khác biệt độc nhất của SP/DV (USP - Unique Selling Proposition):", "", ""],
    ["", "", ""],
    
    // PHẦN 3
    ["PHẦN 3: MỤC TIÊU CHIẾN DỊCH (OBJECTIVES)", "", ""],
    ["Mục tiêu Marketing chính (Branding, Lead Gen, Sales...):", "", ""],
    ["KPIs Kỳ vọng (VD: 1000 leads, tăng 20% doanh thu...):", "", ""],
    ["", "", ""],
    
    // PHẦN 4
    ["PHẦN 4: NGÂN SÁCH & THỜI GIAN (BUDGET & TIMELINE)", "", ""],
    ["Tổng ngân sách dự kiến (Budget Media & Production):", "", ""],
    ["Thời gian chạy chiến dịch (Ngày bắt đầu - kết thúc):", "", ""],
    ["Thời hạn trình bày Proposal (Deadline cho Agency):", "", ""],
    ["", "", ""],
    
    // PHẦN 5
    ["PHẦN 5: ĐỊNH HƯỚNG SÁNG TẠO (CREATIVE DIRECTION)", "", ""],
    ["Tone & Mood (Sang trọng, Tối giản, Gần gũi, Hài hước...):", "", ""],
    ["Màu sắc / Font chữ chủ đạo (Brand Guidelines):", "", ""],
    ["Thông điệp/Từ khóa bắt buộc phải có (Key Message):", "", ""],
    ["Những điều Tối kỵ KHÔNG ĐƯỢC LÀM (Don'ts):", "", ""],
    ["", "", ""],
    
    // PHẦN 6
    ["PHẦN 6: YÊU CẦU ĐẶC BIỆT KHÁC (ADDITIONAL REQUIREMENTS)", "", ""],
    ["Các mong muốn, lưu ý khác ngoài các mục trên:", "", ""]
  ];
  
  sheet.getRange(1, 1, data.length, 3).setValues(data);
  
  // Định dạng Header Chính
  sheet.getRange("A1:C1").merge().setBackground("#1e293b").setFontColor("white").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(1, 40);
  
  // Định dạng Hướng dẫn
  sheet.getRange("A2:C2").setBackground("#f8fafc").setFontStyle("italic").setFontColor("#64748b");
  sheet.getRange("A2").setFontWeight("bold");
  
  // Mảng các dòng tiêu đề Phần 1, 2, 3, 4, 5, 6
  var headingRows = [4, 11, 18, 22, 27, 34];
  headingRows.forEach(function(row) {
    sheet.getRange(row, 1, 1, 3).merge().setBackground("#3b82f6").setFontColor("white").setFontWeight("bold").setFontSize(12).setVerticalAlignment("middle");
    sheet.setRowHeight(row, 30);
  });
  
  // Cột A (Câu hỏi/Tiêu chí)
  sheet.getRange("A5:A9").setFontWeight("bold").setBackground("#eff6ff").setWrap(true);
  sheet.getRange("A12:A16").setFontWeight("bold").setBackground("#eff6ff").setWrap(true);
  sheet.getRange("A19:A20").setFontWeight("bold").setBackground("#eff6ff").setWrap(true);
  sheet.getRange("A23:A25").setFontWeight("bold").setBackground("#eff6ff").setWrap(true);
  sheet.getRange("A28:A32").setFontWeight("bold").setBackground("#eff6ff").setWrap(true);
  sheet.getRange("A35:A35").setFontWeight("bold").setBackground("#eff6ff").setWrap(true);
  
  // Cột B & C (Nội dung khách hàng & Ghi chú)
  var contentRanges = ["B5:C9", "B12:C16", "B19:C20", "B23:C25", "B28:C32", "B35:C35"];
  contentRanges.forEach(function(range) {
    sheet.getRange(range).setVerticalAlignment("top").setWrap(true).setBackground("#ffffff");
  });
  
  // Kẻ viền (Borders) cho các khối dữ liệu
  var dataBlocks = ["A5:C9", "A12:C16", "A19:C20", "A23:C25", "A28:C32", "A35:C35"];
  dataBlocks.forEach(function(range) {
    sheet.getRange(range).setBorder(true, true, true, true, true, true, "#94a3b8", SpreadsheetApp.BorderStyle.SOLID);
  });
  
  // Set độ cao các dòng nhập liệu rộng hơn để khách dễ viết
  for (var r = 5; r <= 35; r++) {
    if (headingRows.indexOf(r) === -1 && data[r-1] && data[r-1][0] !== "") {
      sheet.setRowHeight(r, 60);
    }
  }
  
  // Đóng băng dòng tiêu đề trên cùng
  sheet.setFrozenRows(1);
  
  // Đổi Font tổng thể
  sheet.getRange("A1:C35").setFontFamily("Arial");
  
  Logger.log("Đã tạo thành công Biểu mẫu Brief!");
}
