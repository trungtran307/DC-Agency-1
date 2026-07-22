/**
 * Google Apps Script - TỰ ĐỘNG TẠO PHIẾU ĐÁNH GIÁ PHỎNG VẤN CONTENT CREATOR
 * Thiết kế chuẩn chuyên nghiệp - Tối ưu giao diện UI/UX
 */

function createContentEvaluationSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Đánh giá Phỏng vấn Content";
  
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
  titleCell.setValue("PHIẾU ĐÁNH GIÁ PHỎNG VẤN CONTENT CREATOR\n(MARKETING AGENCY MODEL)");
  titleCell.setFontWeight("bold");
  titleCell.setFontSize(15);
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  titleCell.setBackground("#1e293b"); // Slate 800
  titleCell.setFontColor("#f8fafc");
  
  // Thông tin cơ bản
  sheet.getRange("A4:B4").merge().setValue("Tên Ứng viên:").setFontWeight("bold").setHorizontalAlignment("right");
  sheet.getRange("A5:B5").merge().setValue("Người phỏng vấn:").setFontWeight("bold").setHorizontalAlignment("right");
  sheet.getRange("A6:B6").merge().setValue("Ngày thực hiện:").setFontWeight("bold").setHorizontalAlignment("right");
  
  sheet.getRange("C4:E4").merge().setBorder(false, false, true, false, false, false, "black", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange("C5:E5").merge().setBorder(false, false, true, false, false, false, "black", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange("C6:E6").merge().setBorder(false, false, true, false, false, false, "black", SpreadsheetApp.BorderStyle.SOLID);
  
  // Cột header
  var headers = [
    "STT", 
    "Nội dung câu hỏi & Tình huống (Đọc trực tiếp)", 
    "Trọng số", 
    "Gợi ý đánh giá (1 - 3 - 5)", 
    "Điểm\n(1-5)", 
    "Kết quả", 
    "Ghi chú nhanh"
  ];
  
  var headerRange = sheet.getRange(8, 1, 1, 7);
  headerRange.setValues([headers]);
  headerRange.setBackground("#334155"); 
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
    range.setBackground("#f1f5f9"); // Slate 100
    range.setFontColor("#0f172a");
    range.setFontWeight("bold");
    range.setFontSize(11);
    range.setVerticalAlignment("middle");
    sheet.setRowHeight(currentRow, 35);
    currentRow++;
  }
  
  var dataRowsStartRow = currentRow; // For border calculation
  
  // Cấu trúc Data: [STT, Câu hỏi, Trọng số, Gợi ý]
  var p1 = [
    [1, "Bạn thường cập nhật trend TikTok, Facebook từ nguồn nào? Làm sao để biết trend nào phù hợp để áp dụng cho thương hiệu khách hàng?", 0.05, "1: Bắt trend bất chấp\n3: Biết cập nhật\n5: Chọn lọc trend theo tính cách thương hiệu"],
    [2, "Môi trường Agency yêu cầu bạn viết cho 3-4 nhãn hàng (ngành khác nhau) mỗi ngày. Bạn quản lý thời gian và 'chuyển đổi luồng suy nghĩ' thế nào?", 0.07, "1: Dễ bị rối\n3: Cố gắng làm\n5: Sắp xếp Time-blocking, có nghi thức chuyển đổi"],
    [3, "Bạn đánh giá tiêu chí nào là quan trọng nhất để tạo nên sự thành công của một Content Creator tại Agency?", 0.05, "1: Viết hay bay bổng\n3: Sáng tạo\n5: Khả năng thích nghi, chịu áp lực, giải quyết vấn đề"]
  ];
  
  var p2 = [
    [4, "Hãy lấy ví dụ về 1 sản phẩm. Bạn sẽ thay đổi Văn phong (Brand Voice) thế nào khi viết cho tệp Gen Z trên TikTok vs tệp trung niên trên Facebook?", 0.08, "1: Giống nhau\n3: Thay đổi đại từ cơ bản\n5: Hiểu insight và thay đổi góc tiếp cận/ngôn từ"],
    [5, "Khi viết nội dung chạy Quảng cáo (Ad copy), yếu tố nào quan trọng nhất để tăng tỷ lệ chuyển đổi? Bạn dùng kỹ thuật gì ở 3 dòng đầu?", 0.10, "1: Viết miên man\n3: Đủ thông tin\n5: Bám sát Pain point/Hook mạnh mẽ, CTA rõ ràng"],
    [6, "Theo bạn, viết bài PR báo chí và viết bài Social Media khác nhau lớn nhất ở điểm nào?", 0.05, "1: Không phân biệt được\n3: Hiểu độ dài ngắn\n5: Phân tích được văn phong khách quan vs tương tác MXH"]
  ];
  
  var p3 = [
    [7, "Cấu trúc của một kịch bản Video ngắn (TikTok/Reels) hiệu quả là gì? Làm thế nào để giữ chân người xem trong 3 giây đầu tiên?", 0.08, "1: Không rõ cấu trúc\n3: Cấu trúc cơ bản\n5: Hiểu thuật toán 3s Hook, Body, Call to Action"],
    [8, "Khi truyền đạt ý tưởng (Brief) cho Designer hoặc Media quay dựng, bạn làm thế nào để họ hiểu đúng 100% ý đồ kịch bản của bạn?", 0.07, "1: Chỉ gửi text\n3: Có trao đổi\n5: Có Moodboard/Reference trực quan & chi tiết"],
    [9, "Bạn có sử dụng công cụ AI (ChatGPT, Claude...) để hỗ trợ công việc không? Bạn dùng nó ở khâu nào để tối ưu năng suất?", 0.05, "1: Phụ thuộc 100%\n3: Dùng để viết\n5: Dùng để Brainstorm idea, dàn ý, tối ưu từ khóa"]
  ];
  
  var p4 = [
    [10, "Khách hàng chê kịch bản của bạn 'chưa hay' nhưng không nói rõ lý do. Phản ứng và cách xử lý của bạn là gì?", 0.08, "1: Tự ái/Sửa bừa\n3: Hỏi lại chung chung\n5: Khai thác lại mục tiêu, đưa Option để KH chọn"],
    [11, "Nếu bạn phụ trách nội dung cho 1 Fanpage suốt 6 tháng và cạn kiệt ý tưởng. Bạn sẽ làm gì để làm mới nội dung cho tháng thứ 7?", 0.07, "1: Bí bách/Bỏ cuộc\n3: Xào bài\n5: Nghiên cứu Insight mới, đổi góc nhìn, tham khảo đối thủ"],
    [12, "Đang giám sát buổi quay, bạn phát hiện góc quay của Media đi lệch hoàn toàn so với kịch bản. Bạn xử lý thế nào?", 0.08, "1: Mặc kệ Media\n3: Báo quản lý\n5: Thảo luận ngay tại set quay, bảo vệ ý đồ kịch bản"],
    [13, "Đang là 4h chiều, khách hàng VIP yêu cầu 1 bài post Flash Sale phải lên ngay lúc 6h tối, trong khi bạn đang ngập việc. Xử lý sao?", 0.10, "1: Hoảng loạn/Từ chối\n3: Bỏ dở việc khác\n5: Đàm phán mức độ ưu tiên, nhờ hỗ trợ, dùng form có sẵn"]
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
  
  addSectionHeader("▶ PHẦN 1: KHỞI ĐỘNG & ĐỘ PHÙ HỢP VĂN HÓA (Culture Fit)");
  renderSection(p1);
  
  addSectionHeader("▶ PHẦN 2: TƯ DUY MARKETING & GIẢI QUYẾT VẤN ĐỀ (Logical Thinking)");
  renderSection(p2);
  
  addSectionHeader("▶ PHẦN 3: KỸ NĂNG CHUYÊN MÔN (Hard Skills)");
  renderSection(p3);
  
  addSectionHeader("▶ PHẦN 4: XỬ LÝ TÌNH HUỐNG (Case Study & Scenario)");
  renderSection(p4);
  
  // Định dạng lại border cho toàn bộ bảng
  var totalDataRows = currentRow - 8;
  sheet.getRange(8, 1, totalDataRows, 7).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  // Dòng Tổng Điểm
  var totalRow = currentRow;
  sheet.getRange(totalRow, 3, 1, 3).merge().setValue("TỔNG ĐIỂM (Tối đa 5.0):")
       .setFontWeight("bold").setHorizontalAlignment("right").setVerticalAlignment("middle");
       
  // Tính tổng kết quả - bỏ qua các dòng tiêu đề bằng hàm SUMIF hoặc cộng dồn thủ công.
  // Do F cột chỉ chứa số tại các dòng câu hỏi, SUM(F9:Fxx) vẫn an toàn (chữ sẽ bị bỏ qua).
  sheet.getRange(totalRow, 6).setFormula("=SUM(F9:F" + (totalRow - 1) + ")")
       .setFontWeight("bold").setNumberFormat("0.00").setHorizontalAlignment("center").setVerticalAlignment("middle")
       .setBackground("#dcfce7").setFontColor("#166534").setFontSize(12);
       
  // Dòng Xếp loại
  var rankRow = totalRow + 1;
  sheet.getRange(rankRow, 3, 1, 3).merge().setValue("XẾP LOẠI ỨNG VIÊN:")
       .setFontWeight("bold").setHorizontalAlignment("right").setVerticalAlignment("middle");
       
  // KHẮC PHỤC LỖI CÚ PHÁP TRIỆT ĐỂ:
  // Thay vì dùng hàm IF lồng nhau dễ bị lỗi do xung đột Locale (dấu phẩy/dấu chấm phẩy),
  // Ta sẽ gọi trực tiếp một Custom Function (Hàm tự định nghĩa) tên là XEPLOAI() đã được viết sẵn bên dưới.
  var formulaRank = '=XEPLOAI(F' + totalRow + ')';
  
  sheet.getRange(rankRow, 6).setFormula(formulaRank)
       .setFontWeight("bold").setHorizontalAlignment("center").setVerticalAlignment("middle")
       .setBackground("#fef3c7").setFontColor("#92400e").setFontSize(11);
       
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
    
  // Áp dụng validation cho các hàng chứa câu hỏi (Bỏ qua hàng Section Header)
  for (var r = 9; r < currentRow; r++) {
    if (sheet.getRange(r, 1).getValue() !== "" && typeof sheet.getRange(r, 1).getValue() === "number") {
      sheet.getRange(r, 5).setDataValidation(rule);
    }
  }
  
  SpreadsheetApp.flush();
  Logger.log("Tạo Phiếu Đánh giá Content v2 thành công!");
}

/**
 * Hàm tùy chỉnh để xếp loại ứng viên.
 * Tránh hoàn toàn lỗi phân tích cú pháp của Google Sheets.
 * 
 * @param {number} score Tổng điểm của ứng viên
 * @return {string} Xếp loại tương ứng
 * @customfunction
 */
function XEPLOAI(score) {
  if (score === "" || score === null || score === 0) return "";
  
  var numScore = parseFloat(score);
  if (isNaN(numScore)) return "";
  
  if (numScore < 2.5) return "Không đạt";
  if (numScore < 3.5) return "Junior";
  if (numScore < 4.2) return "Mid-level";
  return "Senior";
}
