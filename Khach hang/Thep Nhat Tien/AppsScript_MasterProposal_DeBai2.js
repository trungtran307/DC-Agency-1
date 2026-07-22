/**
 * HƯỚNG DẪN SỬ DỤNG SCRIPT NÀY TRONG GOOGLE SHEETS
 * 1. Mở file Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Copy toàn bộ đoạn code này và dán đè lên nội dung cũ.
 * 4. Nhấn Lưu (Save) hoặc Ctrl + S.
 * 5. Chọn hàm `createMasterProposalDeBai2Sheet` ở thanh công cụ phía trên.
 * 6. Nhấn Chạy (Run) để tự động tạo Sheet "MASTER PROPOSAL - LẦN 2".
 */

function createMasterProposalDeBai2Sheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var baseName = "MASTER PROPOSAL - LẦN 2";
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
  titleCell.setValue("BẢN ĐỀ XUẤT CHIẾN LƯỢC PERFORMANCE ADS & BRANDING VAS - LẦN 2");
  titleCell.setBackground("#1e3a8a"); // Xanh Navy đặc trưng
  titleCell.setFontColor("#f97316"); // Cam sáng
  titleCell.setFontSize(15);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 65);
  
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ TIÊU ĐỀ CỘT ---
  var headers = ["Giai đoạn / Hạng mục", "Yếu tố Chiến lược", "Kế hoạch Triển khai Chi tiết"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#ea580c"); // Màu cam làm nền header
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(12);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 40);
  
  // --- CẤU TRÚC DỮ LIỆU ĐỒNG BỘ VỚI LẦN 1 ---
  var proposalData = [
    { type: "SECTION", title: "I. BỐI CẢNH & PHÂN TÍCH ĐỐI THỦ (INSIGHTS TO ACTIONS)" },
    { type: "SUBSECTION", title: "1. Lỗ hổng kênh Digital của Đối thủ" },
    { type: "DATA", key: "Nhận định", value: "Cả 3 ông lớn (Thép Miền Bắc NOSCO, Việt Hàn, 190) đều làm Facebook 'cho có'. Tần suất đăng bài thấp, không chạy Ads thu Lead, nội dung khoe mẽ kho bãi khô khan. Khách hàng B2B không có tương tác trực tiếp với NPP trên mạng xã hội." },
    { type: "DATA", key: "Mục tiêu", value: "Chiếm thị phần tiếp cận (Reach) và Data khách hàng trên nền tảng số ngay khi đối thủ còn đang ngủ quên." },
    { type: "DATA", key: "Hành động thực tiễn", value: "• Tuần 1: Triển khai chạy Ads phễu tương tác (Video kho bãi Nhật Tiến hoạt động tấp nập) bán kính 50km.\n• Tuần 2: Trích xuất tệp những người đã xem video trên 15 giây (Custom Audience) để chạy quảng cáo bám đuổi (Remarketing) tặng báo giá." },
    
    { type: "SUBSECTION", title: "2. Thói quen cục bộ của thị trường" },
    { type: "DATA", key: "Nhận định", value: "Khách hàng dân dụng và thợ thầu mua theo thói quen cũ. Hải Phòng/Quảng Ninh chuộng Việt Úc. Hải Dương chuộng Tisco/Việt Úc. Thương hiệu VAS chưa khắc sâu vào tâm trí họ." },
    { type: "DATA", key: "Mục tiêu", value: "Educate thị trường, phá băng tâm lý e ngại vật liệu mới, đẩy mạnh nhận diện VAS như một giải pháp cao cấp chuẩn quốc gia nhưng giá bình dân." },
    { type: "DATA", key: "Hành động thực tiễn", value: "• Sản xuất chuỗi Video 'Giải ngố Vật Liệu': So sánh độ uốn, độ bền của thép VAS với các tiêu chuẩn thép trên thị trường.\n• Tung chiến dịch Ads Minigame/Chương trình 'Dùng thử VAS - Quà tặng tận công trình' nhắm thẳng vào tập thợ thầu khu vực Hải Phòng, Hải Dương, Thái Bình, Nam Định." },
    
    { type: "SECTION", title: "II. GIẢI QUYẾT 3 NỖI ĐAU CỦA KHÁCH HÀNG B2B (PAIN POINTS)" },
    { type: "SUBSECTION", title: "1. Nỗi đau 1: Giá cả mập mờ, cần báo giá sát xưởng" },
    { type: "DATA", key: "Nhận định", value: "Nhà thầu mất thời gian gọi điện từng đại lý để khảo giá. Giá cả thường biến động theo ngày khiến họ e ngại rủi ro." },
    { type: "DATA", key: "Mục tiêu", value: "Định vị Nhật Tiến là tổng kho cung cấp báo giá minh bạch, rẻ nhất, cập nhật nhanh nhất." },
    { type: "DATA", key: "Hành động thực tiễn", value: "• Xây dựng hệ thống Chatbot Báo Giá Tự Động: Khi khách bấm vào quảng cáo, Chatbot lập tức đẩy file PDF 'Bảng giá thép công trình ngày DD/MM'.\n• Chạy bài Ads thiết kế dạng Infographic: 'Báo giá thép tại xưởng - Chiết khấu vỡ trần cho đơn > 100 tấn'." },
    
    { type: "SUBSECTION", title: "2. Nỗi đau 2: Tiến độ đứt gãy & Thiếu năng lực cấp hàng" },
    { type: "DATA", key: "Nhận định", value: "Đứt gãy vật tư là nỗi ám ảnh lớn nhất làm chậm tiến độ thi công của Chủ đầu tư. Lời hứa mồm của các đại lý nhỏ lẻ không tạo được sự tin tưởng." },
    { type: "DATA", key: "Mục tiêu", value: "Tạo niềm tin tuyệt đối (Trust) vào năng lực logistics khủng của Nhật Tiến." },
    { type: "DATA", key: "Hành động thực tiễn", value: "• Quay Video/Reels thực tế cảnh đoàn xe tải siêu trường siêu trọng của Nhật Tiến đang bốc dỡ hàng xuyên đêm.\n• Gắn thông điệp quảng cáo mạnh bạo: 'Cần là có - Chở xuyên màn đêm - Cam kết đền bù hợp đồng nếu chậm tiến độ'." },
    
    { type: "SUBSECTION", title: "3. Nỗi đau 3: Dòng tiền & Công nợ gối đầu eo hẹp" },
    { type: "DATA", key: "Nhận định", value: "Ngành xây dựng luôn khát vốn. Các nhà máy như Ống thép 190 thì chính sách xuất hàng và thanh toán cực kỳ cứng nhắc, quan liêu." },
    { type: "DATA", key: "Mục tiêu", value: "Dùng chính sách công nợ làm 'Đòn bẩy' (Bait) hạ gục đối thủ trực tiếp." },
    { type: "DATA", key: "Hành động thực tiễn", value: "• Chạy chiến dịch thu thập Form (Lead Gen) với mồi câu: 'Đăng ký nhận đặc quyền: Chính sách Công Nợ Gối Đầu linh hoạt nhất cho nhà thầu'.\n• Đội Telesales phải bốc máy gọi điện chốt lịch hẹn trực tiếp trong vòng 15 phút kể từ lúc khách để lại Số điện thoại." },
    
    { type: "SECTION", title: "III. CHIẾN LƯỢC BAO VÂY PHỄU VỆ TINH (FUNNEL ARCHITECTURE)" },
    { type: "DATA", key: "Nhận định", value: "Dùng một danh tính đại lý bán buôn 'Nhật Tiến' đi tiếp cận khách hàng mới thường bị rào cản phòng thủ (khách sợ bị sales mồi chài)." },
    { type: "DATA", key: "Mục tiêu", value: "Biến mình thành một 'Thực thể vĩ mô' (Tổng kho/Nhà máy) để khách hàng chủ động và tự nguyện tìm đến xin báo giá." },
    { type: "DATA", key: "Hành động thực tiễn", value: "• Tạo lập 3 Fanpage Vệ Tinh Ẩn Danh: Tổng kho Thép Xây Dựng Miền Bắc, Thép Xây Dựng Giá Tốt, Nhà Máy Thép VAS Hải Phòng.\n• A/B Testing Content: Chạy Ads đồng loạt trên 3 page này bằng 3 mồi câu khác nhau (Báo giá, Công nợ, Chất lượng VAS).\n• Quy về 1 mối: Tích hợp cả 3 page vào phần mềm quản lý Pancake/Pancake V2. Khi khách inbox bất kỳ page nào, Telesales Nhật Tiến sẽ tiếp nhận xử lý tập trung với kịch bản chăm sóc thống nhất." },
    
    { type: "SECTION", title: "IV. KẾ HOẠCH NGÂN SÁCH & ĐO LƯỜNG (KPIs THỰC TẾ)" },
    { type: "SUBSECTION", title: "1. Phân bổ Ngân sách (Dự kiến 20M - 40M)" },
    { type: "DATA", key: "50% Ngân sách", value: "Performance Ads (Quảng cáo ra Tin nhắn/Lead). Setup các chiến dịch, chạy test mẫu nội dung khác nhau. Ngân sách tiêu hao linh hoạt theo ngày. Tập trung tệp Nam giới từ 30-55 tuổi, khu vực quanh công trường." },
    { type: "DATA", key: "25% Ngân sách", value: "Branding Ads (Video Views). Chạy phủ rộng nhận diện thương hiệu VAS và video kho bãi tấp nập." },
    { type: "DATA", key: "25% Ngân sách", value: "Production & Quản trị Page. Biên tập nội dung/tháng, lên lịch đăng bài đều đặn, thiết kế Banner Báo giá chuẩn form, edit Video dạng Reels/Tiktok thực tế từ kho bãi." },
    
    { type: "SUBSECTION", title: "2. Đo Lường KPI Trực Tiếp (Dừng chạy Like/Share Ảo)" },
    { type: "DATA", key: "Cost Per Message", value: "Tối ưu hóa để duy trì mức chi phí/Tin nhắn Inbox dưới 50.000đ/tin." },
    { type: "DATA", key: "Cost Per Lead", value: "Duy trì chi phí dưới 200.000đ cho mỗi SĐT chất lượng của nhà thầu (Qualified Lead)." },
    { type: "DATA", key: "Hành động ứng phó KPI", value: "Tự động tắt các mẫu quảng cáo có giá Lead đắt đỏ sau 3 ngày test. Xoay vòng liên tục content mới cho đến khi ra Lead rẻ thì dồn tiền vít ngân sách (Scale up)." }
  ];
  
  var dataRowIdx = 4;
  var rowStyles = [];
  var outData = [];
  
  var currentSec = "";
  
  for (var i = 0; i < proposalData.length; i++) {
    var item = proposalData[i];
    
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
  
  // --- ÁP DỤNG STYLE ĐỒNG BỘ VỚI LẦN 1 ---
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
      sheet.setRowHeight(r, 32); 
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#eff6ff"); // Xanh nhạt
      rowRange.setFontColor("#1d4ed8");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 26); 
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      cellKey.setFontWeight("bold");
      cellKey.setFontColor("#c2410c"); // Cam đất
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false); 
      
      // Highlight các từ khóa quan trọng
      var valStr = String(cellValue.getValue());
      if (valStr.indexOf("Chatbot") !== -1 || valStr.indexOf("Geo-targeting") !== -1 || valStr.indexOf("Lead") !== -1 || valStr.indexOf("Performance") !== -1) {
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
  sheet.setColumnWidth(2, 220); 
  sheet.setColumnWidth(3, 750); 
  
  SpreadsheetApp.flush();
}
