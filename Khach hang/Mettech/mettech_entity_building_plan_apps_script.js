/**
 * Apps Script: Kế hoạch Xây dựng Thực thể (Entity Building) Siêu Chi Tiết cho Mettech
 * Chức năng: Tạo Sheet báo cáo riêng biệt cho Entity và GỘP Ô TỰ ĐỘNG cột Hạng Mục
 */

function createMettechEntityPlanSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Kế Hoạch Entity Mettech";
  var sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear();
  }

  // 1. Tiêu đề
  sheet.getRange("A1:C1").merge().setValue("KẾ HOẠCH XÂY DỰNG THỰC THỂ SỐ (INTERNET ENTITY) SIÊU CHI TIẾT - METTECH")
       .setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center")
       .setBackground("#21618C").setFontColor("white");

  // 2. Data
  var reportData = [
    ["Hạng mục", "Nền tảng / Nhiệm vụ", "Chi tiết triển khai (Checklist)"],
    
    // BƯỚC 1: NAP
    ["BƯỚC 1: Khóa chặt Dữ liệu NAP", "1. Đồng bộ 1 Tên thương hiệu duy nhất", "- Chốt 1 Tên chính thức (VD: Công ty Cổ phần Mettech Việt Nam). Tuyệt đối không viết tắt lộn xộn giữa các kênh."],
    ["BƯỚC 1: Khóa chặt Dữ liệu NAP", "2. Đồng bộ 1 Địa chỉ & 1 Hotline duy nhất", "- Dùng 1 Địa chỉ trùng 100% với Giấy phép kinh doanh (Kể cả dấu phẩy).\n- Chốt 1 số Hotline cố định làm định danh cho AI."],
    ["BƯỚC 1: Khóa chặt Dữ liệu NAP", "3. Đồng bộ Visual Entity (Nhận diện)", "- Tạo 1 Logo và 1 Banner chuẩn cho mọi mặt trận.\n- Áp dụng duy nhất 1 bộ hình ảnh này cho toàn bộ Facebook, YouTube, LinkedIn, X, Pinterest..."],
    
    // BƯỚC 2: MAPS & SOCIAL
    ["BƯỚC 2: Thống trị Brand Entity", "4. Xác minh & Tối ưu Google Maps", "- Xin mã PIN/Video call để xác minh Maps nhà máy Mettech.\n- Upload 50+ ảnh thực tế nhà máy, sản phẩm lò hơi."],
    ["BƯỚC 2: Thống trị Brand Entity", "5. Chiến dịch tăng Đánh giá 5 sao Map", "- Huy động nhân sự nội bộ đánh giá 5 sao kèm ảnh chụp làm việc.\n- Gửi SMS/Zalo nhờ khách hàng cũ review (Tặng voucher bảo trì).\n- Nhờ tài khoản Local Guide cấp 4+ review tăng Trust."],
    ["BƯỚC 2: Thống trị Brand Entity", "6. Phủ sóng Mạng Xã Hội (Social Profiles)", "- Đăng ký đồng loạt kênh: Facebook, YouTube, LinkedIn, X, Pinterest, Instagram.\n- Khai báo Bio chi tiết, chèn link web."],
    ["BƯỚC 2: Thống trị Brand Entity", "7. Phủ sóng Thư mục B2B (Citations)", "- Rải hồ sơ công ty lên Trang Vàng, hosocongty.\n- Đăng tin tuyển dụng trên TopCV, VietnamWorks (Google rất tin công ty có tuyển dụng thật)."],
    
    // BƯỚC 3: AUTHOR
    ["BƯỚC 3: Xây dựng Author Entity", "8. Profile Kỹ sư trưởng trên Web", "- Tạo trang 'Đội ngũ chuyên gia' trên website.\n- Cập nhật CV, bằng cấp, dự án của Kỹ sư trưởng.\n- Tên tác giả các bài viết chuẩn SEO phải là Kỹ sư trưởng."],
    ["BƯỚC 3: Xây dựng Author Entity", "9. Mạng lưới LinkedIn & Học thuật", "- Lập LinkedIn cho Kỹ sư trưởng, kết nối giới B2B nhà máy.\n- Đăng tải Báo cáo ngành/Checklist lên SlideShare, Scribd, Issuu."],
    
    // BƯỚC 4: PR
    ["BƯỚC 4: Digital PR (Báo chí)", "10. Booking Báo mạng chính thống", "- Mua 3-5 bài PR trên VnEconomy, CafeF, Báo Xây Dựng.\n- Tiêu đề chứa Keyword (Mettech - Giải pháp Lò hơi Biomass).\n- Phải có link trỏ về web Mettech để tăng sức mạnh."],
    
    // BƯỚC 5: SCHEMA
    ["BƯỚC 5: Schema Markup (Code)", "11. Dữ liệu có cấu trúc cho Web", "- Gắn Organization Schema (Khai báo Tên, Logo, Hotline, sameAs Mạng Xã Hội).\n- Gắn LocalBusiness Schema (Bản đồ, Tọa độ GPS chuẩn xác).\n- Gắn Person Schema (Khai báo Tác giả/Kỹ sư trưởng)."]
  ];

  var startRow = 2;
  var range = sheet.getRange(startRow, 1, reportData.length, 3);
  range.setValues(reportData);

  // 3. XỬ LÝ GỘP Ô (MERGE CELLS) TRÁNH TRÙNG LẶP CỘT HẠNG MỤC
  var currentCategory = "";
  var mergeStartRow = 0;
  
  for (var i = 1; i < reportData.length; i++) {
    var category = reportData[i][0];
    
    if (category !== currentCategory) {
      // Nếu có nhóm trước đó cần gộp (từ 2 dòng trở lên)
      if (mergeStartRow !== 0 && (i - mergeStartRow + 1) > 1) {
        var numRowsToMerge = i - mergeStartRow + 1;
        // startRow là dòng 2, mergeStartRow là index mảng (bắt đầu từ 1 cho data)
        sheet.getRange(startRow + mergeStartRow - 1, 1, numRowsToMerge, 1)
             .merge()
             .setVerticalAlignment("middle");
      }
      currentCategory = category;
      mergeStartRow = i + 1;
    }
  }
  
  // Gộp nhóm cuối cùng
  if (mergeStartRow !== 0 && (reportData.length - mergeStartRow + 1) > 1) {
    var numRowsToMergeLast = reportData.length - mergeStartRow + 1;
    sheet.getRange(startRow + mergeStartRow - 1, 1, numRowsToMergeLast, 1)
         .merge()
         .setVerticalAlignment("middle");
  }

  // 4. Format
  sheet.getRange(startRow, 1, 1, 3).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  sheet.getRange(startRow + 1, 1, reportData.length - 1, 3).setWrap(true).setVerticalAlignment("middle");
  sheet.getRange(startRow + 1, 1, reportData.length - 1, 1).setFontWeight("bold");

  sheet.setColumnWidth(1, 200);
  sheet.setColumnWidth(2, 250);
  sheet.setColumnWidth(3, 500);

  sheet.getRange(1, 1, reportData.length + 1, 3).setBorder(true, true, true, true, true, true);
  Browser.msgBox("Đã tạo/cập nhật sheet Kế hoạch Entity (Gộp ô tự động) cho Mettech!");
}
