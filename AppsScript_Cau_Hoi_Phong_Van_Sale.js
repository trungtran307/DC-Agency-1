/**
 * Google Apps Script - TỰ ĐỘNG TẠO PHIẾU ĐÁNH GIÁ PHỎNG VẤN SALES (NEWBIE)
 * Format chuẩn: 13 Câu Hỏi (Tính điểm tự động với trọng số & Validation chọn điểm)
 */

function createSalesEvaluationSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Đánh giá Phỏng vấn Sales";
  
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
  titleCell.setValue("PHIẾU ĐÁNH GIÁ PHỎNG VẤN SALES/ACCOUNT EXECUTIVE\n(DÀNH CHO ỨNG VIÊN CHƯA CÓ KINH NGHIỆM MARKETING)");
  titleCell.setFontWeight("bold");
  titleCell.setFontSize(14);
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
  headerRange.setBackground("#b91c1c"); // Đỏ Agency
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
  
  // Cấu trúc Data: [STT, Câu hỏi, Trọng số, Gợi ý] - Tổng Trọng số = 1.0 (100%)
  
  // PHẦN 1: 3 CÂU (0.20)
  var p1 = [
    [1, "Em hãy giới thiệu ngắn gọn về bản thân, nhưng không nhắc lại những gì đã viết trong CV nhé?", 0.05, "1: Lặp lại CV rập khuôn\n3: Nói rõ ràng, trôi chảy\n5: Ấn tượng, có điểm nhấn cá tính riêng"],
    [2, "Tại sao em lại chọn làm Sales thay vì một công việc văn phòng nhàn hạ, ổn định hơn?", 0.07, "1: Trả lời chung chung/Tạm thời\n3: Muốn giao tiếp, năng động\n5: Hiểu bản chất Sales cực nhọc nhưng thu nhập cao, muốn đột phá"],
    [3, "Mức thu nhập em kỳ vọng trong 6 tháng tới là bao nhiêu? Và em định sẽ dùng số tiền đó để làm gì?", 0.08, "1: Trả lời 'càng nhiều càng tốt', mơ hồ\n3: Đưa ra con số cụ thể\n5: Có con số tham vọng kèm kế hoạch tiêu tiền rõ ràng (có áp lực)"]
  ];
  
  // PHẦN 2: 3 CÂU (0.20)
  var p2 = [
    [4, "Em đã bao giờ bị từ chối phũ phàng hay mắng mỏ khi đang thuyết phục họ chưa? Cảm giác lúc đó và em làm gì tiếp theo?", 0.08, "1: Tự ái, đổ lỗi\n3: Buồn nhưng cho qua\n5: Bình thản coi đó là việc bình thường, tự rút kinh nghiệm"],
    [5, "Nếu Telesale cho 50 người, cả 50 người đều cúp máy hoặc chửi mắng em. Sáng hôm sau em sẽ mang tâm trạng gì đi làm?", 0.07, "1: Chán nản/Than vãn\n3: Cố gắng gọi tiếp như cái máy\n5: Tự xem lại kịch bản, xin nghe lại ghi âm của Best seller để sửa"],
    [6, "Giả sử em bị Sếp phê bình gay gắt trước mặt toàn công ty vì tháng này số quá thấp. Phản ứng và hành động tiếp theo của em là gì?", 0.05, "1: Cãi lại/Khóc lóc/Tự ái\n3: Im lặng chịu trận\n5: Nhận lỗi chuyên nghiệp, chủ động xin họp 1:1 để tìm giải pháp cải thiện"]
  ];
  
  // PHẦN 3: 3 CÂU (0.20)
  var p3 = [
    [7, "Anh yêu cầu trong 3 ngày em phải hiểu nguyên lý chạy Quảng cáo FB. Em sẽ bắt đầu học từ đâu và làm sao nhớ nhanh nhất?", 0.08, "1: Đợi người dạy\n3: Biết Search Google\n5: Lộ trình tự học rõ (Youtube, Mindmap, Hỏi đồng nghiệp giỏi)"],
    [8, "Theo em, tại sao một quán cafe mở ra ở vị trí rất đẹp, đồ uống ngon nhưng lại vắng khách?", 0.07, "1: Lỗi phong thủy\n3: Đoán được lý do giá/thái độ\n5: Đánh giá đa chiều (Nhân viên, Chỗ để xe, Marketing, Tệp khách)"],
    [9, "Khi đang tư vấn, khách hàng dùng một thuật ngữ Marketing mà em hoàn toàn không biết. Em sẽ xử lý thế nào để không bị mất điểm?", 0.05, "1: Chém gió bừa\n3: Im lặng lờ đi\n5: Khéo léo hỏi ngược lại ('Anh/chị giải thích thêm ý này...') hoặc xin check lại Technical Team"]
  ];
  
  // PHẦN 4: 4 CÂU (0.40)
  var p4 = [
    [10, "Khách bảo 'Anh bán hàng toàn nhờ quen biết, chả tin mấy cái Marketing lừa đảo'. Em nói gì để anh nghe tiếp?", 0.10, "1: Tranh cãi tay đôi\n3: Thuyết phục lý thuyết\n5: Đồng cảm trước ('Nhiều người cũng bị lừa...') rồi khơi gợi nỗi đau/cơ hội"],
    [11, "Đang bán một điện thoại y hệt đối thủ, sếp bắt em bán giá cao hơn 1 triệu. Em làm cách nào để khách hàng chịu mua?", 0.10, "1: Xin sếp giảm giá\n3: Khen sản phẩm\n5: Đẩy mạnh 'Giá trị gia tăng' (CSKH, Bảo hành, freeship, quà tặng tinh thần)"],
    [12, "Khách hàng đang chat rất mượt đột nhiên 'Seen' (đã xem) 3 ngày liền. Em sẽ làm gì tiếp theo để cứu Lead này?", 0.10, "1: Nhắn 'Anh ơi anh sao rồi'\n3: Im lặng bỏ qua\n5: Gửi thông tin giá trị mồi nhử mới (Feedback khách khác, voucher giới hạn...)"],
    [13, "Khách hứa 'Sáng mai 9h anh chuyển khoản'. Nhưng 9h sáng hôm sau gọi điện thì khách bấm tắt máy. Em làm gì?", 0.10, "1: Gọi dồn dập/Bực tức\n3: Đợi khách gọi lại\n5: Nhắn tin khéo léo thông cảm (chắc anh đang bận họp) và tạo độ khan hiếm để thúc đẩy"]
  ];
  
  function renderSection(rows) {
    for (var i = 0; i < rows.length; i++) {
      var r = currentRow;
      var q = rows[i];
      sheet.getRange(r, 1).setValue(q[0]).setHorizontalAlignment("center").setVerticalAlignment("middle").setFontWeight("bold");
      sheet.getRange(r, 2).setValue(q[1]).setWrap(true).setVerticalAlignment("middle");
      sheet.getRange(r, 3).setValue(q[2]).setNumberFormat("0%").setHorizontalAlignment("center").setVerticalAlignment("middle").setFontWeight("bold").setFontColor("#b91c1c");
      sheet.getRange(r, 4).setValue(q[3]).setWrap(true).setVerticalAlignment("middle").setFontSize(9).setFontColor("#475569");
      
      // Cột Điểm
      sheet.getRange(r, 5).setBackground("#fef2f2").setHorizontalAlignment("center").setVerticalAlignment("middle").setFontWeight("bold");
      
      // Công thức Kết quả
      sheet.getRange(r, 6).setFormula("=E" + r + "*C" + r).setNumberFormat("0.00").setHorizontalAlignment("center").setVerticalAlignment("middle").setFontWeight("bold");
      
      // Ghi chú
      sheet.getRange(r, 7).setWrap(true).setVerticalAlignment("top");
      
      currentRow++;
    }
  }
  
  addSectionHeader("▶ PHẦN 1: KHỞI ĐỘNG & KHAI THÁC ĐỘNG LỰC (Motivation) - 20%");
  renderSection(p1);
  
  addSectionHeader("▶ PHẦN 2: KIỂM TRA SỰ LÌ LỢM & SỨC CHỊU ĐỰNG (Resilience) - 20%");
  renderSection(p2);
  
  addSectionHeader("▶ PHẦN 3: TƯ DUY LOGIC & TỰ HỌC (Learnability) - 20%");
  renderSection(p3);
  
  addSectionHeader("▶ PHẦN 4: ROLE-PLAY XỬ LÝ TÌNH HUỐNG (Situational) - 40%");
  renderSection(p4);
  
  // Định dạng lại border cho toàn bộ bảng
  var totalDataRows = currentRow - 8;
  sheet.getRange(8, 1, totalDataRows, 7).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  // Dòng Tổng Điểm
  var totalRow = currentRow;
  sheet.getRange(totalRow, 3, 1, 3).merge().setValue("TỔNG ĐIỂM (Tối đa 5.0):")
       .setFontWeight("bold").setHorizontalAlignment("right").setVerticalAlignment("middle");
       
  // Tính tổng kết quả
  sheet.getRange(totalRow, 6).setFormula("=SUM(F9:F" + (totalRow - 1) + ")")
       .setFontWeight("bold").setNumberFormat("0.00").setHorizontalAlignment("center").setVerticalAlignment("middle")
       .setBackground("#dcfce7").setFontColor("#166534").setFontSize(12);
       
  // Dòng Xếp loại
  var rankRow = totalRow + 1;
  sheet.getRange(rankRow, 3, 1, 3).merge().setValue("XẾP LOẠI ỨNG VIÊN:")
       .setFontWeight("bold").setHorizontalAlignment("right").setVerticalAlignment("middle");
       
  var formulaRank = '=XEPLOAI_SALE(F' + totalRow + ')';
  
  sheet.getRange(rankRow, 6).setFormula(formulaRank)
       .setFontWeight("bold").setHorizontalAlignment("center").setVerticalAlignment("middle")
       .setBackground("#fef3c7").setFontColor("#92400e").setFontSize(11);
       
  sheet.getRange(totalRow, 1, 2, 7).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  // Resize column widths
  sheet.setColumnWidth(1, 40);  // STT
  sheet.setColumnWidth(2, 350); // Nội dung câu hỏi
  sheet.setColumnWidth(3, 80);  // Trọng số
  sheet.setColumnWidth(4, 250); // Gợi ý đánh giá
  sheet.setColumnWidth(5, 60);  // Điểm
  sheet.setColumnWidth(6, 60);  // Kết quả
  sheet.setColumnWidth(7, 200); // Ghi chú
  
  // Cố định header
  sheet.setFrozenRows(8);
  
  // Data Validation - Dropdown (Danh sách thả xuống)
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList([1, 2, 3, 4, 5], true)
    .setAllowInvalid(false)
    .setHelpText('Vui lòng chọn điểm từ 1 đến 5')
    .build();
    
  // Áp dụng validation cho các hàng chứa câu hỏi (Bỏ qua hàng Section Header)
  for (var r = 9; r < currentRow; r++) {
    if (sheet.getRange(r, 1).getValue() !== "" && typeof sheet.getRange(r, 1).getValue() === "number") {
      sheet.getRange(r, 5).setDataValidation(rule);
    }
  }
  
  SpreadsheetApp.flush();
}

/**
 * Hàm tùy chỉnh để xếp loại ứng viên Sales
 * @param {number} score Tổng điểm của ứng viên
 * @return {string} Xếp loại tương ứng
 * @customfunction
 */
function XEPLOAI_SALE(score) {
  if (score === "" || score === null || score === 0) return "";
  
  var numScore = parseFloat(score);
  if (isNaN(numScore)) return "";
  
  if (numScore < 2.5) return "ĐÈN ĐỎ (LOẠI)";
  if (numScore < 3.5) return "ĐÈN VÀNG (CÂN NHẮC)";
  if (numScore < 4.2) return "ĐÈN XANH (NÊN NHẬN)";
  return "XUẤT SẮC (CHỐT NGAY)";
}
