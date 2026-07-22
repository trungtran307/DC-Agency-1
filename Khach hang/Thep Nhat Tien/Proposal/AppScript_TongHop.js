/**
 * Script tự động tạo toàn bộ các bảng Đề Xuất (Master Plan, Action Plan, Nhân sự, Ngân sách) 
 * thành các Sheet (Tab) riêng biệt trên Google Sheets.
 */
function taoToanBoBangDeXuat() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. TẠO SHEET MASTER PLAN
  var sheetMaster = insertOrGetSheet(ss, "Master Plan");
  sheetMaster.clear();
  var headerMaster = ["Hạng mục", "Thông điệp / Nội dung cốt lõi", "Kênh triển khai", "Mục tiêu (KPIs / Kết quả)"];
  sheetMaster.appendRow(headerMaster);
  sheetMaster.getRange("A1:D1").setFontWeight("bold").setBackground("#002060").setFontColor("white");
  var dataMaster = [
    ["Tái định vị Thương hiệu", "Concept Logo Hoa Sen Thép. Màu Xanh Navy & Cam", "Nhận diện Thương hiệu", "Xây dựng niềm tin chuyên gia B2B/B2C"],
    ["Pillar 1: Uy tín Bảo chứng", "Giấy chứng nhận CO/CQ, Cân dem. 3 phút kiểm tra thép móng", "Website, Fanpage", "Đập tan nỗi lo thép thiếu, thép non"],
    ["Pillar 2: Tốc độ Logistic", "Hình ảnh, Video đội xe cẩu. Sáng gọi trưa có mặt", "TikTok, Fanpage", "Cam kết tiến độ nhanh nhất cho thầu thợ"],
    ["Pillar 3: Thấu hiểu Địa phương", "Review các công trình tiêu biểu tại Hải Phòng", "TikTok, Fanpage", "Định vị Local King tại Hải Phòng"],
    ["SEO Website & Tối ưu AI", "Tối ưu từ khóa B2B, chuẩn hóa nội dung tìm kiếm", "Website, Search", "Lên top tìm kiếm, hứng khách hàng B2B tra cứu giá"],
    ["Quảng cáo Đa nền tảng", "Nhận tư vấn dự toán miễn phí, thông tin ưu đãi xe cẩu", "Facebook Ads, TikTok Ads", "Thu thập SĐT / Lead chất lượng cho Sale"]
  ];
  sheetMaster.getRange(2, 1, dataMaster.length, dataMaster[0].length).setValues(dataMaster);
  sheetMaster.autoResizeColumns(1, 4);

  // 2. TẠO SHEET ACTION PLAN
  var sheetAction = insertOrGetSheet(ss, "Action Plan 3 Tháng");
  sheetAction.clear();
  var headerAction = ["Giai đoạn", "Tháng", "Mục tiêu chính", "Các công việc thực thi trọng điểm"];
  sheetAction.appendRow(headerAction);
  sheetAction.getRange("A1:D1").setFontWeight("bold").setBackground("#002060").setFontColor("white");
  var dataAction = [
    ["GIAI ĐOẠN 1: SETUP NỀN MÓNG", "Tháng 1", "Xây dựng hiện diện chuyên nghiệp", "- Chốt Logo & Brand Guideline\n- Tối ưu Website SEO & Đề xuất AI\n- Xây kênh TikTok cơ bản\n- Quay dựng 5 Video kịch bản cốt lõi"],
    ["GIAI ĐOẠN 2: BÙNG NỔ QUÉT LEAD", "Tháng 2", "Đổ ngân sách lấy Data KH", "- Chạy FB Lead Ads & TikTok Ads\n- Phủ sóng video review công trình\n- Treo biển bạt Hiflex cho 10-15 đại lý"],
    ["GIAI ĐOẠN 3: TỐI ƯU HÓA", "Tháng 3", "Chuyển đổi Hợp đồng & Tinh chỉnh", "- Sale chốt Deal & Gửi báo giá qua Social/TikTok\n- Thu thập Video Testimonial thực tế\n- Retargeting bám đuổi KH tiềm năng"]
  ];
  sheetAction.getRange(2, 1, dataAction.length, dataAction[0].length).setValues(dataAction);
  sheetAction.getRange(2, 4, dataAction.length, 1).setWrap(true);
  sheetAction.autoResizeColumns(1, 3);
  sheetAction.setColumnWidth(4, 400);

  // 3. TẠO SHEET NHÂN SỰ
  var sheetTeam = insertOrGetSheet(ss, "Dự Kiến Nhân Sự");
  sheetTeam.clear();
  var headerTeam = ["STT", "Chức vụ / Vị trí", "Số lượng", "Đội nhóm", "Nhiệm vụ chính"];
  sheetTeam.appendRow(headerTeam);
  sheetTeam.getRange("A1:E1").setFontWeight("bold").setBackground("#002060").setFontColor("white");
  var dataTeam = [
    [1, "Project Manager", 1, "Quản lý", "Chịu trách nhiệm tổng thể tiến độ và chất lượng dự án. Đầu mối liên hệ với Nhật Tiến."],
    [2, "Content Video", 1, "Content Team", "Lên kịch bản chi tiết cho chuỗi Video TikTok/Reels thực tế."],
    [3, "Content Social/SEO", 1, "Content Team", "Viết bài chăm sóc Fanpage và tối ưu bài viết chuẩn SEO Website."],
    [4, "Cameraman", 1, "Media Team", "Khảo sát và quay phim thực tế tại kho bãi, công trình."],
    [5, "Video Editor", 1, "Media Team", "Cắt ghép, hậu kỳ, tạo hiệu ứng giật gân cho chuỗi Video."],
    [6, "Graphic Designer", 1, "Media Team", "Thiết kế ấn phẩm tĩnh, Thumbnail Video, hệ thống Biển bạt điểm bán."],
    [7, "Performance Ads Specialist", 1, "Ads Team", "Lên chiến dịch, tối ưu hóa ngân sách quảng cáo trên FB/TikTok, đo lường CPL."]
  ];
  sheetTeam.getRange(2, 1, dataTeam.length, dataTeam[0].length).setValues(dataTeam);
  sheetTeam.autoResizeColumns(1, 5);
  sheetTeam.appendRow(["", "Tổng lực lượng chuyên trách:", 7, "", ""]);
  sheetTeam.getRange(sheetTeam.getLastRow(), 2, 1, 2).setFontWeight("bold").setFontColor("#FF9900");

  // 4. TẠO SHEET NGÂN SÁCH
  var sheetBudget = insertOrGetSheet(ss, "Ngân Sách Dự Kiến");
  sheetBudget.clear();
  var headerBudget = ["Hạng mục", "Chi phí Dự kiến (VNĐ)", "Loại chi phí", "Ghi chú"];
  sheetBudget.appendRow(headerBudget);
  sheetBudget.getRange("A1:D1").setFontWeight("bold").setBackground("#002060").setFontColor("white");
  var dataBudget = [
    ["Thiết kế Logo, cẩm nang và bộ nhận diện", 29999000, "Setup Khởi tạo", "Thu 1 lần duy nhất"],
    ["Quản trị Fanpage", 9500000, "Cố định hàng tháng", "Phủ nội dung nền tảng"],
    ["Quản trị kênh TikTok", 2500000, "Cố định hàng tháng", "Tối ưu thuật toán, phân phối video"],
    ["SEO Website & Tối ưu AI", 20500000, "Cố định hàng tháng", "Xây dựng nền móng tìm kiếm tự nhiên"],
    ["Sản xuất Video Content", 12500000, "Cố định hàng tháng", "Quay dựng, Edit video chuyên gia"],
    ["Quảng cáo Đa kênh (Mức Cơ bản)", 15000000, "Biến đổi (Tùy chọn Ads)", "Facebook Lead Ads, TikTok Ads"],
    ["Quảng cáo Đa kênh (Mức Bùng nổ)", 50000000, "Biến đổi (Tùy chọn Ads)", "Mục tiêu quét sạch Lead toàn khu vực"]
  ];
  sheetBudget.getRange(2, 1, dataBudget.length, dataBudget[0].length).setValues(dataBudget);
  sheetBudget.autoResizeColumns(1, 4);
  sheetBudget.getRange(2, 2, dataBudget.length, 1).setNumberFormat("#,##0");
  sheetBudget.appendRow(["", "", "", ""]);
  sheetBudget.appendRow(["Tổng Mức Đầu Tư (Phương án An Toàn):", 89999000, "", "Setup + Cố định + Ads 15Tr"]);
  sheetBudget.appendRow(["Tổng Mức Đầu Tư (Phương án Bùng Nổ):", 124999000, "", "Setup + Cố định + Ads 50Tr"]);
  var lastRow = sheetBudget.getLastRow();
  sheetBudget.getRange(lastRow - 1, 1, 2, 2).setFontWeight("bold").setFontColor("#FF9900");
  sheetBudget.getRange(lastRow - 1, 2, 2, 1).setNumberFormat("#,##0");

  SpreadsheetApp.getUi().alert("Đã tạo thành công 4 Sheet: Master Plan, Action Plan, Nhân Sự và Ngân Sách!");
}

// Hàm hỗ trợ kiểm tra xem Sheet đã tồn tại chưa, nếu chưa thì tạo mới
function insertOrGetSheet(ss, sheetName) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  return sheet;
}
