function xuatBaoGiaLuuGia() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Báo Giá Lưu Gia";
  var sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear(); 
  }

  // 1. Cấu hình tiêu đề lớn (Màu xanh lạnh - Slate 900)
  sheet.getRange("A1:F1").merge().setValue("BẢNG BÁO GIÁ TRUYỀN THÔNG TỔNG THỂ - NHÀ HÀNG HẢI SẢN LƯU GIA");
  sheet.getRange("A1").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle").setBackground("#0F172A").setFontColor("#FFFFFF");
  sheet.setRowHeight(1, 40);

  // Header Cột
  var headers = ["STT", "Hạng mục công việc", "Diễn giải chi tiết", "Đơn giá (VNĐ)", "SL", "Thành tiền (VNĐ)"];
  sheet.getRange("A2:F2").setValues([headers]);
  sheet.getRange("A2:F2").setFontWeight("bold").setHorizontalAlignment("center").setBackground("#E2E8F0").setFontColor("#0F172A");

  // 2. Data Mảng (Cập nhật bóc tách chi tiết và Tổng chi phí)
  var rawData = [
    ["I", "HẠNG MỤC THIẾT KẾ (BRANDING & OFFLINE)", "", "", "", ""],
    [1, "Đồng bộ Nhận diện Thương hiệu", "Thiết kế Menu VIP, Namecard, Đồng phục, Avatar/Cover Digital", "Đề xuất", 1, "Đề xuất"],
    [2, "Chụp ảnh Concept", "Concept VIP (2 bộ ảnh)", 9999000, 1, "=D5*E5"],
    
    ["II", "HẠNG MỤC SẢN XUẤT VÀ QUẢN TRỊ NỘI DUNG", "", "", "", ""],
    [3, "Sản xuất Video Short", "Gói 30 Video chuyên nghiệp", 20099000, 1, "=D7*E7"],
    [4, "Quản trị Fanpage", "Quản trị 1 Page (chuẩn hóa nhận diện)", 9499000, 1, "=D8*E8"],
    [5, "Quản trị Kênh TikTok", "Thiết lập, tối ưu video và quản trị tương tác kênh", 3499000, 1, "=D9*E9"],
    
    ["III", "HẠNG MỤC SEEDING & BOOKING", "", "", "", ""],
    [6, "Booking KOC/Page", "Booking KOC và các Page địa phương", "Đề xuất", 1, "Đề xuất"],
    [7, "Seeding Mạng Xã Hội", "Seeding hội nhóm, tăng tương tác", 500000, 1, "=D12*E12"],
    [8, "Chiến dịch UGC", "Thu hút khách check-in tại nhà hàng", "Tặng kèm gói", 1, "Tặng kèm gói"],

    ["IV", "HẠNG MỤC QUẢNG CÁO (PERFORMANCE ADS)", "", "", "", ""],
    [9, "Phí Quản lý Ads", "Setup & Tối ưu (10% trên ngân sách 25tr)", 2500000, 1, "=D15*E15"],
    [10, "Ngân sách Ads (Đề xuất)", "Ngân sách cấp thẳng cho nền tảng (Facebook/TikTok)", 25000000, 1, "=D16*E16"],

    ["", "TỔNG PHÍ AGENCY & THIẾT KẾ", "(Không bao gồm Ngân sách Ads và các hạng mục Đề xuất)", "", "", "=SUM(F5; F7:F9; F12; F15)"],
    ["", "TỔNG CỘNG TOÀN BỘ NGÂN SÁCH DỰ KIẾN", "(Bao gồm cả Ngân sách Ads)", "", "", "=F17+F16"]
  ];

  // 3. Đổ dữ liệu và Format
  var startRow = 3;
  sheet.getRange(startRow, 1, rawData.length, rawData[0].length).setValues(rawData);

  for (var i = 0; i < rawData.length; i++) {
    var rowData = rawData[i];
    var rowRange = sheet.getRange(startRow + i, 1, 1, 6);
    
    rowRange.setVerticalAlignment("middle").setWrap(true);
    rowRange.setBorder(true, true, true, true, true, true);

    if (rowData[0] !== "" && rowData[2] === "") {
      // Dòng Header Nhóm (I, II, III, IV)
      sheet.getRange(startRow + i, 2, 1, 5).merge();
      sheet.getRange(startRow + i, 1).setFontWeight("bold").setHorizontalAlignment("center").setBackground("#1E293B").setFontColor("#FFFFFF");
      sheet.getRange(startRow + i, 2).setFontWeight("bold").setBackground("#1E293B").setFontColor("#FFFFFF");
    } else if (rowData[0] === "" && rowData[1].includes("TỔNG")) {
      // Dòng Tổng Cộng
      sheet.getRange(startRow + i, 1, 1, 2).merge();
      sheet.getRange(startRow + i, 3, 1, 3).merge(); // Gộp Diễn giải, Đơn giá, SL
      
      rowRange.setBackground("#DC2626").setFontColor("#FFFFFF").setFontWeight("bold");
      sheet.getRange(startRow + i, 1).setHorizontalAlignment("center");
      sheet.getRange(startRow + i, 3).setHorizontalAlignment("center").setFontStyle("italic");
      sheet.getRange(startRow + i, 6).setNumberFormat("#,##0").setHorizontalAlignment("right").setFontSize(12);
    } else {
      // Dòng Data chi tiết
      rowRange.setBackground("#F8FAFC").setFontColor("#0F172A");
      sheet.getRange(startRow + i, 1).setHorizontalAlignment("center").setFontWeight("bold");
      
      // Xử lý cột Đơn giá và Thành tiền tránh lỗi định dạng với chữ "Đề xuất", "Tặng kèm gói"
      if (typeof rowData[3] === 'number') {
        sheet.getRange(startRow + i, 4).setNumberFormat("#,##0"); 
      }
      sheet.getRange(startRow + i, 5).setHorizontalAlignment("center");
      
      if (typeof rowData[5] === 'string' && rowData[5].startsWith("=")) {
        sheet.getRange(startRow + i, 6).setNumberFormat("#,##0").setFontWeight("bold").setHorizontalAlignment("right");
      } else {
        sheet.getRange(startRow + i, 6).setHorizontalAlignment("center").setFontStyle("italic").setFontColor("#B45309"); // Màu hổ phách cho chữ Đề xuất / Tặng kèm
        sheet.getRange(startRow + i, 4).setHorizontalAlignment("center").setFontStyle("italic").setFontColor("#B45309");
      }
    }
  }

  // 4. Set độ rộng cột
  sheet.setColumnWidth(1, 40);  
  sheet.setColumnWidth(2, 280); 
  sheet.setColumnWidth(3, 350); 
  sheet.setColumnWidth(4, 120); 
  sheet.setColumnWidth(5, 50);  
  sheet.setColumnWidth(6, 120); 
}
