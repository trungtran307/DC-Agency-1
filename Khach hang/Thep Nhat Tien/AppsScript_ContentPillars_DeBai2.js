/**
 * HƯỚNG DẪN SỬ DỤNG SCRIPT NÀY TRONG GOOGLE SHEETS
 * 1. Mở file Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Copy toàn bộ đoạn code này và dán đè lên nội dung cũ.
 * 4. Nhấn Lưu (Save) hoặc Ctrl + S.
 * 5. Chọn hàm `createContentPillarsDeBai2Sheet` ở thanh công cụ phía trên.
 * 6. Nhấn Chạy (Run) để tự động tạo Sheet "CONTENT PILLARS - LẦN 2".
 */

function createContentPillarsDeBai2Sheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var baseName = "CONTENT PILLARS - LẦN 2";
  var sheetName = baseName;
  var counter = 1;
  
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  
  // --- THIẾT KẾ BANNER TIÊU ĐỀ CHÍNH ---
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("CONTENT PILLARS (CHIẾN LƯỢC NỘI DUNG) - ĐỀ BÀI 2 (PERFORMANCE)");
  titleCell.setBackground("#1e3a8a"); // Xanh Navy đặc trưng
  titleCell.setFontColor("#f97316"); // Cam sáng
  titleCell.setFontSize(15);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 65);
  
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ TIÊU ĐỀ CỘT ---
  var headers = ["Tuyến Nội Dung (Pillar)", "Yếu tố Định hướng", "Chi tiết Triển khai Content"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#ea580c"); // Màu cam làm nền header
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(12);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 40);
  
  // --- CẤU TRÚC DỮ LIỆU ĐỒNG BỘ UI CAO CẤP ---
  var pillarData = [
    { type: "SECTION", title: "1. PILLAR 1: BÁO GIÁ & CHÍNH SÁCH DÒNG TIỀN (BAIT / HOOK)" },
    { type: "DATA", key: "Vai trò cốt lõi", value: "Mồi câu (Bait) thu hút trực tiếp những nhà thầu đang có nhu cầu thực tế và khát vốn." },
    { type: "DATA", key: "Tỷ trọng & Định dạng", value: "Chiếm 40% nội dung. Thể hiện qua Infographic Bảng Giá, Form Đăng Ký, Chatbot PDF." },
    { type: "SUBSECTION", title: "Nội dung triển khai chi tiết" },
    { type: "DATA", key: "Cập nhật Giá", value: "Cập nhật bảng giá thép định kỳ (Giá sát xưởng nhà máy)." },
    { type: "DATA", key: "Chính sách Chiết khấu", value: "Ưu đãi 'Chiết khấu vỡ trần' cho các đơn hàng > 100 tấn." },
    { type: "DATA", key: "Gỡ rối Dòng tiền", value: "'Đặc quyền công nợ': Phân tích bài toán gối đầu vốn giúp nhà thầu không bị nghẽn dòng tiền thi công." },
    
    { type: "SECTION", title: "2. PILLAR 2: NĂNG LỰC CẤP HÀNG & LOGISTICS (TRUST)" },
    { type: "DATA", key: "Vai trò cốt lõi", value: "Xây dựng niềm tin (Trust) về một 'Tổng kho/Nhà máy' có năng lực cung ứng khổng lồ, xóa tan nỗi lo đứt gãy tiến độ." },
    { type: "DATA", key: "Tỷ trọng & Định dạng", value: "Chiếm 35% nội dung. Thể hiện qua Video ngắn (Reels/Shorts/TikTok), Hình ảnh thực tế." },
    { type: "SUBSECTION", title: "Nội dung triển khai chi tiết" },
    { type: "DATA", key: "Video Thực chiến", value: "Đoàn xe siêu trường siêu trọng bốc xếp hàng xuyên màn đêm tại kho Nhật Tiến." },
    { type: "DATA", key: "Cam kết Tiến độ", value: "Thông điệp: 'Sáng gọi - Trưa có mặt - Chiều đổ móng'. Chính sách đền bù hợp đồng nếu giao chậm tiến độ." },
    { type: "DATA", key: "Review Kho bãi", value: "Livestream hoặc Video Review cận cảnh quy mô bãi chứa hàng ngàn tấn thép." },
    
    { type: "SECTION", title: "3. PILLAR 3: EDUCATE SẢN PHẨM VAS (VALUE)" },
    { type: "DATA", key: "Vai trò cốt lõi", value: "Phá băng thói quen dùng thép truyền thống của thị trường. Nâng tầm VAS thành 'Thép Xanh chuẩn Quốc gia'." },
    { type: "DATA", key: "Tỷ trọng & Định dạng", value: "Chiếm 25% nội dung. Thể hiện qua Video chuyên gia, Bài viết phân tích sâu, Minigame." },
    { type: "SUBSECTION", title: "Nội dung triển khai chi tiết" },
    { type: "DATA", key: "Giải Ngố Vật Liệu", value: "Chuỗi Video cầm tận tay so sánh độ uốn, độ dẻo, khả năng chịu lực của VAS so với các loại thép khác." },
    { type: "DATA", key: "Dùng Thử Sản Phẩm", value: "Chương trình 'Dùng Thử VAS': Tặng quà trải nghiệm/Mẫu thử cắt tại công trình (Geo-targeting thẳng vào KCN)." },
    { type: "DATA", key: "Bảo chứng Dự án", value: "Phô diễn các công trình biểu tượng (Bà Nà Hills, Cao tốc Bắc Nam) đang sử dụng thép VAS để làm chứng thực (Testimonial)." }
  ];
  
  var dataRowIdx = 4;
  var rowStyles = [];
  var outData = [];
  
  var currentSec = "";
  
  for (var i = 0; i < pillarData.length; i++) {
    var item = pillarData[i];
    
    if (item.type === "SECTION") {
      currentSec = item.title;
      outData.push([currentSec.toUpperCase(), "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SECTION", sec: currentSec });
      dataRowIdx++;
    } 
    else if (item.type === "SUBSECTION") {
      outData.push(["   " + item.title, "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SUBSECTION" });
      dataRowIdx++;
    } 
    else if (item.type === "DATA") {
      outData.push(["", item.key, item.value]);
      rowStyles.push({ row: dataRowIdx, type: "DATA", idx: i, sec: currentSec });
      dataRowIdx++;
    }
  }
  
  var numRows = outData.length;
  var dataRange = sheet.getRange(4, 1, numRows, 3);
  dataRange.setValues(outData);
  dataRange.setFontSize(10);
  dataRange.setVerticalAlignment("top"); 
  
  // --- ÁP DỤNG STYLE ĐỒNG BỘ ---
  for (var k = 0; k < rowStyles.length; k++) {
    var style = rowStyles[k];
    var r = style.row;
    var rowRange = sheet.getRange(r, 1, 1, 3);
    
    if (style.type === "SECTION") {
      rowRange.merge();
      rowRange.setBackground("#172554"); // Xanh rất đậm
      rowRange.setFontColor("#ffffff"); 
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(12);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 34); 
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#eff6ff"); // Xanh nhạt
      rowRange.setFontColor("#1d4ed8");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28); 
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      cellKey.setFontWeight("bold");
      cellKey.setFontColor("#c2410c"); // Cam đất
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false); 
      
      cellValue.setFontColor("#0f172a");
      cellValue.setWrap(true); 
      cellValue.setHorizontalAlignment("left");
      
      // Đổ nền xen kẽ cho Data
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#f8fafc");
      }
    }
  }
  
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  sheet.setColumnWidth(1, 250); 
  sheet.setColumnWidth(2, 220); 
  sheet.setColumnWidth(3, 750); 
  
  SpreadsheetApp.flush();
}
