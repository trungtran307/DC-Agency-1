/**
 * Script tự động tạo bảng Kế Hoạch Thực Thi (Action Plan 3 Tháng) trên Google Sheets
 * Lưu ý: Code này sẽ tự động tạo một tab mới tên là "Action Plan 3 Tháng"
 */
function taoBangActionPlan3Thang() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Action Plan 3 Tháng";
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  sheet.clear();
  
  // Thiết lập tiêu đề
  var headers = ["Giai đoạn", "Tháng", "Mục tiêu chính", "Các công việc thực thi trọng điểm"];
  sheet.appendRow(headers);
  sheet.getRange("A1:D1").setFontWeight("bold").setBackground("#002060").setFontColor("white");
  
  // Dữ liệu Action Plan
  var data = [
    ["GIAI ĐOẠN 1: SETUP NỀN MÓNG", "Tháng 1", "Xây dựng hiện diện chuyên nghiệp", "- Chốt Logo & Brand Guideline\n- Tối ưu Website SEO & Đề xuất AI\n- Xây kênh TikTok cơ bản\n- Quay dựng 5 Video kịch bản cốt lõi"],
    ["GIAI ĐOẠN 2: BÙNG NỔ QUÉT LEAD", "Tháng 2", "Đổ ngân sách lấy Data KH", "- Chạy FB Lead Ads & TikTok Ads\n- Phủ sóng video review công trình\n- Treo biển bạt Hiflex cho 10-15 đại lý"],
    ["GIAI ĐOẠN 3: TỐI ƯU HÓA", "Tháng 3", "Chuyển đổi Hợp đồng & Tinh chỉnh", "- Sale chốt Deal & Gửi báo giá qua Social/TikTok\n- Thu thập Video Testimonial thực tế\n- Retargeting bám đuổi KH tiềm năng"]
  ];
  
  // Đổ dữ liệu
  sheet.getRange(2, 1, data.length, data[0].length).setValues(data);
  
  // Định dạng hiển thị Wrap Text
  sheet.getRange(2, 4, data.length, 1).setWrap(true);
  sheet.autoResizeColumns(1, 3);
  sheet.setColumnWidth(4, 400); // Mở rộng cột chi tiết công việc
}
