/**
 * Google Apps Script - TỰ ĐỘNG TẠO BẢNG PHÂN TÍCH ĐỐI THỦ CẠNH TRANH DALLAS STUDIO
 */

function createDallasCompetitorMatrixSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Đối thủ Dallas";
  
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
  wholeSheet.setVerticalAlignment("middle");
  
  // Header chính
  sheet.getRange("A1:F2").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("BẢNG PHÂN TÍCH ĐỐI THỦ CẠNH TRANH - TIỆM CƯỚI DALLAS\n(MA TRẬN SO SÁNH TRỰC TIẾP & GIÁN TIẾP)");
  titleCell.setFontWeight("bold");
  titleCell.setFontSize(14);
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  titleCell.setBackground("#5a4647"); // Nâu ấm/Sô-cô-la sẫm (Màu chuẩn thương hiệu Dallas)
  titleCell.setFontColor("white");
  
  // Cột header
  var headers = [
    "Tiêu chí so sánh", 
    "Calila Wedding (HP)", 
    "Layla Bridal Studio", 
    "Hoang Hollywood Bridal", 
    "LAEM Couture Wedding", 
    "DALLAS STUDIO (Định vị)"
  ];
  
  var headerRange = sheet.getRange(4, 1, 1, 6);
  headerRange.setValues([headers]);
  headerRange.setBackground("#5a4647"); // Nâu ấm/Sô-cô-la sẫm
  headerRange.setFontColor("white");
  headerRange.setFontWeight("bold");
  headerRange.setHorizontalAlignment("center");
  headerRange.setWrap(true);
  sheet.setRowHeight(4, 40);
  
  // Cấu trúc Data
  var data = [
    [
      "Link Fanpage",
      "https://www.facebook.com/CalilaWedding192ToHieu/",
      "https://www.facebook.com/laylabridal/",
      "https://www.facebook.com/CuahangvaycuoiHaiPhong/",
      "https://www.facebook.com/laemweddingstudio",
      "https://www.facebook.com/profile.php?id=100088915753596"
    ],
    [
      "Phong cách ảnh",
      "• Hình ảnh chạy xu hướng\n• Phong cách đại trà\n• Đầu tư về concept hình ảnh",
      "• Đa dạng phong cách (Âu, Hàn)\n• Phong cách an toàn, đại trà",
      "• Đi đầu xu hướng nghệ thuật\n• Thiên về Hàn Quốc\n• Được nhiều người yêu thích",
      "• Mới\n• Phong cách đại trà",
      "• Lãng mạn, nhẹ nhàng, tự nhiên\n• Giàu cảm xúc, chân thực\n• Không rập khuôn, cá nhân hóa"
    ],
    [
      "Chất lượng váy cưới",
      "• Đầu tư rất lớn\n• Váy nhập khẩu\n• Nhiều mẫu mã, trend",
      "• Tùy khách hàng cảm giác\n• Đầu tư váy cưới thiết kế",
      "• Trước không đầu tư\n• Giờ đang đẩy mạnh váy thiết kế",
      "• Đại trà, chưa có gì đặc biệt",
      "• Váy thiết kế cao cấp độc bản\n• Chuẩn form, tôn dáng lộng lẫy\n• Luôn mới và chỉn chu"
    ],
    [
      "Địa điểm / Phim trường",
      "• Phim trường & showroom chung tòa\n• Không phải di chuyển xa",
      "• Phim trường ngay trong showroom\n• Không mạnh ngoại cảnh",
      "• Phim trường trong showroom\n• Không đầu tư studio",
      "• Khai trương phim trường\n• Showroom 8 tầng",
      "• Có phim trường riêng\n• Vị trí đắc địa (Ngã 4 Quán Toan)"
    ],
    [
      "Phân khúc giá",
      "• Chi phí cao (Đầu vào TB 7tr)\n• Phát sinh nhiều chi phí",
      "• Chi phí cao",
      "-",
      "-",
      "• Khá/Cao cấp (500$ - 1000$)\n• Trọn gói minh bạch 100%\n• KHÔNG phát sinh chi phí ẩn"
    ],
    [
      "Kênh Marketing & Ads",
      "• Facebook, video ngắn, TikTok",
      "• Facebook\n• Đầu tư lớn về quảng cáo",
      "• Chủ là MKT (Mạnh về FB)",
      "• Truyền thông nửa vời\n• Không sang",
      "• Facebook cốt lõi (Tạo Lead)\n• Video hậu trường chân thực\n• Mở rộng Reels/TikTok"
    ]
  ];
  
  var dataRange = sheet.getRange(5, 1, data.length, 6);
  dataRange.setValues(data);
  dataRange.setWrap(true);
  dataRange.setVerticalAlignment("middle");
  
  // Highlight cột Dallas Studio bằng màu nhận diện thương hiệu
  var dallasCol = sheet.getRange(5, 6, data.length, 1);
  dallasCol.setBackground("#fffaee"); // Màu Kem nhạt (Màu chuẩn thương hiệu Dallas)
  dallasCol.setFontWeight("bold");
  dallasCol.setFontColor("#5a4647"); // Chữ màu Nâu ấm
  
  // Highlight cột tiêu chí
  var criteriaCol = sheet.getRange(5, 1, data.length, 1);
  criteriaCol.setBackground("#f8fafc");
  criteriaCol.setFontWeight("bold");
  criteriaCol.setHorizontalAlignment("center");
  
  // Kẻ bảng
  sheet.getRange(4, 1, data.length + 1, 6).setBorder(true, true, true, true, true, true, "#94a3b8", SpreadsheetApp.BorderStyle.SOLID);
  
  // Căn chỉnh độ rộng cột
  sheet.setColumnWidth(1, 150); // Tiêu chí
  sheet.setColumnWidth(2, 220); // Calila
  sheet.setColumnWidth(3, 220); // Layla
  sheet.setColumnWidth(4, 220); // Hoang
  sheet.setColumnWidth(5, 220); // LAEM
  sheet.setColumnWidth(6, 280); // Dallas
  
  // Cố định hàng 4 (Phần tiêu đề sẽ luôn trôi theo)
  // Lưu ý: Không cố định cột vì vướng ô hợp nhất A1:F2
  sheet.setFrozenRows(4);
  
  SpreadsheetApp.flush();
  Logger.log("Tạo Bảng Phân tích Đối thủ Dallas thành công!");
}
