function xuatPlan3ThangFujisync() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Kế Hoạch 3 Tháng";
  var sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear(); 
  }

  // 1. Cấu hình tiêu đề lớn
  sheet.getRange("A1:C1").merge().setValue("KẾ HOẠCH TRIỂN KHAI TRUYỀN THÔNG 3 THÁNG - FUJISYNC HẢI PHÒNG");
  sheet.getRange("A1").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle").setBackground("#1C4587").setFontColor("#FFFFFF");
  sheet.setRowHeight(1, 40);

  // 2. Data Mảng (Bóc tách chi tiết tác vụ, bổ sung Quản trị Đa Nền Tảng Tháng 1)
  var rawData = [
    ["THÁNG 1: TÁI THIẾT HỆ THỐNG & KHỞI CHẠY (Bản địa hóa 100%)", "", ""],
    ["", "Mục tiêu Tháng 1", "Gom toàn bộ các công việc setup, chuẩn hóa nền móng và sản xuất nội dung cốt lõi vào một tháng để đưa hệ thống vào guồng vận hành ngay lập tức."],
    ["1", "Hạng mục Chuẩn hóa Thương hiệu", "• Thiết lập Brand Guideline: Quy chuẩn đồng bộ Tone màu (Điện Máy Xanh), Font chữ thiết kế, Giọng điệu chân chất Hải Phòng.\n• Thiết kế Visual Fanpage: Làm lại Ảnh bìa (Cover) có hình showroom/xe tải, Avatar chuyên nghiệp, khung viền (Frame) bài post.\n• Tối ưu Thông tin Page: Viết lại Bio, ghim Maps, Hotline, đóng gói Shop. (Tuyệt đối giữ nguyên 100% bài cũ để bảo toàn uy tín)."],
    ["2", "Hạng mục Sản xuất Nội dung", "Gói Quản trị Nâng cao (30 Bài) & Gói Sản xuất (30 Video) phân bổ theo Pillar:\n• 40% Siêu bản địa (12 Bài + 12 Video): Nhật ký giao hàng ngõ hẻm; Testimonial mộc mạc từ khách cũ; Check-in showroom.\n• 30% Dịch vụ 4H (9 Bài + 9 Video): Truyền thông cam kết 4h tận giường; Series \"Chuyện nghề áo xanh\" quay thợ lúi húi bảo dưỡng ghế.\n• 30% Sản phẩm thật (9 Bài + 9 Video): Tuyến bài bóc trần giá ảo; Series Góc chuyên gia Local; Review phím cơ học cho người già."],
    ["3", "Hạng mục Quản trị Đa Nền Tảng", "• Quản trị Facebook (Fanpage): Phân phối 30 bài viết và video. Tối ưu Hashtag, Keyword. Quản lý bình luận, seeding điều hướng nội bộ.\n• Quản trị TikTok: Thiết lập kênh (Avatar, Bio). Tối ưu 30 Video ngắn sang định dạng dọc (9:16). Bắt trend âm nhạc, cập nhật hashtag địa phương để kéo traffic tự nhiên.\n• Quản trị YouTube: Khởi tạo kênh chuẩn SEO (Banner, mô tả). Phân phối Video Testimonial bản ngang & YouTube Shorts. Thiết kế Thumbnail, tối ưu tiêu đề đón đầu tìm kiếm tự nhiên."],
    ["4", "Hạng mục Quảng cáo & Vận hành", "• Tiếp nhận & Audit: Nhận tài khoản Ads, cài đặt Pixel/API, kiểm tra lịch sử tệp khách cũ.\n• Chạy Ads Testing: Chạy mồi (Tương tác & Tin nhắn) nhắm mục tiêu 10km quanh Tôn Đức Thắng để tìm ra tệp khách hàng lõi.\n• Vận hành nội bộ: Ra quy chế bắt buộc thợ đi giao/sửa máy phải dùng điện thoại quay 15s video nhà khách kèm feedback."],

    ["THÁNG 2: BÙNG NỔ OFFLINE & TỐI ƯU HIỆU SUẤT", "", ""],
    ["", "Mục tiêu Tháng 2", "Kéo traffic từ Online về điểm bán (O2O). Khoe dịch vụ hậu mãi và đánh giá, tối ưu lại chiến dịch Ads để giảm CPL (Giá 1 tin nhắn)."],
    ["1", "Hạng mục Sự kiện Offline", "• Lên kịch bản Event: Thiết kế sự kiện \"Tuần Lễ Trải Nghiệm - 4 Giờ Tận Giường\" tại showroom 59 Tôn Đức Thắng.\n• Thiết kế POSM: Agency thiết kế trọn bộ Standee, Băng rôn, Thẻ quà tặng (Voucher xịt dưỡng ghế) để đón khách."],
    ["2", "Hạng mục Sản xuất Nội dung", "Duy trì tỷ trọng (12 Bản địa, 9 Dịch vụ, 9 Sản phẩm) cho 30 Bài & 30 Video:\n• Tác vụ trọng tâm: Bơm mạnh nội dung cập nhật không khí sự kiện offline và đẩy mạnh Series \"Chuyện nghề áo xanh\" (thợ bảo dưỡng ghế nhà khách) để đập tan nỗi lo \"ngâm\" bảo hành của đối thủ."],
    ["3", "Hạng mục Quảng cáo & Vận hành", "• Tối ưu Ads: Đánh giá tệp Tháng 1, loại bỏ tệp \"rác\", dồn ngân sách vào chiến dịch ra đơn/tin nhắn chất lượng.\n• Ads Drive-to-Store: Chạy chiến dịch kéo khách hàng lân cận đến sự kiện Offline nhận quà.\n• Retargeting Ads: Chạy bám đuổi (Re-marketing) vào những khách đã xem video Testimonial trên 15s ở Tháng 1."],

    ["THÁNG 3: CHIẾN DỊCH VIRAL \"CÚ LỪA 35 TRIỆU\" & CHỐT SALE", "", ""],
    ["", "Mục tiêu Tháng 3", "Tạo tiếng vang (Viral) bóc trần sự thật ngành ghế massage. Duy trì Ads kéo Lead để chốt Sale cuối phễu."],
    ["1", "Hạng mục Chiến dịch Viral Độc đáo", "• Tác vụ: Viết kịch bản, quay dựng 01 Video Viral dạng Short-Drama hài hước bóc trần chiêu trò \"Giảm Giá 35 Triệu\".\n• Thông điệp chốt hạ: Fujisync bán đúng giá trị trị liệu thật, từ chối tham gia cuộc đua làm giá ảo."],
    ["2", "Hạng mục Sản xuất Nội dung", "Điều chỉnh tỷ trọng nguồn lực:\n• Xuất bản 01 Video Viral trọng điểm (Đầu tư kỹ về kịch bản, diễn xuất, kỹ xảo).\n• Duy trì 30 Bài viết + 15 Video ngắn: Giảm tải video hàng ngày để dồn nhân sự/nguồn lực quay Video Viral, vẫn đảm bảo tương tác kéo Lead."],
    ["3", "Hạng mục Quảng cáo & Vận hành", "• Phân bổ Ads Viral: Chạy Video Views/Reach đẩy video Viral phủ sóng toàn Hải Phòng. Chạy Chuyển đổi tung Combo \"Quà tặng báo hiếu\" để hứng Lead.\n• Vận hành Referral: Telesale gọi hỏi thăm khách mua ở Tháng 1. Thợ đến vệ sinh ghế kết hợp nhờ khách giới thiệu bạn bè, kích hoạt truyền miệng."]
  ];

  // 3. Đổ dữ liệu và Format
  var startRow = 3;
  
  for (var i = 0; i < rawData.length; i++) {
    var row = rawData[i];
    var isMainHeader = (row[1] === "" && row[2] === ""); // Hàng Tháng (Merge 3 cột)
    var isSubHeader = (row[0] === ""); // Hàng Mục tiêu
    
    sheet.getRange(startRow + i, 1).setValue(row[0]);
    sheet.getRange(startRow + i, 2).setValue(row[1]);
    sheet.getRange(startRow + i, 3).setValue(row[2]);

    var range = sheet.getRange(startRow + i, 1, 1, 3);
    range.setVerticalAlignment("top").setWrap(true);
    range.setBorder(true, true, true, true, true, true);

    if (isMainHeader) {
      sheet.getRange(startRow + i, 1, 1, 3).merge();
      sheet.getRange(startRow + i, 1).setFontWeight("bold").setBackground("#2B5C9D").setFontColor("#FFFFFF");
    } else if (isSubHeader) {
      sheet.getRange(startRow + i, 1).setBackground("#F8F9FA");
      sheet.getRange(startRow + i, 2).setFontStyle("italic").setFontWeight("bold").setBackground("#E2E8F0").setFontColor("#1A365D");
      sheet.getRange(startRow + i, 3).setFontStyle("italic").setBackground("#E2E8F0").setFontColor("#1A365D");
    } else {
      sheet.getRange(startRow + i, 1).setHorizontalAlignment("center").setFontWeight("bold");
      sheet.getRange(startRow + i, 2).setFontWeight("bold").setBackground("#F0F4F8");
    }
  }

  // 4. Set độ rộng cột
  sheet.setColumnWidth(1, 60);  
  sheet.setColumnWidth(2, 280); 
  sheet.setColumnWidth(3, 650); 
}
