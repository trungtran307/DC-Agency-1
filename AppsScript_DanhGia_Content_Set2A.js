/**
 * Google Apps Script - TỰ ĐỘNG TẠO PHIẾU ĐÁNH GIÁ PHỎNG VẤN CONTENT CREATOR (SET 2A - ĐỘ KHÓ CAO)
 * Dành cho Level: Senior / Team Lead / Content Manager
 * Đơn vị: ĐẤT CẢNG AGENCY
 */

function createContentEvaluationSheet_Set2A() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Đánh giá Content (Set 2A Khó)";
  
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
  titleCell.setValue("PHIẾU ĐÁNH GIÁ PHỎNG VẤN CONTENT CREATOR - SET 2A (ĐỘ KHÓ CAO)\n(ĐẤT CẢNG AGENCY)");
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
    [1, "Ở vị trí Lead/Senior Content, làm sao bạn cân bằng giữa việc 'để nhân sự tự do sáng tạo' và 'đảm bảo bài viết đúng định hướng của brand'?", 0.05, "1: Quản lý vi mô\n3: Giao khoán hoàn toàn\n5: Cung cấp Brand Guideline rõ, check dàn ý thay vì sửa từng chữ"],
    [2, "Nếu khách hàng (Đất Cảng Agency) yêu cầu đổi hướng chiến dịch vào phút chót sau khi team đã làm content suốt 1 tuần, bạn xử lý nội bộ thế nào?", 0.07, "1: Gây hấn/Bất mãn\n3: Ép team làm mù quáng\n5: Ổn định tâm lý team, đàm phán mốc thời gian, phân bổ làm phần lõi"],
    [3, "Bạn định nghĩa thế nào về 'Sáng tạo mang lại hiệu suất' (Performance-driven Creativity) so với 'Sáng tạo bay bổng'?", 0.08, "1: Khái niệm mơ hồ\n3: Hiểu hiệu suất là ra số\n5: Nhấn mạnh sự kết nối giữa insight, text, visual đến tỷ lệ chuyển đổi"]
  ];
  
  var p2 = [
    [4, "Khi tiếp nhận một tệp khách hàng B2B cực kỳ khô khan và khó tiếp cận (Ví dụ: Kiểm toán, Công nghiệp nặng), chiến lược nội dung 3 tháng đầu là gì?", 0.10, "1: Đăng tin công ty\n3: Đăng kiến thức cơ bản\n5: Đánh mạnh Authority (Báo cáo ngành, Case study, CEO branding)"],
    [5, "Bạn đo lường ROI (Tỷ suất hoàn vốn) của một chiến dịch Content (không chạy ads trực tiếp) bằng những chỉ số cụ thể nào?", 0.10, "1: Dựa vào Like/Share\n3: Lượng tiếp cận tự nhiên\n5: Đo lường Organic Lead, CPA tổng, Retention Rate, Search Volume"],
    [6, "Làm thế nào để tận dụng User-Generated Content (Nội dung do người dùng tạo) kết hợp với nội dung của Agency để tối ưu ngân sách tối đa?", 0.05, "1: Không biết UGC\n3: Share lại bài KH\n5: Thiết kế mini-game, challenge, Seeding khéo léo để tạo virality"]
  ];
  
  var p3 = [
    [7, "Thuật toán phân phối của TikTok/Reels hiện tại ưu tiên điều gì nhất? Bạn sẽ xây dựng phễu nội dung (Content Funnel) trên nền tảng này thế nào?", 0.10, "1: Chỉ cần nhảy múa\n3: Quan tâm view\n5: Phân chia Top (Viral) - Middle (Giáo dục) - Bottom (Chốt sale/Live)"],
    [8, "Phân tích cấu trúc của một Landing Page chốt sale (Long-form) có tỷ lệ chuyển đổi cao. Đâu là điểm 'chí mạng' quyết định khách hàng mua?", 0.10, "1: Viết đầy đủ tính năng\n3: Copy paste web\n5: Bố cục PAS chặt chẽ, Social Proof mạnh, Offer khó chối từ, nhịp CTA"],
    [9, "Khi sử dụng AI (ChatGPT/Claude) để viết nội dung số lượng lớn, làm sao để giữ được 'Brand Voice' không bị văn phong công nghiệp?", 0.05, "1: Copy paste 100%\n3: Sửa lại vài chữ\n5: Train AI bằng Custom Prompt, Feed dữ liệu bài cũ, tạo Persona Rule"]
  ];
  
  var p4 = [
    [10, "Tình huống: KOL lỡ phát ngôn sai lệch về sản phẩm của Đất Cảng Agency, tạo ra khủng hoảng dư luận. Bạn lên kịch bản đính chính thế nào?", 0.08, "1: Đăng tus mắng KOL\n3: Xóa mọi bài viết\n5: Áp dụng 'Golden Hour', ra thông cáo trung lập, tách biệt lỗi KOL & Brand"],
    [11, "Tình huống: Ngân sách Content tháng này bị cắt giảm 50% nhưng KPI leads/tương tác giữ nguyên. Bạn tối ưu hóa nguồn lực ra sao?", 0.07, "1: Xin giảm KPI\n3: Ép nhân viên OT\n5: Tái chế nội dung cũ (Repurpose), dồn lực vào kênh có CR cao nhất"],
    [12, "Pitching: Khách yêu cầu một concept 'Chưa từng có ai làm' nhưng ngân sách siêu nhỏ. Bạn giải bài toán mâu thuẫn này thế nào?", 0.05, "1: Từ chối KH\n3: Cố nghĩ ý tưởng rẻ\n5: Giáo dục KH về tương quan Tiền - Sự liều lĩnh; đề xuất 'Bình cũ rượu mới'"],
    [13, "Tình huống: Bài viết Best-performing đang bị Agency đối thủ ăn cắp trắng trợn 100% và chạy Ads ra số tốt hơn bài gốc. Bạn làm gì?", 0.10, "1: Chửi rủa trên mạng\n3: Mặc kệ\n5: Report bản quyền (DMCA) song song tung version 2.0 đá xoáy khéo léo"]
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
  Logger.log("Tạo Phiếu Đánh giá Content SET 2A (Hard) thành công!");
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
