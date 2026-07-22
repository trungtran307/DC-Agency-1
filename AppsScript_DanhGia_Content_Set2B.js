/**
 * Google Apps Script - TỰ ĐỘNG TẠO PHIẾU ĐÁNH GIÁ PHỎNG VẤN CONTENT CREATOR (SET 2B - ĐỘ KHÓ CAO)
 * Dành cho Level: Senior / Team Lead / Content Manager
 * Đơn vị: ĐẤT CẢNG AGENCY
 */

function createContentEvaluationSheet_Set2B() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Đánh giá Content (Set 2B Khó)";
  
  var baseName = sheetName;
  var counter = 1;
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  
  sheet = ss.insertSheet(sheetName);
  
  // Xóa định dạng cũ nếu có
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  wholeSheet.setBackground("white");
  
  // Header chính
  sheet.getRange("A1:G2").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("PHIẾU ĐÁNH GIÁ PHỎNG VẤN CONTENT CREATOR - SET 2B (ĐỘ KHÓ CAO)\n(ĐẤT CẢNG AGENCY)");
  titleCell.setFontWeight("bold");
  titleCell.setFontSize(15);
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  titleCell.setBackground("#7f1d1d"); // Red 900 cho độ khó cao
  titleCell.setFontColor("#f8fafc");
  
  // Thông tin cơ bản
  sheet.getRange("A4:B4").merge().setValue("Tên Ứng viên (Level Senior):").setFontWeight("bold").setHorizontalAlignment("right");
  sheet.getRange("A5:B5").merge().setValue("Người phỏng vấn:").setFontWeight("bold").setHorizontalAlignment("right");
  sheet.getRange("A6:B6").merge().setValue("Ngày thực hiện:").setFontWeight("bold").setHorizontalAlignment("right");
  
  sheet.getRange("C4:E4").merge().setBorder(false, false, true, false, false, false, "black", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange("C5:E5").merge().setBorder(false, false, true, false, false, false, "black", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange("C6:E6").merge().setBorder(false, false, true, false, false, false, "black", SpreadsheetApp.BorderStyle.SOLID);
  
  // Cột header
  var headers = [
    "STT", 
    "Nội dung câu hỏi Chiến lược & Xử lý tình huống", 
    "Trọng số", 
    "Gợi ý đánh giá (1 - 3 - 5)", 
    "Điểm\n(1-5)", 
    "Kết quả", 
    "Ghi chú nhanh"
  ];
  
  var headerRange = sheet.getRange(8, 1, 1, 7);
  headerRange.setValues([headers]);
  headerRange.setBackground("#450a0a"); // Red 950
  headerRange.setFontColor("white");
  headerRange.setFontWeight("bold");
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  headerRange.setWrap(true);
  sheet.setRowHeight(8, 45);
  
  var currentRow = 9;
  
  function addSectionHeader(title) {
    sheet.getRange(currentRow, 1, 1, 7).merge();
    var range = sheet.getRange(currentRow, 1);
    range.setValue(title);
    range.setBackground("#fee2e2"); // Red 100
    range.setFontColor("#7f1d1d");
    range.setFontWeight("bold");
    range.setFontSize(11);
    range.setVerticalAlignment("middle");
    sheet.setRowHeight(currentRow, 35);
    currentRow++;
  }
  
  // Cấu trúc Data: [STT, Câu hỏi, Trọng số, Gợi ý]
  var p1 = [
    [1, "Một nhân sự trong team bạn rất sáng tạo nhưng thường xuyên vô kỷ luật, đi muộn và phá vỡ quy trình của Đất Cảng Agency. Với vai trò Lead, bạn xử lý thế nào?", 0.05, "1: Làm ngơ vì nể\n3: Kỷ luật cứng nhắc\n5: Cân bằng nghệ thuật quản lý, tìm hiểu nguyên nhân, đặt ra giới hạn (Boundary)"],
    [2, "Nếu bạn nộp một kế hoạch Content và bị Giám đốc chê là 'Tầm nhìn hạn hẹp, chưa xứng tầm Account lớn', phản ứng và bước đi tiếp theo của bạn là gì?", 0.07, "1: Tự ái/Bỏ cuộc\n3: Sửa mò mẫm\n5: Xin Feedback cụ thể về Big Idea, Benchmark lại các thương hiệu Top tier"],
    [3, "Bạn đánh giá thế nào về tư duy 'Done is better than perfect' (Hoàn thành hơn hoàn hảo) trong ngành Agency với khối lượng công việc khổng lồ?", 0.08, "1: Đòi hỏi hoàn hảo\n3: Làm cho có\n5: Hiểu cách linh hoạt: Tập trung độ hoàn thiện cao ở Core Content, làm nhanh gọn ở Daily Content"]
  ];
  
  var p2 = [
    [4, "Nhận được brief cho một sản phẩm mới toanh chưa ai biết (Ví dụ: Thiết bị theo dõi giấc ngủ cho chó mèo), chiến lược Educate thị trường của bạn là gì?", 0.10, "1: Quảng cáo tính năng\n3: Nội dung hài hước\n5: Đánh vào Pain point chủ nuôi, dùng số liệu y khoa, KOL review & Case study"],
    [5, "Làm cách nào để liên kết KPIs của team Content (Reach, Engagement) với mục tiêu kinh doanh cuối cùng của khách hàng (Revenue, Market Share)?", 0.10, "1: Không liên quan nhau\n3: Đoán mò\n5: Thiết lập Content Phễu rõ ràng, theo dõi tỷ lệ chuyển đổi (CTR) từ bài viết đến Landing page"],
    [6, "Khi phân bổ ngân sách cho một chiến dịch, bạn sẽ chia tỷ lệ (Budget Allocation) thế nào giữa Content Sản xuất (Production) và Phân phối (Seeding/Ads)?", 0.05, "1: 100% vào Sản xuất\n3: 50/50\n5: Phân bổ linh hoạt theo mục tiêu (VD: 30% Sản xuất - 70% Phân phối để tối ưu Reach cho chiến dịch Mass)"]
  ];
  
  var p3 = [
    [7, "Khác biệt giữa 'Content Pillar' và 'Content Angle'. Làm sao để đào sâu 10 Angle khác nhau từ 1 Pillar?", 0.10, "1: Lẫn lộn khái niệm\n3: Hiểu sơ bộ\n5: Đưa ra ví dụ: Đổi góc nhìn (Người dùng, Chuyên gia, Kẻ thù SP) từ 1 Pillar tính năng"],
    [8, "Phân tích cách thiết lập 'Customer Journey' thông qua chuỗi bài viết từ lúc Nhận biết (Awareness) đến Tái mua (Advocacy).", 0.10, "1: Chỉ viết bài bán\n3: Biết sơ qua phễu\n5: Vẽ bản đồ điểm chạm (Touchpoint), đưa ra format Content phù hợp từng giai đoạn"],
    [9, "Sự khác biệt lớn nhất giữa viết kịch bản TVC quảng cáo truyền thống (TV) và kịch bản Viral Video trên TikTok là gì?", 0.05, "1: Khác nhau độ dài\n3: Khác nhau thiết bị\n5: TVC đi từ Đẹp-Chuyên nghiệp. TikTok đi từ Hook sốc-Gần gũi-Tính chân thật (Raw)"]
  ];
  
  var p4 = [
    [10, "Đối thủ cạnh tranh tung tin đồn thất thiệt (Seeding bẩn) làm ảnh hưởng uy tín khách hàng của Đất Cảng Agency. Chiến lược phản đòn bằng Content?", 0.08, "1: Chửi lại đối thủ\n3: Xóa bài\n5: Dùng 'Fact-checking', kêu gọi UGC bảo vệ, ra Content khẳng định chất lượng ngầm"],
    [11, "Khách B2B đột ngột yêu cầu team ra được 100 Qualified Leads trong vòng 2 tuần chỉ bằng Organic Content. Bạn xử lý yêu cầu phi lý này ra sao?", 0.07, "1: Tranh cãi tay đôi\n3: Ép team spam\n5: Đàm phán dùng Lead Magnet (Ebook/Webinar) giá trị cao đẩy vào Group chuyên ngành"],
    [12, "Pitching: Khách hàng so sánh báo giá Content của Đất Cảng Agency cao gấp đôi một Freelancer và yêu cầu giải thích. Bạn thuyết phục thế nào?", 0.05, "1: Chê bai Freelancer\n3: Kể lể chi phí\n5: Bán 'Cam kết KPI', quy trình chống rủi ro, và Tư duy chiến lược tổng thể"],
    [13, "Bạn vừa tung ra chiến dịch Content lớn nhưng chỉ 3 ngày sau, thuật toán đổi khiến Reach tự nhiên giảm còn 10%. Tối ưu lại thế nào?", 0.10, "1: Đổ lỗi thuật toán\n3: Mua Like ảo\n5: Phân tích nhanh format đang được ưu tiên, bẻ lái nội dung sang định dạng mới ngay lập tức"]
  ];
  
  function renderSection(rows) {
    for (var i = 0; i < rows.length; i++) {
      var r = currentRow;
      var q = rows[i];
      sheet.getRange(r, 1).setValue(q[0]).setHorizontalAlignment("center").setVerticalAlignment("middle").setFontWeight("bold");
      sheet.getRange(r, 2).setValue(q[1]).setWrap(true).setVerticalAlignment("middle");
      sheet.getRange(r, 3).setValue(q[2]).setNumberFormat("0.00").setHorizontalAlignment("center").setVerticalAlignment("middle").setFontWeight("bold").setFontColor("#059669");
      sheet.getRange(r, 4).setValue(q[3]).setWrap(true).setVerticalAlignment("middle").setFontSize(9).setFontColor("#475569");
      
      // Cột Điểm
      sheet.getRange(r, 5).setBackground("#f8fafc").setHorizontalAlignment("center").setVerticalAlignment("middle").setFontWeight("bold");
      
      // Công thức Kết quả
      sheet.getRange(r, 6).setFormula("=E" + r + "*C" + r).setNumberFormat("0.00").setHorizontalAlignment("center").setVerticalAlignment("middle").setFontWeight("bold");
      
      // Ghi chú
      sheet.getRange(r, 7).setWrap(true).setVerticalAlignment("top");
      
      currentRow++;
    }
  }
  
  addSectionHeader("▶ PHẦN 1: KHỞI ĐỘNG & VĂN HÓA (Culture Fit) - Năng lực Lãnh đạo & Áp lực");
  renderSection(p1);
  
  addSectionHeader("▶ PHẦN 2: TƯ DUY CHIẾN LƯỢC & GIẢI QUYẾT VẤN ĐỀ");
  renderSection(p2);
  
  addSectionHeader("▶ PHẦN 3: KỸ NĂNG CHUYÊN MÔN SÂU (Hard Skills)");
  renderSection(p3);
  
  addSectionHeader("▶ PHẦN 4: XỬ LÝ TÌNH HUỐNG THỰC CHIẾN (Case Study)");
  renderSection(p4);
  
  // Định dạng lại border cho toàn bộ bảng
  var totalDataRows = currentRow - 8;
  sheet.getRange(8, 1, totalDataRows, 7).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  // Dòng Tổng Điểm
  var totalRow = currentRow;
  sheet.getRange(totalRow, 3, 1, 3).merge().setValue("TỔNG ĐIỂM (Tối đa 5.0):")
       .setFontWeight("bold").setHorizontalAlignment("right").setVerticalAlignment("middle");
       
  sheet.getRange(totalRow, 6).setFormula("=SUM(F9:F" + (totalRow - 1) + ")")
       .setFontWeight("bold").setNumberFormat("0.00").setHorizontalAlignment("center").setVerticalAlignment("middle")
       .setBackground("#dcfce7").setFontColor("#166534").setFontSize(12);
       
  // Dòng Xếp loại
  var rankRow = totalRow + 1;
  sheet.getRange(rankRow, 3, 1, 3).merge().setValue("XẾP LOẠI ỨNG VIÊN (SENIOR LEVEL):")
       .setFontWeight("bold").setHorizontalAlignment("right").setVerticalAlignment("middle");
       
  // Dùng Custom Function để tính rank siêu khó
  var formulaRank = '=XEPLOAI_SENIOR(F' + totalRow + ')';
  
  sheet.getRange(rankRow, 6).setFormula(formulaRank)
       .setFontWeight("bold").setHorizontalAlignment("center").setVerticalAlignment("middle")
       .setBackground("#fee2e2").setFontColor("#991b1b").setFontSize(11);
       
  sheet.getRange(totalRow, 1, 2, 7).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  // Resize column widths
  sheet.setColumnWidth(1, 40);  // STT
  sheet.setColumnWidth(2, 350); // Nội dung câu hỏi
  sheet.setColumnWidth(3, 70);  // Trọng số
  sheet.setColumnWidth(4, 250); // Gợi ý đánh giá
  sheet.setColumnWidth(5, 60);  // Điểm
  sheet.setColumnWidth(6, 60);  // Kết quả
  sheet.setColumnWidth(7, 200); // Ghi chú
  
  // Cố định header
  sheet.setFrozenRows(8);
  
  // Data Validation
  var rule = SpreadsheetApp.newDataValidation()
    .requireNumberBetween(1, 5)
    .setAllowInvalid(false)
    .setHelpText('Vui lòng nhập điểm từ 1 đến 5')
    .build();
    
  for (var r = 9; r < currentRow; r++) {
    if (sheet.getRange(r, 1).getValue() !== "" && typeof sheet.getRange(r, 1).getValue() === "number") {
      sheet.getRange(r, 5).setDataValidation(rule);
    }
  }
  
  SpreadsheetApp.flush();
  Logger.log("Tạo Phiếu Đánh giá Content SET 2B (Hard) thành công!");
}

/**
 * Hàm tùy chỉnh để xếp loại ứng viên cấp quản lý.
 * 
 * @param {number} score Tổng điểm của ứng viên
 * @return {string} Xếp loại tương ứng
 * @customfunction
 */
function XEPLOAI_SENIOR(score) {
  if (score === "" || score === null || score === 0) return "";
  var numScore = parseFloat(score);
  if (isNaN(numScore)) return "";
  if (numScore < 3.0) return "Chưa đạt chuẩn Senior";
  if (numScore < 4.0) return "Mid-level";
  if (numScore < 4.5) return "Senior Content";
  return "Đất Cảng Agency Lead";
}
