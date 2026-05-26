/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG TRỰC TIẾP CLIENT BRIEF (DIRECT-RUN)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets) của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createClientBriefSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 6. Trang tính sẽ trực tiếp tạo thêm một sheet mới dạng "BRIEF - [Tên Thương Hiệu]" và định dạng hiển thị sang trọng Obsidian & Amber Gold.
 */
function createClientBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Tên thương hiệu mặc định (Bạn có thể sửa trực tiếp tại đây trước khi bấm chạy)
  var brandName = "Mẫu Chuẩn";
  
  var baseName = "BRIEF - " + brandName;
  var sheetName = baseName;
  var counter = 1;
  
  // Kiểm tra tên trang tính để luôn tạo mới không ghi đè dữ liệu cũ
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  
  // Cài đặt phông chữ chung cho toàn bộ bảng tính
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  
  // --- THIẾT KẾ TIÊU ĐỀ CHÍNH BANNER (Dòng 1) ---
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("CLIENT BRIEFING - THƯƠNG HIỆU: " + brandName.toUpperCase());
  titleCell.setBackground("#0f172a"); // Nền tối Obsidian sang trọng
  titleCell.setFontColor("#f59e0b"); // Chữ Vàng hổ phách Amber Gold
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  // Dòng 2 trống để làm khoảng giãn cách tự nhiên thoáng mắt
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ DÒNG MỤC CỘT - HEADERS (Dòng 3) ---
  var headers = ["Hạng mục khảo sát", "Yêu cầu chi tiết", "Nội dung phản hồi từ Client"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#1e293b"); // Nền xám Slate đậm
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 35);
  
  // Cấu trúc dữ liệu bản Client Brief được định nghĩa sẵn
  var dataset = [
    // Cấu trúc: [Loại dòng, Cột 1/Section, Cột 2/Key, Cột 3/Value]
    ["SECTION", "I. THÔNG TIN CHUNG THƯƠNG HIỆU", "", ""],
    ["DATA", "", "Tên doanh nghiệp/Thương hiệu", "[Điền tên chính thức và tên viết tắt thường dùng]"],
    ["DATA", "", "Sản phẩm/Ngành hàng kinh doanh", "[Điền ngành hàng hoạt động, ví dụ: Cửa gỗ nhựa Composite, Tương ớt truyền thống...]"],
    ["DATA", "", "Website/Fanpage hiện tại (nếu có)", "[Link các kênh truyền thông hiện tại]"],
    ["SUBSECTION", "   Thông tin người đại diện làm việc", "", ""],
    ["DATA", "", "Họ và tên", "[Tên người phụ trách duyệt brief/nội dung]"],
    ["DATA", "", "Chức vụ", "[Ví dụ: Giám đốc Marketing, Chủ doanh nghiệp]"],
    ["DATA", "", "Số điện thoại & Email", "[Thông tin liên hệ]"],
    
    ["SECTION", "II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI", "", ""],
    ["SUBSECTION", "   1. Mục tiêu Chiến dịch (Business & Campaign Objectives)", "", ""],
    ["DATA", "", "Mục tiêu: Tạo Lead/Inbox trực tiếp", "⬜ [CHƯA CHỌN] Tăng doanh số bán hàng, có khách hàng liên hệ trực tiếp."],
    ["DATA", "", "Mục tiêu: Nhận diện thương hiệu (Brand Awareness)", "⬜ [CHƯA CHỌN] Định vị thương hiệu cao cấp tại địa phương, tăng độ phủ trên MXH."],
    ["DATA", "", "Mục tiêu: Phát triển kênh truyền thông", "⬜ [CHƯA CHỌN] Xây dựng mới hoặc tối ưu hóa Fanpage/TikTok (tăng follower, tương tác)."],
    ["DATA", "", "Mục tiêu: Ra mắt sản phẩm mới", "⬜ [CHƯA CHỌN] Giới thiệu dòng sản phẩm đặc thù tới thị trường."],
    ["DATA", "", "Chỉ số đo lường (KPI) mong muốn cụ thể", "[Ví dụ: Mang về tối thiểu 100 lead chất lượng/tháng, đạt 100.000 lượt xem video ngắn...]"],

    ["SUBSECTION", "   2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (USP)", "", ""],
    ["DATA", "", "Mô tả ngắn về sản phẩm/dịch vụ cốt lõi", "[Mô tả tính năng, công năng chính]"],
    ["DATA", "", "Lợi thế bán hàng độc nhất (USP)", "[Ví dụ: Cửa chống nước tuyệt đối 100% không mối mọt bảo hành 15 năm...]"],
    ["DATA", "", "Bảng giá bán/Phân khúc giá", "[Giá bán lẻ, giá bán buôn, chiết khấu đại lý]"],
    ["DATA", "", "Điểm yếu/Rào cản của sản phẩm (nếu có)", "[Ví dụ: Giá thành cao hơn thị trường 15%, thời gian thi công hoàn thiện mất 5-7 ngày...]"],

    ["SUBSECTION", "   3. Chân dung Khách hàng Mục tiêu (Target Audience)", "", ""],
    ["DATA", "", "Nhóm đối tượng chính (B2C / B2B)", "[Ví dụ: B2C - Chủ nhà đang hoàn thiện công trình; B2B - Thợ thầu xây dựng, đại lý phân phối]"],
    ["DATA", "", "Độ tuổi & Khu vực địa lý", "[Ví dụ: 30 - 45 tuổi; Hải Phòng và các tỉnh lân cận phía Bắc]"],
    ["DATA", "", "Thu nhập trung bình", "[Ví dụ: Khá trở lên, có tiền mua nhà/chung cư tự hoàn thiện]"],
    ["DATA", "", "Nỗi đau thầm kín (Pain Points)", "[Ví dụ: Sợ mua phải hàng giả kém chất lượng nhanh xệ cánh, sợ thợ lắp đặt ẩu...]"],
    ["DATA", "", "Mong muốn/Kỳ vọng lớn nhất (Desires)", "[Ví dụ: Cửa đẹp sang trọng tôn tầm ngôi nhà, lắp đặt nhanh gọn sạch sẽ...]"],

    ["SUBSECTION", "   4. Bối cảnh Thị trường & Đối thủ Cạnh tranh", "", ""],
    ["DATA", "", "Top 3 đối thủ cạnh tranh trực tiếp", "[Điền tên đối thủ và đánh giá điểm mạnh/yếu của họ]"],
    ["DATA", "", "Sự khác biệt muốn định vị", "[Ví dụ: Dịch vụ thi công chuyên nghiệp tận tâm, bảo hành 5 sao nhanh chóng]"],

    ["SUBSECTION", "   5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)", "", ""],
    ["DATA", "", "Tổng ngân sách dự kiến", "[Ví dụ: 30.000.000 VNĐ/tháng]"],
    ["DATA", "", "Thời gian mong muốn triển khai", "[Ví dụ: Bắt đầu từ 01/06/2026, kéo dài 3 tháng]"],
    ["DATA", "", "Ràng buộc đặc thù khác (nếu có)", "[Ví dụ: Phải sử dụng hình ảnh thi công thực tế tại Hải Phòng, không dùng ảnh 3D...]"],

    ["SECTION", "III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION)", "", ""],
    ["DATA", "", "Phong cách truyền thông mong muốn", "⬜ Chuyên nghiệp, Đáng tin cậy / ⬜ Hóm hỉnh, Cá tính / ⬜ Chân thực, Đời thường / ⬜ Sang trọng, Đẳng cấp"],
    ["DATA", "", "Quy chuẩn nhận diện thương hiệu số", "[Ví dụ: Màu vàng hổ phách và xanh navy, đính kèm file logo gốc...]"],
    ["DATA", "", "Cấm kỵ của thương hiệu (Brand Don'ts)", "[Ví dụ: Không so sánh dìm hàng đối thủ, không dùng từ ngữ giật gân rẻ tiền, không đăng ảnh mờ...]"]
  ];

  var startRow = 4;
  var numRows = dataset.length;
  var rowStyles = []; // Lưu kiểu hàng để định dạng sau khi ghi dữ liệu
  var formattedData = [];
  
  for (var i = 0; i < numRows; i++) {
    var item = dataset[i];
    var rowIdx = startRow + i;
    
    if (item[0] === "SECTION") {
      formattedData.push([item[1], "", ""]);
      rowStyles.push({ row: rowIdx, type: "SECTION" });
    } 
    else if (item[0] === "SUBSECTION") {
      formattedData.push([item[1], "", ""]);
      rowStyles.push({ row: rowIdx, type: "SUBSECTION" });
    } 
    else {
      formattedData.push(["", item[2], item[3]]);
      rowStyles.push({ row: rowIdx, type: "DATA", idx: i });
    }
  }
  
  var dataRange = sheet.getRange(startRow, 1, numRows, 3);
  dataRange.setValues(formattedData);
  
  // --- THỰC THI ĐỊNH DẠNG CHO TỪNG HÀNG DỮ LIỆU ---
  dataRange.setFontSize(10);
  dataRange.setVerticalAlignment("top");
  
  for (var k = 0; k < rowStyles.length; k++) {
    var style = rowStyles[k];
    var r = style.row;
    var rowRange = sheet.getRange(r, 1, 1, 3);
    
    if (style.type === "SECTION") {
      rowRange.merge();
      rowRange.setBackground("#334155"); // Màu xám Slate trung tính
      rowRange.setFontColor("#f8fafc"); // Chữ trắng sáng
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28);
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#f1f5f9"); // Màu nền xám nhạt
      rowRange.setFontColor("#0f172a"); // Chữ đen Obsidian
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(10);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 24);
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      cellKey.setFontWeight("bold");
      cellKey.setFontColor("#475569");
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false); // Chống ngắt dòng vô lý cho cột hạng mục ngắn
      
      cellValue.setFontColor("#0f172a");
      cellValue.setWrap(true); // Tự động xuống dòng cho văn bản dài
      cellValue.setHorizontalAlignment("left");
      
      // Tô màu xen kẽ zebra
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#f8fafc");
      }
    }
  }
  
  // Vẽ các đường kẻ bảng mềm mại màu Slate nhạt
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#e2e8f0", SpreadsheetApp.BorderStyle.SOLID);
  
  // Điều chỉnh độ rộng cột
  sheet.setColumnWidth(1, 220); // Cột Hạng mục
  sheet.setColumnWidth(2, 250); // Cột Tiêu chí
  sheet.setColumnWidth(3, 650); // Cột Phản hồi
  
  SpreadsheetApp.flush();
  Logger.log("Đã import và định dạng thành công Client Brief tại trang tính '" + sheetName + "'!");
}
