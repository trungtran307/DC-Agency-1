function createBaoCaoThiTruongSolarSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Báo Cáo TT Solar";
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
    ["BÁO CÁO TỔNG QUAN THỊ TRƯỜNG ĐIỆN NĂNG LƯỢNG MẶT TRỜI VIỆT NAM (2025)", "", ""],
    ["Khách hàng/Dự án:", "DC Construction", ""],
    ["Nguồn dữ liệu tham khảo:", "XBSolar, ArtSolar, Cập nhật chính sách mới nhất (NĐ 135, NĐ 57 DPPA).", ""],
    ["", "", ""],
    ["1. BỐI CẢNH PHÁP LÝ & CÚ HÍCH THỊ TRƯỜNG NĂM 2025 (MARKET DRIVERS)", "", ""],
    ["", "Nghị định 135/2024/NĐ-CP (Điện mái nhà tự tiêu thụ)", "Cho phép bán lại lượng điện dư thừa lên lưới quốc gia (không quá 20% công suất). Miễn giấy phép hoạt động điện lực cho hệ thống dưới 100kWp."],
    ["", "Nghị định 57/2025/NĐ-CP (Cơ chế DPPA)", "Cho phép nhà máy lớn mua điện trực tiếp từ các nhà phát triển năng lượng tái tạo (không bắt buộc qua EVN), tạo làn sóng đầu tư khổng lồ từ FDI."],
    ["", "", ""],
    ["2. XU HƯỚNG CÔNG NGHỆ & ĐẦU TƯ NỔI BẬT 2025 (KEY TRENDS)", "", ""],
    ["", "Pin hiệu suất cao N-Type & HJT", "Thị trường chuyển dịch mạnh sang dòng pin N-Type (TOPCon, HJT) với hiệu suất trên 23-25%, loại bỏ dần công nghệ P-Type/PERC cũ."],
    ["", "Lưu trữ năng lượng (BESS)", "Hệ thống điện mặt trời cao cấp (Hybrid) đi kèm pin lưu trữ Lithium-ion đang trở thành tiêu chuẩn bắt buộc để đảm bảo an ninh năng lượng vào buổi tối."],
    ["", "Chuyển đổi xanh (ESG) & Chứng chỉ Carbon", "Doanh nghiệp FDI, xuất khẩu buộc phải lắp điện mặt trời để lấy 'Chứng chỉ Xanh', đáp ứng chuẩn của thị trường EU/Mỹ."],
    ["", "", ""],
    ["3. THÁCH THỨC ĐỐI VỚI DOANH NGHIỆP TRONG NGÀNH (CHALLENGES)", "", ""],
    ["", "Cạnh tranh giá thi công (EPC)", "Nhiều nhà thầu 'tay ngang' phá giá, dẫn đến hệ lụy thi công kém chất lượng, nguy cơ cháy nổ cao và rủi ro bảo hành dài hạn."],
    ["", "Biến động giá thiết bị", "Rủi ro từ các chính sách thuế chống bán phá giá của Mỹ/Châu Âu lên các chuỗi cung ứng sản xuất tại Châu Á."],
    ["", "Thủ tục đấu nối lưới", "Hạ tầng lưới điện cục bộ tại một số khu vực quá tải, gây khó khăn trong xin thỏa thuận đấu nối cho dự án quy mô lớn."],
    ["", "", ""],
    ["4. CƠ HỘI CHIẾN LƯỢC CHO DC CONSTRUCTION (OPPORTUNITIES)", "", ""],
    ["", "Điểm chạm giá trị: Tổng thầu EPC Năng lượng Xanh", "Thay vì cạnh tranh bán lẻ thiết bị, DC Construction nên định vị là nhà tư vấn thiết kế và thi công giải pháp chuẩn ESG ngay từ khâu bản vẽ ban đầu."],
    ["", "Nên triển khai Gói 'Nhà máy Xanh Zero-Carbon'", "DC Construction nên chủ động chào gói thầu xây dựng nhà xưởng kết hợp hệ thống Điện mặt trời áp mái. CĐT có xưởng mới + Chứng chỉ Xanh để xuất khẩu."],
    ["", "Nên phát triển Gói 'Biệt thự Tự chủ Năng lượng'", "DC Construction nên tích hợp thiết kế hệ thống Solar Hybrid (có lưu trữ) thành điểm nhấn kiến trúc cho biệt thự cao cấp (mái che gara, sân thượng)."],
    ["", "Nên áp dụng Mô hình ESCO (Đầu tư 0 đồng)", "DC Construction nên hợp tác với các quỹ đầu tư tài chính để lắp đặt miễn phí cho nhà máy, qua đó nhận thầu thi công EPC và bảo trì (O&M) dài hạn."]
  ];
  
  sheet.getRange(1, 1, data.length, 3).setValues(data);
  
  // Định dạng Header Chính
  sheet.getRange("A1:C1").merge().setBackground("#15803d").setFontColor("white").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet.setRowHeight(1, 40);
  
  // Định dạng Tiêu đề phụ
  sheet.getRange("A2:C3").setBackground("#f0fdf4").setFontStyle("italic");
  sheet.getRange("A2:A3").setFontWeight("bold");
  
  // Định dạng các Mục Lớn
  var headingRows = [5, 9, 14, 19];
  headingRows.forEach(function(row) {
    sheet.getRange(row, 1, 1, 3).merge().setBackground("#059669").setFontColor("white").setFontWeight("bold").setFontSize(12).setVerticalAlignment("middle");
    sheet.setRowHeight(row, 30);
  });
  
  // Định dạng các Mục Nhỏ
  var subHeadingRanges = ["B6:B7", "B10:B12", "B15:B17", "B20:B23"];
  subHeadingRanges.forEach(function(range) {
    sheet.getRange(range).setFontWeight("bold").setBackground("#dcfce7").setVerticalAlignment("middle").setWrap(true);
  });
  
  // Định dạng Nội dung
  var contentRanges = ["C6:C7", "C10:C12", "C15:C17", "C20:C23"];
  contentRanges.forEach(function(range) {
    sheet.getRange(range).setVerticalAlignment("middle").setWrap(true);
  });
  
  // Đóng viền (Borders) cho khu vực có dữ liệu
  var dataRanges = ["B6:C7", "B10:C12", "B15:C17", "B20:C23"];
  dataRanges.forEach(function(range) {
    sheet.getRange(range).setBorder(true, true, true, true, true, true, "black", SpreadsheetApp.BorderStyle.SOLID);
  });
  
  // Đóng băng dòng header
  sheet.setFrozenRows(1);
  
  // Đổi Font
  sheet.getRange("A1:C23").setFontFamily("Arial");
  
  Logger.log("Đã tạo thành công Báo Cáo TT Solar!");
}
