/**
 * Apps Script: Báo cáo Phân tích YouTube Divi Group
 * Chức năng: Khi chạy sẽ tạo ra 1 sheet mới (hoặc ghi đè nếu đã có) trong trang tính hiện tại.
 */

function createDiviYouTubeAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích YouTube Divi Group";
  var sheet = ss.getSheetByName(sheetName);
  
  // Nếu chưa có sheet này thì tạo mới
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    // Nếu có rồi thì xóa nội dung cũ để ghi mới
    sheet.clear();
  }

  // 1. Tạo Tiêu đề
  sheet.getRange("A1:B1").merge();
  sheet.getRange("A1").setValue("PHÂN TÍCH KÊNH YOUTUBE ĐỐI THỦ: DIVI GROUP");
  // Sử dụng tông màu lạnh #21618C theo yêu cầu
  sheet.getRange("A1").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center").setBackground("#21618C").setFontColor("white");

  // 2. Dữ liệu báo cáo
  var reportData = [
    ["Hạng mục", "Chi tiết phân tích"],
    ["Tên Kênh", '=HYPERLINK("https://www.youtube.com/@DIVIgroup"; "Truy cập YouTube Divi Group")'],
    ["Quy mô", "39.600 Subscribers, 389 Videos. Kênh 'Khủng long' trong ngách nồi hơi B2B."],
    ["Tuyến Nội Dung (Pillars)", "1. Mô phỏng 3D nguyên lý lò hơi (Đẳng cấp cao).\n2. Video vỡ lòng: Lò hơi là gì, Biomass là gì.\n3. Đánh vào túi tiền/Nỗi sợ: 8 Lãng phí khiến nhà máy mất tỷ đồng, Tại sao lò phát nổ.\n4. Khoe dự án thực tế kết hợp Short Video."],
    ["Chất lượng Hình ảnh", "Tuyệt đỉnh trong mảng B2B. Đổ tiền làm Animation 3D để giải phẫu máy móc. Âm thanh lồng tiếng chuyên nghiệp, đồ họa chữ trên video cực kỳ sạch sẽ và dễ đọc."],
    ["Tần suất Đăng tải", "Rất chăm chỉ. Cập nhật đều đặn 2-3 clip dài/tuần và đan xen Youtube Shorts."],
    ["Hiệu suất Kênh (Views)", "Độ lệch pha lớn. Các video Huyền thoại (Mô phỏng 3D) có tới 30K - 70K Views. Nhưng các video ra mắt gần đây chỉ lẹt đẹt 50 - 150 views. Tập khán giả cũ đang bị 'ngủ đông'."],
    ["Điểm mạnh (SWOT)", "Viết Tiêu đề/Thumbnail dạng 'Thôi miên' quá tốt (Giật tít: Cảnh báo Nổ, Đốt tiền). Dùng đồ họa 3D để đập tan sự mù mờ kỹ thuật, chốt sale với sếp lớn (những người mù kỹ thuật) cực kỳ dễ."],
    ["Điểm yếu 1: Kênh bị Lão hóa", "Lượng Sub ảo (39K Sub mà view mới ra chỉ 100). Thuật toán không còn phân phối video mới đến tệp khách cũ của họ nữa."],
    ["Điểm yếu 2: Phụ thuộc Search", "Khả năng ăn đề xuất tự nhiên của họ đang rất yếu. Gần như họ chỉ có view khi có người dùng chủ động vào ô tìm kiếm gõ 'Lò hơi là gì'."],
    ["Cơ hội cho phe ta", "Khách hàng của họ mất công xem video giáo dục dài 10 phút, thì lúc khách đang xem, phe ta hoàn toàn có thể chạy 'YouTube Ads Video' chèn ngang để hớt tay trên khách hàng của họ."],
    ["Đề xuất chiến lược", "Không dại gì mà đi đua làm Video 3D đắt đỏ với họ lúc này. Hãy tận dụng chính các Video triệu view của họ làm 'Bãi đáp' chạy Quảng Cáo YouTube In-stream (chạy nhắm thẳng vào kênh của Divi) với thông điệp giá cả/bảo hành tốt hơn để nẫng Lead."]
  ];

  // Ghi dữ liệu vào Sheet
  var startRow = 2;
  var range = sheet.getRange(startRow, 1, reportData.length, 2);
  range.setValues(reportData);

  // 3. Format dữ liệu
  // Header
  sheet.getRange(startRow, 1, 1, 2).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  
  // Cột Hạng mục
  sheet.getRange(startRow + 1, 1, reportData.length - 1, 1).setFontWeight("bold").setVerticalAlignment("top");
  
  // Cột Chi tiết
  sheet.getRange(startRow + 1, 2, reportData.length - 1, 1).setWrap(true).setVerticalAlignment("top");

  // Thay đổi kích thước cột
  sheet.setColumnWidth(1, 250);
  sheet.setColumnWidth(2, 650);

  // Thêm viền (Borders)
  sheet.getRange(1, 1, reportData.length + 1, 2).setBorder(true, true, true, true, true, true);
  
  Browser.msgBox("Đã tạo sheet phân tích YouTube Divi Group thành công!");
}
