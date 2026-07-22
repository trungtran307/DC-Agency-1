/**
 * Google Apps Script - TỰ ĐỘNG TẠO PHIẾU ĐÁNH GIÁ PHỎNG VẤN CONTENT CREATOR (SET B)
 * Thiết kế chuẩn chuyên nghiệp - Tối ưu giao diện UI/UX
 */

function createContentEvaluationSheet_SetB() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Đánh giá Phỏng vấn Content (Set B)";
  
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
  titleCell.setValue("PHIẾU ĐÁNH GIÁ PHỎNG VẤN CONTENT CREATOR - SET B\n(MARKETING AGENCY MODEL)");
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
  
  // Cấu trúc Data: [STT, Câu hỏi, Trọng số, Gợi ý]
  var p1 = [
    [1, "Theo bạn, ranh giới giữa việc 'học hỏi từ đối thủ' và 'đạo nhái (copy) ý tưởng' trong làm Content là gì?", 0.05, "1: Khái niệm mơ hồ\n3: Hiểu sự khác biệt\n5: Hiểu cách 'Remix' ý tưởng thành bản sắc riêng"],
    [2, "Nếu một đồng nghiệp (Ví dụ: Media hoặc Design) liên tục trễ deadline khiến bạn không thể đăng bài đúng hạn, bạn xử lý sao?", 0.08, "1: Cãi nhau/Đổ lỗi\n3: Báo cáo quản lý\n5: Chủ động follow-up, tìm hiểu nguyên nhân để phối hợp tốt hơn"],
    [3, "Bạn nghĩ sao về việc một Content Creator phải 'đa nhiệm': vừa lên ý tưởng, vừa viết kịch bản, vừa tự làm diễn viên quay TikTok?", 0.07, "1: Phàn nàn/Từ chối\n3: Chấp nhận làm\n5: Coi đây là lợi thế để hiểu sâu nền tảng Short-video"]
  ];
  
  var p2 = [
    [4, "Nếu khách hàng bán một sản phẩm vật lý cực kỳ nhàm chán (Ví dụ: Ống nhựa xây dựng), bạn sẽ dùng góc độ nào để làm nội dung hấp dẫn trên Social?", 0.10, "1: Chỉ đăng thông số\n3: Hài hước/Giải trí\n5: Gắn sản phẩm với câu chuyện đời sống, nỗi đau hoặc test độ bền"],
    [5, "Khi phân tích một chiến dịch truyền thông bị 'flop', bạn sẽ nhìn vào những chỉ số nào đầu tiên để tìm ra lỗi do nội dung?", 0.10, "1: Không biết phân tích\n3: Chỉ nhìn lượt Like\n5: Phân tích tỷ lệ xem hết (Retention), CTR và chất lượng bình luận"],
    [6, "Bạn đánh giá thế nào về tầm quan trọng của việc nghiên cứu đối thủ cạnh tranh trước khi lên kế hoạch Content?", 0.05, "1: Không quan tâm\n3: Biết để làm khác đi\n5: Phân tích được Gap (khoảng trống) nội dung đối thủ bỏ sót"]
  ];
  
  var p3 = [
    [7, "Giải thích sự khác biệt trong cách đặt Tiêu đề (Headline/Hook) trên YouTube so với bài đăng Facebook?", 0.10, "1: Giống hệt nhau\n3: Độ dài ngắn khác nhau\n5: YouTube tập trung Search intent + Tò mò, FB tập trung cảm xúc"],
    [8, "Bạn sử dụng công thức AIDA hoặc PAS trong việc viết nội dung chốt sale như thế nào? Cho một ví dụ ngắn.", 0.10, "1: Không biết công thức\n3: Nhớ lý thuyết\n5: Áp dụng mượt mà vào một tình huống cụ thể (Ví dụ bán bảo hiểm)"],
    [9, "Làm thế nào để duy trì tần suất đăng bài dày đặc (3 bài/ngày) cho 1 nhãn hàng mà chất lượng vẫn đồng đều, không bị 'rác' kênh?", 0.05, "1: Re-up bài cũ\n3: Dùng ChatGPT spam\n5: Lập Content Pillar, phân bổ Hero/Hub/Hygiene content rõ ràng"]
  ];
  
  var p4 = [
    [10, "Video TikTok do bạn viết bất ngờ Viral nhưng lại nhận về rất nhiều bình luận tiêu cực (chửi bới). Bạn tư vấn khách hàng xử lý thế nào?", 0.08, "1: Xóa bài/Xóa cmt\n3: Đăng bài xin lỗi\n5: Tận dụng luồng tranh luận (Controversy) để tăng view, xử lý khéo léo"],
    [11, "Khách hàng muốn duyệt từng câu chữ và sửa tới sửa lui 5 lần khiến dự án bị chậm tiến độ 1 tuần. Khắc phục thế nào?", 0.07, "1: Bực tức/Cãi khách\n3: Báo cho Account\n5: Phân tích lý do gốc rễ khách không ưng, chốt lại Moodboard"],
    [12, "Bài PR bị Ban biên tập báo trả về vì 'quảng cáo quá lộ liễu', nhưng khách bắt ép phải giữ nguyên tên thương hiệu 5 lần. Bạn làm gì?", 0.05, "1: Trả lại cho Account\n3: Bỏ bớt tên tự ý\n5: Thuyết phục khách bằng quy định của Báo, đề xuất chèn ảnh có logo"],
    [13, "Bạn đề xuất một ý tưởng cực kỳ đột phá, nhưng Giám đốc lại gạt đi và nói: 'An toàn là trên hết, làm giống đối thủ đi'. Bạn sẽ làm gì?", 0.10, "1: Thất vọng/Bỏ cuộc\n3: Làm theo chống đối\n5: Xin ngân sách nhỏ test A/B để dùng Data chứng minh ý tưởng"]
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
       
  sheet.getRange(totalRow, 6).setFormula("=SUM(F9:F" + (totalRow - 1) + ")")
       .setFontWeight("bold").setNumberFormat("0.00").setHorizontalAlignment("center").setVerticalAlignment("middle")
       .setBackground("#dcfce7").setFontColor("#166534").setFontSize(12);
       
  // Dòng Xếp loại
  var rankRow = totalRow + 1;
  sheet.getRange(rankRow, 3, 1, 3).merge().setValue("XẾP LOẠI ỨNG VIÊN:")
       .setFontWeight("bold").setHorizontalAlignment("right").setVerticalAlignment("middle");
       
  // Dùng Custom Function để tránh 100% lỗi Locale Google Sheets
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
    
  for (var r = 9; r < currentRow; r++) {
    if (sheet.getRange(r, 1).getValue() !== "" && typeof sheet.getRange(r, 1).getValue() === "number") {
      sheet.getRange(r, 5).setDataValidation(rule);
    }
  }
  
  SpreadsheetApp.flush();
  Logger.log("Tạo Phiếu Đánh giá Content SET B thành công!");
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
