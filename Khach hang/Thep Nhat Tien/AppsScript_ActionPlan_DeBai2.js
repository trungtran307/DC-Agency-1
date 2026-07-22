/**
 * HƯỚNG DẪN SỬ DỤNG SCRIPT NÀY TRONG GOOGLE SHEETS
 * 1. Mở file Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Copy toàn bộ đoạn code này và dán đè lên nội dung cũ.
 * 4. Nhấn Lưu (Save) hoặc Ctrl + S.
 * 5. Chọn hàm `createActionPlanDeBai2Sheet` ở thanh công cụ phía trên.
 * 6. Nhấn Chạy (Run) để tự động tạo Sheet "ACTION PLAN 3 THÁNG - LẦN 2".
 */

function createActionPlanDeBai2Sheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var baseName = "ACTION PLAN 3 THÁNG - LẦN 2";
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
  titleCell.setValue("ACTION PLAN 3 THÁNG: TRIỂN KHAI PERFORMANCE ADS & BRANDING VAS - LẦN 2");
  titleCell.setBackground("#1e3a8a"); // Xanh Navy đặc trưng
  titleCell.setFontColor("#f97316"); // Cam sáng
  titleCell.setFontSize(15);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 65);
  
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ TIÊU ĐỀ CỘT ---
  var headers = ["Thời gian / Giai đoạn", "Hạng mục Công việc", "Chi tiết Triển khai & Đo lường"];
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
  var actionPlanData = [
    { type: "SECTION", title: "THÁNG 1: 'PHÁ BĂNG' & XÂY DỰNG MẠNG LƯỚI BẮT LEAD" },
    { type: "DATA", key: "Mục tiêu cốt lõi", value: "Thiết lập hạ tầng kỹ thuật số hoàn chỉnh, khởi động các chiến dịch mồi và thu thập data tệp khách hàng lõi." },
    
    { type: "SUBSECTION", title: "Tuần 1 - Tuần 2: Setup Hạ Tầng Digital" },
    { type: "DATA", key: "Xây dựng Mạng lưới Page", value: "Khởi tạo 3 Fanpage vệ tinh ẩn danh (Tổng kho Thép Miền Bắc, Thép Giá Tốt, Nhà máy VAS). Cập nhật đầy đủ avatar, cover." },
    { type: "DATA", key: "Hệ thống Chatbot", value: "Kết nối phần mềm Pancake. Thiết lập Chatbot tự động gửi Báo giá PDF 24/7 ngay khi khách nhắn tin." },
    { type: "DATA", key: "Production Đợt 1", value: "Quay dựng các Video thực tế tại kho bãi Nhật Tiến (Tập trung cảnh xe tải lớn bốc xếp hàng ban đêm)." },
    
    { type: "SUBSECTION", title: "Tuần 3 - Tuần 4: Chạy Ads 'Nhử Mồi' (Testing & Thu Phễu)" },
    { type: "DATA", key: "Chiến dịch Branding", value: "Chạy Video Views phủ sóng bán kính 50km (Hải Phòng, Hải Dương, Thái Bình, Nam Định) để lấy tương tác." },
    { type: "DATA", key: "Chiến dịch Performance", value: "Khởi động Ads đợt 1. Chạy A/B Testing với mồi câu 'Bảng giá thép công trình mới nhất - Chiết khấu cao'." },
    
    { type: "SUBSECTION", title: "KPI ĐO LƯỜNG (THÁNG 1)" },
    { type: "DATA", key: "Chỉ số yêu cầu", value: "• Đạt 100,000 lượt tiếp cận (Reach) tại 4 thị trường.\n• Thu thập được tệp Custom Audience (Người xem video > 15s).\n• Cost per Message (CPM) test duy trì < 100.000đ/tin nhắn." },
    
    
    { type: "SECTION", title: "THÁNG 2: 'TĂNG TỐC' - VÍT NGÂN SÁCH RA SỐ" },
    { type: "DATA", key: "Mục tiêu cốt lõi", value: "Dồn ngân sách vào các chiến dịch Performance Ads hiệu quả nhất. Đẩy mạnh thu Lead (SĐT) và chốt Sale thực tế." },
    
    { type: "SUBSECTION", title: "Tuần 1 - Tuần 2: Remarketing & Bám Đuổi" },
    { type: "DATA", key: "Chiến dịch Remarketing", value: "Dùng tệp Data người đã tương tác ở Tháng 1, chạy Quảng cáo bám đuổi với mồi câu 'Nhận chính sách Công Nợ Gối Đầu linh hoạt'." },
    { type: "DATA", key: "Quy tắc Telesales", value: "Kích hoạt quy tắc gọi nóng: Đội Telesales phải gọi chốt lịch hẹn trực tiếp trong vòng 15 phút ngay khi có SĐT đổ về." },
    
    { type: "SUBSECTION", title: "Tuần 3 - Tuần 4: Đánh Chiếm Thị Trường Cục Bộ" },
    { type: "DATA", key: "Chiến dịch Minigame", value: "Cắm Geo-targeting Ads chiến dịch 'Dùng thử VAS - Nhận quà tận công trình' thẳng vào các khu công nghiệp tại Thái Bình, Nam Định, Hải Dương." },
    { type: "DATA", key: "Tối ưu hóa (Scale up)", value: "Tắt các mẫu Ads có giá Lead đắt đỏ. Dồn tiền vít ngân sách vào các chiến dịch ra số rẻ nhất." },
    
    { type: "SUBSECTION", title: "KPI ĐO LƯỜNG (THÁNG 2)" },
    { type: "DATA", key: "Chỉ số yêu cầu", value: "• Thu về ~ 100 Lead (SĐT nhà thầu tiềm năng).\n• Tỉ lệ chuyển đổi ra SĐT kỳ vọng: 20%." },


    { type: "SECTION", title: "THÁNG 3: 'BÙNG NỔ' - TỐI ƯU CPL & MỞ RỘNG" },
    { type: "DATA", key: "Mục tiêu cốt lõi", value: "Đánh giá hiệu quả chiến dịch, lọc tệp khách hàng trung thành, và phủ sóng thương hiệu VAS lên mức tối đa." },
    
    { type: "SUBSECTION", title: "Tuần 1 - Tuần 2: Lọc Tệp & Mở Rộng Đối Tượng" },
    { type: "DATA", key: "Phân tích Chuyển đổi", value: "Phối hợp cùng team Sale đánh giá tỷ lệ chuyển đổi từ Lead sang Hợp Đồng. Phân loại chiến dịch ra Lead 'chất' và Lead 'rác'." },
    { type: "DATA", key: "Lookalike Audience", value: "Tải tệp 'Khách đã ký hợp đồng' lên Facebook để chạy thuật toán tìm kiếm khách hàng có hành vi tương tự (Lookalike), mở rộng tệp chính xác." },
    
    { type: "SUBSECTION", title: "Tuần 3 - Tuần 4: Đẩy Mạnh VAS & Chốt Chặng" },
    { type: "DATA", key: "Phát hành Chuỗi Video", value: "Đẩy mạnh 25% ngân sách Branding cho series 'Thép Xanh & Tiêu Chuẩn Quốc Gia' khẳng định vị thế VAS." },
    { type: "DATA", key: "Ưu đãi Chốt Quý", value: "Tổ chức chương trình 'Ưu đãi chiết khấu kép' dành riêng cho đối tác chốt ký hợp đồng nguyên tắc trong 3 tháng." },
    
    { type: "SUBSECTION", title: "KPI ĐO LƯỜNG (THÁNG 3)" },
    { type: "DATA", key: "Chỉ số yêu cầu", value: "• Giảm mức Cost per Lead (CPL) xuống dưới 150.000đ/SĐT." }
  ];
  
  var dataRowIdx = 4;
  var rowStyles = [];
  var outData = [];
  
  var currentSec = "";
  
  for (var i = 0; i < actionPlanData.length; i++) {
    var item = actionPlanData[i];
    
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
      
      // Highlight các từ khóa KPI
      var valStr = String(cellValue.getValue());
      if (valStr.indexOf("KPI") !== -1 || valStr.indexOf("Lead") !== -1 || valStr.indexOf("Scale up") !== -1) {
        cellValue.setFontColor("#0f172a");
      } else {
        cellValue.setFontColor("#0f172a");
      }
      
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
  sheet.setColumnWidth(2, 250); 
  sheet.setColumnWidth(3, 720); 
  
  SpreadsheetApp.flush();
}
