function xuatBaoGiaFujisync() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Báo Giá Dịch Vụ";
  var sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear(); 
  }

  // 1. Cấu hình tiêu đề lớn (Màu xanh lạnh - Slate 900)
  sheet.getRange("A1:F1").merge().setValue("BẢNG BÁO GIÁ DỊCH VỤ TRUYỀN THÔNG TỔNG THỂ - FUJISYNC HẢI PHÒNG");
  sheet.getRange("A1").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle").setBackground("#0F172A").setFontColor("#FFFFFF");
  sheet.setRowHeight(1, 40);

  // Header Cột
  var headers = ["STT", "Hạng mục công việc", "Diễn giải chi tiết", "Đơn giá (VNĐ)", "SL", "Thành tiền (VNĐ)"];
  sheet.getRange("A2:F2").setValues([headers]);
  sheet.getRange("A2:F2").setFontWeight("bold").setHorizontalAlignment("center").setBackground("#E2E8F0").setFontColor("#0F172A");

  // 2. Data Mảng (Cập nhật bóc tách chi tiết và Tổng chi phí)
  var rawData = [
    ["I", "HẠNG MỤC THIẾT KẾ (BRANDING & OFFLINE)", "", "", "", ""],
    [1, "Thiết kế Brand Guideline & Ấn phẩm sự kiện", "Thiết kế nhận diện thương hiệu. Thiết kế hệ thống POSM, Standee, Băng rôn sự kiện Offline.", 14599000, 1, "=D4*E4"],
    
    ["II", "HẠNG MỤC SẢN XUẤT NỘI DUNG (PRODUCTION)", "", "", "", ""],
    [2, "Sản xuất 30 Video Short (Gói Nâng cao)", "Kịch bản chuyên sâu. Thiết bị chuyên dụng. Tối ưu nhịp dựng nhanh chuẩn hành vi TikTok/Reels.", 20099000, 1, "=D6*E6"],

    ["III", "HẠNG MỤC QUẢN TRỊ ĐA NỀN TẢNG (MANAGEMENT)", "", "", "", ""],
    [3, "Quản trị Fanpage (Gói Nâng cao - 30 Bài)", "Gồm chi phí sáng tạo 30 kịch bản bài viết và thiết kế ảnh. Đăng bài, tối ưu SMM. Quản lý tương tác.", 9499000, 1, "=D8*E8"],
    [4, "Quản trị kênh TikTok", "Tận dụng Video từ Mục II. Thiết lập chuẩn kênh, đăng bài bắt trend âm nhạc, cập nhật hashtag.", 3499000, 1, "=D9*E9"],
    [5, "Quản trị kênh YouTube", "Tận dụng Video từ Mục II. Thiết lập kênh, tối ưu tiêu đề SEO, thiết kế Thumbnail đón tìm kiếm.", 3499000, 1, "=D10*E10"],

    ["IV", "HẠNG MỤC QUẢNG CÁO (PERFORMANCE ADS)", "", "", "", ""],
    [6, "Ngân sách chạy quảng cáo (Media Spend)", "Ngân sách cấp thẳng cho nền tảng (Facebook) để phân phối quảng cáo.", 50000000, 1, "=D12*E12"],
    [7, "Phí Quản lý Tài khoản (10% Ngân sách Ads)", "Phí setup chiến dịch, testing tệp, tối ưu giá thầu, bám đuổi (Re-marketing), làm báo cáo.", 5000000, 1, "=D13*E13"],

    ["", "TỔNG CHI PHÍ DỰ KIẾN (CHƯA VAT)", "(Đã bao gồm phí Setup Khởi tạo 1 lần ở Hạng mục I)", "", "", "=SUM(F4:F13)"]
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
      sheet.getRange(startRow + i, 4).setNumberFormat("#,##0"); 
      sheet.getRange(startRow + i, 5).setHorizontalAlignment("center");
      sheet.getRange(startRow + i, 6).setNumberFormat("#,##0").setFontWeight("bold");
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
