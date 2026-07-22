/**
 * Google Apps Script - TẠO BẢNG SO SÁNH GIÁ (Thị Trường vs Đất Cảng)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets) của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Tạo một tệp Script mới, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createComparisonSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 */

var comparisonData = [
  {
    "service": "Nghiên cứu thị trường",
    "market": "Thường bán kèm tư vấn tổng thể (Khó bóc tách, giá báo cáo rời từ 3M - 10M+)",
    "agency": "3.500.000 đ",
    "evaluation": "Rất cạnh tranh. Thường các Agency lớn charge phí research rất cao. 3.5tr là mức giá mồi (Loss Leader) tuyệt vời để chốt sale."
  },
  {
    "service": "Setup gian hàng TMĐT",
    "market": "2.000.000 đ - 6.000.000 đ (Gói cơ bản)",
    "agency": "4.499.000 đ - 12.499.000 đ",
    "evaluation": "Nằm ở phân khúc Tiêu chuẩn đến Chuyên nghiệp. Giá 4.5tr cho gói cơ bản là hợp lý với Agency có chuyên môn chuẩn SEO và thiết kế đẹp."
  },
  {
    "service": "Vận hành gian hàng TMĐT",
    "market": "Từ 7.000.000 đ/tháng trở lên",
    "agency": "3.599.000 đ - 7.399.000 đ",
    "evaluation": "LỢI THẾ CẠNH TRANH LỚN! Giá vận hành của Đất Cảng cực kỳ tốt (chỉ bằng 1/2 mặt bằng chung ở gói cơ bản), dễ dàng thuyết phục khách hàng gia hạn lâu dài."
  },
  {
    "service": "Quản trị Fanpage",
    "market": "2M - 5M (Tiết kiệm)\n6M - 10M+ (Nâng cao/Pro)",
    "agency": "6.499.000 đ - 9.499.000 đ",
    "evaluation": "Rõ ràng định vị ở phân khúc Nâng cao (Pro). Loại bỏ hoàn toàn tệp khách hàng chỉ cần 'đăng bài cho có' giá 2-3 triệu."
  },
  {
    "service": "Sản xuất Video Short",
    "market": "Quay số lượng lớn: 100k - 250k/video\nQuay dựng Pro: 900k - 2.5M/video\nTVC/Viral Tiktok: 5M - 20M/video",
    "agency": "12.499.000 đ - 20.099.000 đ",
    "evaluation": "Gói trọn gói (Package) nằm ở mức cận cao cấp. Giả sử gói 12.5tr quay 10-15 video thì tương đương ~1tr/video (thuộc phân khúc Quay dựng Pro trên thị trường). Đắt xắt ra miếng."
  },
  {
    "service": "Sản xuất TVC",
    "market": "TVC Digital: 10M - 30M\nPhim DN/TVC lớn: 50M - Vài trăm triệu",
    "agency": "4.999.000 đ - 9.999.000 đ",
    "evaluation": "GIÁ CỰC KỲ RẺ. 5M - 10M cho một TVC là mức giá 'phá đảo' thị trường so với định nghĩa TVC thông thường. Đây là lợi thế chốt sale 'vũ khí hạt nhân'."
  },
  {
    "service": "Chụp ảnh TMĐT",
    "market": "Tính theo sp (100k - 300k/sp nền trắng)",
    "agency": "3.199.000 đ - 6.199.000 đ",
    "evaluation": "Định giá theo Package giúp khách hàng dễ hình dung ngân sách tổng thể hơn là đếm từng tấm ảnh. Mức giá tiêu chuẩn thị trường."
  },
  {
    "service": "Chụp ảnh Concept",
    "market": "Tính theo set (từ 3M - 20M+ tùy độ khó)",
    "agency": "8.199.000 đ - 15.199.000 đ",
    "evaluation": "Phân khúc chuyên nghiệp, yêu cầu có tính nghệ thuật, bối cảnh, đạo cụ. Mức giá phản ánh sự đầu tư chất xám."
  },
  {
    "service": "Chạy Quảng cáo (Ads)",
    "market": "10% - 15% / Ngân sách chạy",
    "agency": "10% / Ngân sách",
    "evaluation": "Mức phí quản lý cực kỳ tiêu chuẩn và dễ chịu trên thị trường hiện tại (Thường các bên lấy 15% hoặc có thu phí khởi tạo ban đầu)."
  }
];

function createComparisonSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var baseName = "SO SÁNH BÁO GIÁ THỊ TRƯỜNG";
  var sheetName = baseName;
  var counter = 1;
  
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  
  // Thiết lập phông chữ tổng thể
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  
  // Tiêu đề chính (Gộp từ cột 1 đến 4)
  sheet.getRange("A1:D1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("BẢNG SO SÁNH BÁO GIÁ DỊCH VỤ: ĐẤT CẢNG VS THỊ TRƯỜNG (2024)");
  titleCell.setBackground("#1d4ed8"); // Xanh dương đậm
  titleCell.setFontColor("#ffffff");
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 50);
  
  // Dòng 2 trống
  sheet.setRowHeight(2, 10);
  
  // Headers (4 Cột)
  var headers = [
    "DỊCH VỤ", 
    "BÁO GIÁ THỊ TRƯỜNG (CHUNG)", 
    "BÁO GIÁ ĐẤT CẢNG", 
    "ĐÁNH GIÁ & ĐỊNH VỊ 🚀"
  ];
  
  var headerRange = sheet.getRange(3, 1, 1, 4);
  headerRange.setValues([headers]);
  headerRange.setBackground("#334155"); // Slate đậm
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 40);
  
  var dataRows = [];
  for (var i = 0; i < comparisonData.length; i++) {
    var item = comparisonData[i];
    dataRows.push([
      item.service,
      item.market,
      item.agency,
      item.evaluation
    ]);
  }
  
  var dataRange = sheet.getRange(4, 1, dataRows.length, 4);
  dataRange.setValues(dataRows);
  dataRange.setFontSize(10);
  dataRange.setVerticalAlignment("middle");
  dataRange.setWrap(true); // Xuống dòng tự động cho tất cả
  
  // Kẻ viền toàn bộ
  dataRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  headerRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  // Định dạng nền sọc dưa (Zebra Striping)
  for (var r = 4; r < 4 + dataRows.length; r++) {
    var rowRange = sheet.getRange(r, 1, 1, 4);
    if (r % 2 === 0) {
      rowRange.setBackground("#f8fafc"); // Nhạt
    } else {
      rowRange.setBackground("#ffffff");
    }
  }
  
  // Highlight các cột quan trọng
  var serviceCol = sheet.getRange(4, 1, dataRows.length, 1);
  serviceCol.setFontWeight("bold");
  
  var agencyCol = sheet.getRange(4, 3, dataRows.length, 1);
  agencyCol.setFontColor("#047857"); // Xanh lá cây đậm
  agencyCol.setFontWeight("bold");
  agencyCol.setHorizontalAlignment("center");
  
  var evaluationCol = sheet.getRange(4, 4, dataRows.length, 1);
  evaluationCol.setFontColor("#b45309"); // Hổ phách
  
  // Set độ rộng cột hợp lý
  sheet.setColumnWidth(1, 200); // Dịch vụ
  sheet.setColumnWidth(2, 300); // Giá thị trường
  sheet.setColumnWidth(3, 200); // Giá Đất Cảng
  sheet.setColumnWidth(4, 450); // Đánh giá
  
  // Đóng băng 3 hàng đầu tiên
  sheet.setFrozenRows(3);
  
  SpreadsheetApp.flush();
  Logger.log("Tạo Bảng so sánh thành công!");
}
