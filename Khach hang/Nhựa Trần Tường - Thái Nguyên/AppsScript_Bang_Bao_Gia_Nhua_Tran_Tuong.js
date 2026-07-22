function taoBangBaoGiaNhuaTranTuong() {
  const sheetName = "Bảng Báo Giá GĐ1";
  let ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear();
  }

  // Tiêu đề chính
  sheet.getRange("A1:E1").merge();
  sheet.getRange("A1").setValue("BẢNG BÁO GIÁ ĐẦU TƯ DỰ KIẾN - NHỰA TRẦN TƯỜNG (GIAI ĐOẠN 1)")
       .setFontWeight("bold")
       .setFontSize(16)
       .setHorizontalAlignment("center")
       .setBackground("#0C343D")
       .setFontColor("white");
       
  // Thiết lập chiều rộng cột
  sheet.setColumnWidth(1, 50);  // STT
  sheet.setColumnWidth(2, 350); // Hạng mục
  sheet.setColumnWidth(3, 100); // Số lượng
  sheet.setColumnWidth(4, 150); // Thành tiền
  sheet.setColumnWidth(5, 450); // Ghi chú

  let startRow = 3;

  // --- BẢNG 1: SẢN XUẤT NỘI DUNG ---
  sheet.getRange(startRow, 1, 1, 5).merge();
  sheet.getRange(startRow, 1).setValue("3.1. Hạng mục 1: Gói Sản xuất Nội dung Hàng tháng")
       .setFontWeight("bold").setFontSize(12).setBackground("#e8e8e8");
  startRow++;
  
  const headers = ["STT", "Hạng mục (Sản phẩm/Dịch vụ)", "Số lượng", "Thành tiền", "Ghi chú"];
  sheet.getRange(startRow, 1, 1, 5).setValues([headers])
       .setFontWeight("bold").setBackground("#1a73e8").setFontColor("white").setHorizontalAlignment("center");
  startRow++;

  const data1 = [
    [1, "Quản trị kênh TikTok", "30 Ngày", "3.499.000 đ", "Lên kịch bản, đăng bài, tối ưu hashtag chuẩn SEO (Chưa bao gồm quay dựng)."],
    [2, "Quản trị Fanpage Facebook", "30 Ngày", "9.499.000 đ", "Quản trị và phân phối 30 video/bài đăng lên nền tảng Facebook (Gói 2 - Nâng cao)."],
    [3, "Sản xuất Video Short (Gói 2)", "30 Video", "20.099.000 đ", "Đội Media Đất Cảng quay dựng trực tiếp tại công trình, hậu kỳ bắt trend Before/After."]
  ];
  sheet.getRange(startRow, 1, data1.length, 5).setValues(data1).setWrap(true).setVerticalAlignment("top");
  startRow += data1.length;

  sheet.getRange(startRow, 1, 1, 3).merge().setValue("Tổng Hạng mục 1").setFontWeight("bold").setHorizontalAlignment("right");
  sheet.getRange(startRow, 4).setValue("33.097.000 đ").setFontWeight("bold");
  sheet.getRange(startRow, 1, 1, 5).setBackground("#f3f3f3");
  
  // Format viền Bảng 1
  sheet.getRange(startRow - data1.length - 1, 1, data1.length + 2, 5).setBorder(true, true, true, true, true, true);
  startRow += 2;

  // --- BẢNG 2: THƯƠNG HIỆU ---
  sheet.getRange(startRow, 1, 1, 5).merge();
  sheet.getRange(startRow, 1).setValue("3.2. Hạng mục 2: Gói Thương hiệu Đầu tư 1 Lần")
       .setFontWeight("bold").setFontSize(12).setBackground("#e8e8e8");
  startRow++;
  
  sheet.getRange(startRow, 1, 1, 5).setValues([headers])
       .setFontWeight("bold").setBackground("#1a73e8").setFontColor("white").setHorizontalAlignment("center");
  startRow++;

  const data2 = [
    [1, "Khởi tạo & Đồng bộ Google Maps", "1 Điểm", "2.499.000 đ", "Khởi tạo, xác minh, ghim vị trí kho chính, đồng bộ đa nền tảng (2.499.000đ/điểm)."],
    [2, "Thiết kế Website (Gói cơ bản)", "1 Gói", "15.999.000 đ", "Thiết kế Landing page/Website giới thiệu doanh nghiệp cơ bản, chuẩn SEO."],
    [3, "Từ khóa tối ưu AI cơ bản", "1 Gói", "10.000.000 đ", "Ứng dụng AI phân tích và tối ưu bộ từ khóa tìm kiếm, tăng thứ hạng tự nhiên."],
    [4, "Chụp ảnh TMĐT (Gói cơ bản)", "50 ảnh", "3.199.000 đ", "Kỹ thuật chụp nền trắng, tách nền chuẩn xác, hiển thị chi tiết vật liệu và tem mác (Tối ưu cho Website)."],
    [5, "Thiết kế Logo & Nhận diện thương hiệu (Nâng cao)", "1 Gói", "8.499.000 đ", "Thiết kế Logo (5 options), quy chuẩn đồ họa, hệ thống nhận diện văn phòng."]
  ];
  sheet.getRange(startRow, 1, data2.length, 5).setValues(data2).setWrap(true).setVerticalAlignment("top");
  startRow += data2.length;

  sheet.getRange(startRow, 1, 1, 3).merge().setValue("Tổng Hạng mục 2").setFontWeight("bold").setHorizontalAlignment("right");
  sheet.getRange(startRow, 4).setValue("40.196.000 đ").setFontWeight("bold");
  sheet.getRange(startRow, 1, 1, 5).setBackground("#f3f3f3");
  
  // Format viền Bảng 2
  sheet.getRange(startRow - data2.length - 1, 1, data2.length + 2, 5).setBorder(true, true, true, true, true, true);
  startRow += 2;

  // --- BẢNG 3: QUẢNG CÁO ---
  sheet.getRange(startRow, 1, 1, 5).merge();
  sheet.getRange(startRow, 1).setValue("3.3. Ngân sách Quảng cáo (Advertising)")
       .setFontWeight("bold").setFontSize(12).setBackground("#e8e8e8");
  startRow++;
  
  sheet.getRange(startRow, 1, 1, 5).setValues([headers])
       .setFontWeight("bold").setBackground("#1a73e8").setFontColor("white").setHorizontalAlignment("center");
  startRow++;

  const data3 = [
    [1, "Ngân sách Quảng cáo (Đề xuất)", "30 Ngày", "20.000.000 đ", "Ngân sách nạp trực tiếp cho nền tảng (thu hút tương tác, xây kênh thương hiệu)."],
    [2, "Phí quản lý Quảng cáo (10%)", "1 Gói", "2.000.000 đ", "Setup, A/B Testing, tối ưu hóa chiến dịch hàng ngày, báo cáo hiệu suất định kỳ."]
  ];
  sheet.getRange(startRow, 1, data3.length, 5).setValues(data3).setWrap(true).setVerticalAlignment("top");
  startRow += data3.length;

  sheet.getRange(startRow, 1, 1, 3).merge().setValue("Tổng ngân sách Quảng cáo").setFontWeight("bold").setHorizontalAlignment("right");
  sheet.getRange(startRow, 4).setValue("22.000.000 đ").setFontWeight("bold").setFontColor("#059669");
  sheet.getRange(startRow, 1, 1, 5).setBackground("#e6f4ea");
  
  // Format viền Bảng 3
  sheet.getRange(startRow - data3.length - 1, 1, data3.length + 2, 5).setBorder(true, true, true, true, true, true);
  startRow += 2;

  // --- TỔNG CỘNG ---
  sheet.getRange(startRow, 1, 1, 3).merge().setValue("TỔNG CỘNG ĐẦU TƯ GIAI ĐOẠN 1:").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("right");
  sheet.getRange(startRow, 4).setValue("95.293.000 đ").setFontWeight("bold").setFontSize(14).setFontColor("#d32f2f");
  sheet.getRange(startRow, 1, 1, 5).setBackground("#fce8e6").setBorder(true, true, true, true, true, true);
  
  // Căn lề tiền và số lượng
  sheet.getRange(4, 3, sheet.getMaxRows(), 2).setHorizontalAlignment("center");
}
