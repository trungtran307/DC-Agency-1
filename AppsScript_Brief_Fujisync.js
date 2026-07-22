/**
 * Google Apps Script - TẠO VÀ ĐỊNH DẠNG MẪU CLIENT BRIEF FUJISYNC HẢI PHÒNG (ĐÃ ĐIỀN ĐỦ)
 * Giao diện sang trọng: Obsidian & Amber Gold
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S) và chọn hàm "createFujisyncCompleteBriefSheet" để chạy.
 * 5. Một sheet mới có tên "Brief Fujisync" sẽ được tạo ra với đầy đủ thông tin định dạng đẹp mắt.
 */

function createFujisyncCompleteBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Brief Fujisync";
  var sheet = ss.getSheetByName(sheetName);

  // Khắc phục lỗi "Không thể xóa tất cả trang tính" bằng cách tạo sheet tạm trước khi xóa
  if (sheet) {
    var tempSheet = ss.insertSheet("temp_fujisync_sheet_holder");
    ss.deleteSheet(sheet);
    sheet = ss.insertSheet(sheetName);
    ss.deleteSheet(tempSheet);
  } else {
    sheet = ss.insertSheet(sheetName);
  }

  // Thiết lập phông chữ đồng bộ cho toàn bộ bảng tính
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");

  // 1. Định dạng chiều rộng các cột (rộng rãi, chuyên nghiệp)
  sheet.setColumnWidth(1, 60);   // STT
  sheet.setColumnWidth(2, 350);  // Tiêu chí khảo sát
  sheet.setColumnWidth(3, 750);  // Nội dung phản hồi từ Client (Fujisync)

  // 2. Dữ liệu Brief Fujisync đã điền đủ thông tin thật qua nghiên cứu đa kênh & định hướng chiến lược
  // Lưu ý số điện thoại được thêm dấu nháy đơn (') phía trước để ép định dạng văn bản (không mất số 0)
  // Chú ý Quy tắc: Sử dụng dấu chấm phẩy (;) trong công thức HYPERLINK cho Locale Việt Nam
  var data = [
    ["CLIENT BRIEFING - THƯƠNG HIỆU: FUJISYNC HẢI PHÒNG", "", ""],
    ["Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số", "", ""],
    ["", "", ""],
    ["I. THÔNG TIN CHUNG THƯƠNG HIỆU", "", ""],
    ["1", "Tên doanh nghiệp/Thương hiệu", "Fujisync Hải Phòng (Công ty TNHH Thương mại và Xuất nhập khẩu Fujisync)"],
    ["2", "Sản phẩm/Ngành hàng kinh doanh", "Ghế massage trị liệu chuyên sâu (Sản phẩm chủ lực)."],
    ["3", "Mô hình vận hành", "Chuỗi showroom trải nghiệm tại Hải Phòng và các khu vực lân cận."],
    ["4", "Người đại diện làm việc", "Anh Trần Văn Biên (Chủ Doanh Nghiệp)"],
    ["5", "Địa chỉ Showroom", "Showroom 1: 59 Tôn Đức Thắng, Lê Chân, Hải Phòng\nShowroom 2: 466 Võ Nguyên Giáp, Lê Chân, Hải Phòng"],
    ["6", "Số điện thoại liên hệ", "'0836579111"],
    ["7", "Website hiện tại", '=HYPERLINK("https://fujisync.vn/"; "Fujisync Việt Nam")'],
    ["8", "Facebook Fanpage chính", '=HYPERLINK("https://www.facebook.com/ghemassagefujiwaga59tonducthang"; "Ghế Massage Nhật Bản - Fujisync Hải Phòng")'],
    ["9", "Kênh Youtube hỗ trợ", '=HYPERLINK("https://www.youtube.com/@fujisync"; "Fujisync Channel")'],
    ["II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI", "", ""],
    ["1", "Mục tiêu Chiến dịch", "• Mục tiêu cốt lõi: Thu Lead chất lượng (đăng ký đo chỉ số sức khỏe trực tiếp tại showroom, đăng ký nhận tư vấn và trải nghiệm ghế).\n• Định hướng kênh Facebook: Chỉ tập trung phát triển 1 Fanpage Facebook duy nhất, dồn lực chạy quảng cáo Facebook (Ads) để thu hút khách hàng tiềm năng kiếm lead. Không làm mô hình đa trang.\n• KPI mong muốn: Tối thiểu 150 Lead chất lượng/tháng tại Hải Phòng; tỷ lệ khách đăng ký đến showroom trải nghiệm thực tế đạt từ 30% trở lên."],
    ["2", "Sản phẩm & Lợi thế Cạnh tranh", "• Đặc thù sản phẩm: Giá trị đơn hàng trung bình từ 15 triệu - hơn 30 triệu/lần mua sắm. Hàng có độ bền cao, vòng đời dài dẫn đến tỷ lệ mua lại cực kỳ thấp. Do đó chiến dịch marketing bắt buộc phải liên tục tiếp cận và khai phá tệp khách hàng mới.\n• Lợi thế bán hàng độc nhất (USP):\n- Công nghệ massage sóng âm trị liệu độc quyền (Sonic Wave / MedSonic): Rung động cơ học truyền sâu qua mô, tác động trực tiếp hệ xương khớp, giảm đau vượt trội so với con lăn silicone thông thường.\n- Dịch vụ hậu mãi dài: Bảo hành chính hãng lên tới 6 năm, bảo trì định kỳ miễn phí tại nhà 6 tháng/lần trọn đời.\n• Điểm yếu lớn nhất:\n- Nhận diện thương hiệu tại Hải Phòng còn khá mới mẻ.\n- Hình ảnh truyền thông hiện tại chủ yếu sử dụng AI thiết kế (chỉ có tính thẩm mỹ bề mặt, thiếu tính thực tế và ứng dụng thực chiến).\n- Chi phí quảng cáo đang quá lớn, chiếm đến 90% ngân sách marketing, khiến doanh nghiệp bị phụ thuộc nặng nề vào quảng cáo trả phí của Facebook."],
    ["3", "Chân dung Khách hàng", "• Tệp khách hàng mục tiêu:\n- Tệp 1 (Trung - cao niên 50+ tuổi): Đau mỏi xương khớp, vai gáy, cột sống, mất ngủ kéo dài. Cần chiếc ghế đấm bóp êm ái, hoạt động an toàn, dễ dùng (giọng nói tiếng Việt).\n- Tệp 2 (Người trẻ thành đạt 28-45 tuổi mua báo hiếu cha mẹ): Tài chính tốt, bận rộn, muốn bày tỏ sự hiếu thảo bằng quà tặng sức khỏe chất lượng, bảo hành uy tín tại nhà.\n- Tệp 3 (Phụ nữ sau sinh & Dân văn phòng): Stress căng thẳng, mỏi lưng hông, cần 15-20 phút thư giãn tại nhà.\n• Nỗi đau thầm kín (Pain Points):\n- Lo ngại mua phải ghế gắn mác \"Nhật Bản\" giả tạo (thực chất là hàng OEM chất lượng kém).\n- Sợ con lăn đấm bóp quá mạnh làm tổn thương khớp của người già.\n- Sợ chế độ bảo hành mập mờ, khi ghế hỏng hóc gọi không ai đến bảo dưỡng.\n• Mong muốn lớn nhất (Desires): Được ngồi thử trải nghiệm trước khi mua; dịch vụ sửa chữa bảo trì nhanh chóng ngay tại Hải Phòng."],
    ["4", "Bối cảnh Thị trường & Đối thủ", "• Top 3 đối thủ cạnh tranh tại Hải Phòng:\n1. Kingsport Hải Phòng: Có 6 showroom rộng khắp. Chạy Ads lớn, Mega Live liên tục, định vị thương hiệu quốc dân giá rẻ.\n2. Ohari Hải Phòng: Showroom tại 29 Hồ Sen (Lê Chân) và 733 Trường Chinh (Kiến An). Định vị \"Ghế massage nội địa Nhật Bản\" bền bỉ.\n3. Toshiko Hải Phòng: Showroom tại 120 Trần Nguyên Hãn. Định vị sản phẩm trị liệu công nghệ Nhật đa dạng phân khúc giá.\n• Sự khác biệt định vị (Vũ khí): Có thể tính phương án Đẩy mạnh truyền thông khác biệt phong cách \"Điện Máy Xanh\" thân thiện, gần gũi. Không đi theo lối mòn giật gân, giảm giá sốc mà tập trung định vị khác biệt bằng trải nghiệm chân thực, dịch vụ tận tâm và chăm sóc sức khỏe trọn đời."],
    ["5", "Ngân sách & Lộ trình triển khai", "• Tổng ngân sách chiến dịch: Dưới 100.000.000 VNĐ/tháng.\n• Phân bổ ngân sách:\n- Ngân sách chạy Ads Facebook: Cố định 50.000.000 VNĐ/tháng (chiếm tối đa 50% tổng ngân sách nhằm giảm dần sự phụ thuộc vào quảng cáo Facebook về lâu dài).\n- Ngân sách sản xuất & vận hành (50.000.000 VNĐ): Dành cho thiết kế bộ nhận diện thương hiệu (Brand Guideline), thuê Designer chuyên nghiệp thiết kế hình ảnh/video thực tế (dừng việc lạm dụng AI) và tổ chức sự kiện.\n• Thời gian triển khai: 6 tháng cuối năm, chia làm 2 giai đoạn (mỗi giai đoạn 3 tháng):\n- Giai đoạn 1 (3 tháng đầu) - Chuẩn hóa Nền tảng & Tạo phễu: Thiết kế Brand Guideline, chuẩn hóa duy nhất 1 Fanpage Facebook chính để chạy Ads thu lead, và tối ưu hóa quy trình sản xuất hình ảnh thực tế.\n- Giai đoạn 2 (3 tháng cuối) - Bứt phá & Tối ưu chi phí tự nhiên: Có thể tính phương án đẩy mạnh truyền thông khác biệt phong cách \"Điện Máy Xanh\" thân thiện, gần gũi; đẩy mạnh Referral Marketing để tối ưu chi phí thu lead."],
    ["III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH", "", ""],
    ["1", "Phong cách truyền thông & Nhận diện", "• Phong cách truyền thông (Brand Voice): Thân thiện, gần gũi (nếu triển khai theo hướng Điện Máy Xanh) kết hợp sự chuyên nghiệp, ấm áp, thấu hiểu y khoa.\n• Nhận diện thương hiệu: Bắt buộc thiết kế bộ nhận diện thương hiệu hoàn chỉnh (Brand Guideline) đồng bộ cho toàn hệ thống.\n• Định hướng thiết kế hình ảnh/video: Dừng việc lạm dụng thiết kế AI thuần túy. Yêu cầu Designer chuyên nghiệp thiết kế hình ảnh thực tế, có tính ứng dụng cao. Sản xuất các video review thực tế sản phẩm tại showroom Hải Phòng để tăng lòng tin.\n• Tông màu khuyến nghị: Xanh dương (Blue) tạo cảm giác an tâm, chuyên nghiệp, gắn liền với công nghệ y tế/sức khỏe.\n• Cấm kỵ: Tuyệt đối không giật tít câu view rẻ tiền hoặc nói quá tính năng y khoa của ghế massage."]
  ];

  // 3. Đổ dữ liệu vào sheet
  sheet.getRange(1, 1, data.length, 3).setValues(data);

  // 4. Định dạng Banner Tiêu đề chính (Dòng 1) - Obsidian & Amber Gold
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setBackground("#0f172a"); // Nền tối Obsidian
  titleCell.setFontColor("#f59e0b"); // Chữ vàng hổ phách Amber Gold
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 50);

  // Banner Tiêu đề phụ (Dòng 2)
  sheet.getRange("A2:C2").merge();
  var subtitleCell = sheet.getRange("A2");
  subtitleCell.setBackground("#1e293b"); // Slate đậm
  subtitleCell.setFontColor("#cbd5e1"); // Xám sáng
  subtitleCell.setFontStyle("italic");
  subtitleCell.setFontSize(10);
  subtitleCell.setHorizontalAlignment("center");
  subtitleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(2, 25);

  // Hàng 3 để trống làm khoảng thở
  sheet.setRowHeight(3, 15);

  // 5. Định dạng các Header của Section chính (Hàng 4, Hàng 14, Hàng 20)
  var sectionRows = [4, 14, 20];
  for (var i = 0; i < sectionRows.length; i++) {
    var r = sectionRows[i];
    sheet.getRange(r, 1, 1, 3).merge()
         .setBackground("#334155") // Slate trung bình
         .setFontColor("#f8fafc")  // Chữ trắng sáng
         .setFontWeight("bold")
         .setFontSize(11)
         .setVerticalAlignment("middle")
         .setHorizontalAlignment("left");
    sheet.setRowHeight(r, 30);
  }

  // 6. Định dạng hàng dữ liệu
  var dataRows = [5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 21];
  sheet.getRange(4, 1, data.length - 3, 3).setVerticalAlignment("top").setWrap(true);

  // Căn giữa cột STT
  sheet.getRange("A5:A13").setHorizontalAlignment("center");
  sheet.getRange("A15:A19").setHorizontalAlignment("center");
  sheet.getRange("A21").setHorizontalAlignment("center");

  // Định dạng in đậm cột Tiêu chí (Cột B)
  sheet.getRange("B5:B13").setFontWeight("bold").setFontColor("#475569");
  sheet.getRange("B15:B19").setFontWeight("bold").setFontColor("#475569");
  sheet.getRange("B21").setFontWeight("bold").setFontColor("#475569");

  // Định dạng số điện thoại ở cột C hàng 10 là kiểu text
  sheet.getRange(10, 3).setNumberFormat("@");

  // Áp dụng Zebra striping (Màu nền xen kẽ nhẹ nhàng) cho các dòng dữ liệu để tăng tính thẩm mỹ
  for (var k = 0; k < dataRows.length; k++) {
    var r = dataRows[k];
    var rowRange = sheet.getRange(r, 1, 1, 3);
    if (k % 2 === 0) {
      rowRange.setBackground("#ffffff");
    } else {
      rowRange.setBackground("#f8fafc"); // Xám cực nhạt
    }
  }

  // 7. Kẻ viền (Border) màu xám mờ tinh tế
  var borderRange = sheet.getRange(4, 1, data.length - 3, 3);
  borderRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);

  // 8. Tự động điều chỉnh chiều cao của dòng dữ liệu để không bao giờ bị khuất chữ
  // Không đặt cứng chiều cao cho các dòng dữ liệu chứa nội dung dài, Google Sheets sẽ tự co giãn.
  
  SpreadsheetApp.flush();
  Logger.log("Đã cập nhật thành công Brief Fujisync!");
}
