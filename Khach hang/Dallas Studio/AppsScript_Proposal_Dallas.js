/**
 * Google Apps Script - BẢNG ĐỀ XUẤT CHIẾN LƯỢC DALLAS STUDIO (PROPOSAL)
 * Cập nhật: Đầy đủ chi tiết 100% nội dung giống như bản Markdown.
 */

function createDallasProposalSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Proposal Dallas Studio";
  
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear();
  }
  
  // Xóa định dạng cũ
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  wholeSheet.setBackground("white");
  
  // Màu thương hiệu Dallas Studio
  var primaryColor = "#5a4647"; // Nâu ấm/Sô-cô-la sẫm
  var secondaryColor = "#fffaee"; // Kem nhạt
  
  // ==========================================
  // HEADER & THÔNG TIN CHUNG
  // ==========================================
  sheet.getRange("A1:E2").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("BẢNG ĐỀ XUẤT CHIẾN LƯỢC MARKETING TỔNG THỂ\nTHƯƠNG HIỆU: DALLAS STUDIO");
  titleCell.setFontWeight("bold");
  titleCell.setFontSize(14);
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  titleCell.setBackground(primaryColor);
  titleCell.setFontColor("white");
  
  sheet.getRange("A3:E3").merge().setValue("Đơn vị tư vấn: Đất Cảng Agency").setFontStyle("italic").setHorizontalAlignment("center").setVerticalAlignment("middle");
  
  var currentRow = 5;

  // ==========================================
  // 1. ĐỊNH VỊ THƯƠNG HIỆU
  // ==========================================
  sheet.getRange(currentRow, 1, 1, 5).merge().setValue("1. ĐỊNH VỊ THƯƠNG HIỆU (BRAND POSITIONING)").setFontWeight("bold").setBackground(secondaryColor).setFontColor(primaryColor);
  currentRow++;
  
  var brandData = [
    ["Định vị cốt lõi:", "Người Kể Chuyện Tình Lãng Mạn & Minh Bạch (Empathetic Romantic Stylist)"],
    ["Thông điệp truyền thông (Key Message):", "\"Váy Độc Bản - Cảm Xúc Chân Thực - Không Chi Phí Ẩn\""],
    ["Lợi điểm bán hàng độc nhất (USP):", "Thay vì đua theo các concept hoành tráng sáo rỗng nhưng công nghiệp, Dallas tập trung bắt trọn những khoảnh khắc cảm xúc tự nhiên nhất của cặp đôi. Đi kèm với đó là cam kết tuyệt đối về sự minh bạch tài chính: Báo giá trọn gói 100%, đập tan nỗi sợ \"chi phí phát sinh mập mờ\" của khách hàng."],
    ["Phong cách truyền thông (Brand Voice):", "Nhẹ nhàng, thanh lịch, lãng mạn nhưng vô cùng chân thực. Ngôn từ như những dòng nhật ký tình yêu, không dùng từ ngữ giật gân, rẻ tiền hay dìm hàng đối thủ."],
    ["Nhận diện thị giác (Visual Identity):", "Xuyên suốt và đồng bộ trên mọi nền tảng với Tone Nâu ấm/Sô-cô-la sẫm (#5a4647) mang tính cổ điển, và Kem nhạt (#fffaee) mang sự ngọt ngào, tinh khôi."]
  ];
  sheet.getRange(currentRow, 1, brandData.length, 2).setValues(brandData);
  sheet.getRange(currentRow, 1, brandData.length, 1).setFontWeight("bold").setBackground(primaryColor).setFontColor("white");
  sheet.getRange(currentRow, 2, brandData.length, 4).mergeAcross();
  for (var i = 0; i < brandData.length; i++) {
    sheet.getRange(currentRow + i, 2, 1, 4).merge();
  }
  sheet.getRange(currentRow, 1, brandData.length, 5).setBorder(true, true, true, true, true, true, primaryColor, SpreadsheetApp.BorderStyle.SOLID).setWrap(true).setVerticalAlignment("middle");
  currentRow += brandData.length + 1;

  // ==========================================
  // 2. PHÂN TÍCH HIỆN TRẠNG
  // ==========================================
  sheet.getRange(currentRow, 1, 1, 5).merge().setValue("2. PHÂN TÍCH HIỆN TRẠNG (CURRENT STATUS)").setFontWeight("bold").setBackground(secondaryColor).setFontColor(primaryColor);
  currentRow++;
  
  var swotData = [
    ["Điểm mạnh (Strengths)", "- Váy cưới thiết kế cao cấp, chuẩn form dáng, tôn vinh vẻ đẹp cô dâu.\n- Sở hữu phim trường riêng ngay tại Quán Toan (Hồng Bàng), vô cùng thuận tiện cho khách hàng khu vực lân cận không phải đi xa.\n- Phong cách nhiếp ảnh tự nhiên, lãng mạn, không đơ cứng rập khuôn.\n- Phân khúc giá hợp lý (500$ - 1000$) tương xứng với chất lượng cao cấp."],
    ["Điểm yếu (Weaknesses)", "- Hình ảnh Fanpage hiện tại chưa có tính đồng bộ cao, chưa làm nổi bật được sự sang trọng của váy thiết kế.\n- Kênh TikTok hiện tại (https://www.tiktok.com/@dallasstudio) chủ yếu làm nội dung thiên về Showcase (trưng bày), thiếu tính giải trí/viral, không có CTA (Call To Action) kêu gọi hành động rõ ràng nên rất khó chuyển đổi ra Lead và dễ bị Flop."],
    ["Cơ hội (Opportunities)", "- Tệp khách hàng trẻ (18-34 tuổi) ngày càng mệt mỏi với phong cách ảnh cưới công nghiệp, bị photoshop quá đà làm mất nét tự nhiên.\n- Tâm lý e ngại rất lớn của khách hàng về các khoản \"chi phí ẩn\" (phí đi lại, phí phim trường, makeup sớm...) từ các studio khác. Đây là điểm chí mạng để Dallas khai thác."],
    ["Thách thức (Threats)", "- Sự cạnh tranh cực kỳ khốc liệt từ các đối thủ lớn tại trung tâm Hải Phòng (như Calila Wedding ở Tô Hiệu, Layla Bridal Studio ở Ngã 5 Sân bay). Các bên này đang bơm ngân sách cực mạnh cho các chiến dịch bám đuổi (Remarketing) trên Facebook."]
  ];
  sheet.getRange(currentRow, 1, swotData.length, 2).setValues(swotData);
  sheet.getRange(currentRow, 1, swotData.length, 1).setFontWeight("bold").setBackground(primaryColor).setFontColor("white");
  sheet.getRange(currentRow, 2, swotData.length, 4).mergeAcross();
  for (var i = 0; i < swotData.length; i++) {
    sheet.getRange(currentRow + i, 2, 1, 4).merge();
  }
  sheet.getRange(currentRow, 1, swotData.length, 5).setBorder(true, true, true, true, true, true, primaryColor, SpreadsheetApp.BorderStyle.SOLID).setWrap(true).setVerticalAlignment("middle");
  currentRow += swotData.length + 1;

  // ==========================================
  // 3. MỤC TIÊU CHIẾN LƯỢC
  // ==========================================
  sheet.getRange(currentRow, 1, 1, 5).merge().setValue("3. MỤC TIÊU CHIẾN LƯỢC MARKETING (MARKETING GOALS)").setFontWeight("bold").setBackground(secondaryColor).setFontColor(primaryColor);
  currentRow++;
  
  var goalData = [
    ["Mục tiêu Ngắn hạn\n(Tháng 1 - Tháng 2)", "- Chuẩn hóa điểm chạm: Tái cấu trúc 100% hình ảnh Fanpage chuẩn chỉnh theo màu sắc Nâu/Kem và định vị \"Minh bạch - Lãng mạn\".\n- Kích hoạt Lead Gen: Xây dựng phễu thu thập Lead (Tin nhắn hỏi bảng giá, Đăng ký lịch thử váy trực tiếp tại Studio) thông qua chiến dịch Facebook Ads.\n- Đo lường: Cố gắng đưa Chi phí trên 1 Lead (CPL) về mức tối ưu nhất trong ngành dịch vụ cưới."],
    ["Mục tiêu Dài hạn\n(Tháng 3 - Tháng 6)", "- Định vị Top-of-mind: Trở thành Studio cưới được ưu tiên lựa chọn số 1 tại toàn thành phố Hải Phòng và mở rộng sức hút tới tệp khách hàng Quảng Ninh.\n- Chiếm lĩnh đa kênh: Phủ sóng mạnh mẽ và tạo Viral trên nền tảng Video Ngắn (Reels/TikTok) bằng chuỗi nội dung hậu trường chân thực."]
  ];
  sheet.getRange(currentRow, 1, goalData.length, 2).setValues(goalData);
  sheet.getRange(currentRow, 1, goalData.length, 1).setFontWeight("bold").setBackground(primaryColor).setFontColor("white");
  sheet.getRange(currentRow, 2, goalData.length, 4).mergeAcross();
  for (var i = 0; i < goalData.length; i++) {
    sheet.getRange(currentRow + i, 2, 1, 4).merge();
  }
  sheet.getRange(currentRow, 1, goalData.length, 5).setBorder(true, true, true, true, true, true, primaryColor, SpreadsheetApp.BorderStyle.SOLID).setWrap(true).setVerticalAlignment("middle");
  currentRow += goalData.length + 1;

  // ==========================================
  // 4. GIẢI PHÁP MARKETING
  // ==========================================
  sheet.getRange(currentRow, 1, 1, 5).merge().setValue("4. GIẢI PHÁP MARKETING TỪ ĐẤT CẢNG").setFontWeight("bold").setBackground(secondaryColor).setFontColor(primaryColor);
  currentRow++;
  
  var solutionData = [
    ["Giải pháp Xây dựng Nội dung\n(Quản trị Fanpage Nâng Cao)", "- Số lượng & Tần suất: 30 bài viết/tháng, đảm bảo tần suất xuất hiện liên tục mỗi ngày trên Newsfeed khách hàng.\n- Cấu trúc 3 Tuyến bài Cốt lõi:\n  1. Tuyến Cảm xúc (Storytelling - 40%): Kể những mẩu chuyện nhỏ về khoảnh khắc cô dâu thử váy, ánh mắt của chú rể (First Look), tâm sự của các cặp đôi.\n  2. Tuyến Minh bạch (Logic - 30%): Phân tích rõ ràng giá trị của gói 500$-1000$. Nhấn mạnh cam kết \"Không phát sinh 1 đồng chi phí ẩn\".\n  3. Tuyến Chuyên gia (Trust - 30%): Bí kíp chọn váy che khuyết điểm vai thô/bắp tay to, hướng dẫn tạo dáng tự nhiên khi chụp hình.\n- Hình ảnh: Thiết kế Layout độc quyền, chèn Logo Dallas chuẩn chỉ, đồng bộ màu sắc."],
    ["Giải pháp Truyền thông Trực quan\n(Sản Xuất Video Short)", "- Tần suất: 20-30 Video dọc (Short-form) mỗi tháng tối ưu cho TikTok, Facebook Reels và Youtube Shorts.\n- Concept Triển khai:\n  - Hậu trường (Behind The Scenes): Quay lén những khoảnh khắc ekip chăm sóc cô dâu, makeup tự nhiên. Sự chân thực sẽ tạo độ Trust cao nhất.\n  - Review váy cưới & Phim trường: Cận cảnh chất liệu ren cao cấp của váy thiết kế, không gian lãng mạn của phim trường Quán Toan.\n- Kỹ thuật dựng: Áp dụng công thức \"Hook 3 giây đầu\" giật gân/gây tò mò, nhịp điệu cắt cảnh (Pacing) nhanh gọn phù hợp hành vi lướt của Gen Z."],
    ["Giải pháp Tối ưu Chuyển đổi\n(Quản lý Facebook Ads)", "- Đối tượng mục tiêu (Targeting): Nam & Nữ, từ 18-34 tuổi, sinh sống tại Hải Phòng (bán kính 20km từ Quán Toan) và Quảng Ninh, đang có trạng thái \"Đã đính hôn\" hoặc quan tâm đến dịch vụ cưới.\n- Chiến lược Phễu (Funnel Strategy):\n  - Tệp lạnh (Cold Audience): Chạy Video/Bài đăng khoe hình ảnh váy cưới thiết kế xuất sắc để thu hút sự chú ý.\n  - Tệp ấm (Warm Audience): Bám đuổi (Retargeting) những người đã xem video/tương tác page bằng bài viết Cam kết minh bạch giá, kêu gọi Inbox nhận báo giá.\n- Tối ưu hóa (Optimization): Tiến hành A/B Testing liên tục giữa các mẫu Content và Hình ảnh để triệt tiêu các mẫu Ads đắt đỏ, dồn tiền vào mẫu sinh ra Inbox rẻ nhất."]
  ];
  sheet.getRange(currentRow, 1, solutionData.length, 2).setValues(solutionData);
  sheet.getRange(currentRow, 1, solutionData.length, 1).setFontWeight("bold").setBackground(primaryColor).setFontColor("white");
  sheet.getRange(currentRow, 2, solutionData.length, 4).mergeAcross();
  for (var i = 0; i < solutionData.length; i++) {
    sheet.getRange(currentRow + i, 2, 1, 4).merge();
  }
  sheet.getRange(currentRow, 1, solutionData.length, 5).setBorder(true, true, true, true, true, true, primaryColor, SpreadsheetApp.BorderStyle.SOLID).setWrap(true).setVerticalAlignment("middle");
  currentRow += solutionData.length + 1;

  // ==========================================
  // 5. LỘ TRÌNH TRIỂN KHAI
  // ==========================================
  sheet.getRange(currentRow, 1, 1, 5).merge().setValue("5. LỘ TRÌNH TRIỂN KHAI DỰ KIẾN").setFontWeight("bold").setBackground(secondaryColor).setFontColor(primaryColor);
  currentRow++;
  
  var roadmapData = [
    ["Giai đoạn 1: Chuẩn hóa & Khởi động\n(Tuần 1 - Tuần 2)", "- Setup và chuẩn hóa giao diện Fanpage.\n- Chốt Kịch bản Video và Content Plan tháng.\n- Tổ chức quay hình tập trung (Batching) tại Studio.\n=> Bàn giao: Fanpage thay áo mới, có sẵn kho tài nguyên Video/Hình ảnh cho 1 tháng."],
    ["Giai đoạn 2: Tấn công & Thử nghiệm Ads\n(Tuần 3 - Tuần 4)", "- Phân phối bài viết và Video Short lên đa kênh.\n- Lên Camp chạy Test Ads với ngân sách nhỏ dò tìm đối tượng và mẫu Content hiệu quả.\n=> Bàn giao: Thu thập tệp Data ban đầu để phân tích CPL, tăng tương tác."],
    ["Giai đoạn 3: Bùng nổ & Tối ưu chuyển đổi\n(Tháng 2 - Tháng 3)", "- Vít mạnh ngân sách Ads vào các Content có tỷ lệ chốt Lead cao nhất.\n- Phủ sóng Video Short với tần suất dày đặc (1 video/ngày).\n=> Bàn giao: Nguồn Inbox/Lead đổ về ổn định, tăng mạnh Brand Awareness khu vực."],
    ["Giai đoạn 4: Đánh giá & Scale up\n(Tháng 4 - Tháng 6)", "- Đo lường tỷ lệ chốt Sale thực tế từ số lượng Lead mang về.\n- Lọc và đánh mạnh vào các tệp khách hàng mang lại Doanh thu cao nhất.\n=> Bàn giao: Báo cáo ROI, điều chỉnh chiến lược Quý tiếp theo."]
  ];
  sheet.getRange(currentRow, 1, roadmapData.length, 2).setValues(roadmapData);
  sheet.getRange(currentRow, 1, roadmapData.length, 1).setFontWeight("bold").setBackground(primaryColor).setFontColor("white");
  sheet.getRange(currentRow, 2, roadmapData.length, 4).mergeAcross();
  for (var i = 0; i < roadmapData.length; i++) {
    sheet.getRange(currentRow + i, 2, 1, 4).merge();
  }
  sheet.getRange(currentRow, 1, roadmapData.length, 5).setBorder(true, true, true, true, true, true, primaryColor, SpreadsheetApp.BorderStyle.SOLID).setWrap(true).setVerticalAlignment("middle");
  currentRow += roadmapData.length + 1;

  // ==========================================
  // 6. DỰ TRÙ NGÂN SÁCH / HẠNG MỤC
  // ==========================================
  sheet.getRange(currentRow, 1, 1, 5).merge().setValue("6. DỰ TRÙ NGÂN SÁCH / HẠNG MỤC (BUDGET ESTIMATION)").setFontWeight("bold").setBackground(secondaryColor).setFontColor(primaryColor);
  currentRow++;
  
  var budgetHeaders = ["STT", "Hạng Mục Dịch Vụ", "Nội Dung Cơ Bản", "Phí Đầu Tư / Tháng", "Ghi Chú"];
  sheet.getRange(currentRow, 1, 1, 5).setValues([budgetHeaders]).setFontWeight("bold").setBackground(primaryColor).setFontColor("white").setHorizontalAlignment("center").setVerticalAlignment("middle");
  currentRow++;
  
  var budgetData = [
    [1, "Quản trị Fanpage (Nâng cao)", "30 bài/tháng chuẩn SMM. Thiết kế hình ảnh đồng bộ Tone Nâu/Kem, chỉnh chu từ content đến layout.", 9499000, "Xây vỏ bọc Trust"],
    [2, "Sản xuất Video Short (Cơ bản)", "20-30 video/tháng. Đất Cảng cử ekip quay hình chuyên nghiệp & Dựng nhịp nhanh tối ưu Reels/Tiktok.", 12499000, "Tăng độ phủ sóng"],
    [3, "Quản lý Quảng Cáo FB Ads", "Setup chiến lược phễu, A/B Testing, theo dõi và tối ưu chi phí CPL (Chi phí/1 Lead) hàng ngày.", "10% Ngân sách", "Tạo Lead/Inbox"],
    [4, "Ngân sách Quảng cáo Ads", "(Ngân sách này Khách hàng tự nạp trực tiếp vào thẻ Visa/Mastercard để minh bạch dòng tiền với Facebook).", 10000000, "Phí trả cho FB"]
  ];
  sheet.getRange(currentRow, 1, budgetData.length, 5).setValues(budgetData).setWrap(true).setVerticalAlignment("middle");
  sheet.getRange(currentRow, 1, budgetData.length, 1).setHorizontalAlignment("center");
  
  // Format tiền tệ
  sheet.getRange(currentRow, 4, 2, 1).setNumberFormat('#,##0 "đ"').setHorizontalAlignment("right");
  sheet.getRange(currentRow + 3, 4, 1, 1).setNumberFormat('#,##0 "đ"').setHorizontalAlignment("right");
  sheet.getRange(currentRow, 4, budgetData.length, 1).setFontWeight("bold");
  
  sheet.getRange(currentRow - 1, 1, budgetData.length + 1, 5).setBorder(true, true, true, true, true, true, primaryColor, SpreadsheetApp.BorderStyle.SOLID);
  
  // ==========================================
  // FORMATTING (CĂN CHỈNH KÍCH THƯỚC)
  // ==========================================
  sheet.setColumnWidth(1, 180); // Cột Header bên trái 
  sheet.setColumnWidth(2, 220); 
  sheet.setColumnWidth(3, 400); // Nội dung dài hơn nên nới rộng
  sheet.setColumnWidth(4, 160); 
  sheet.setColumnWidth(5, 140); 
  
  SpreadsheetApp.flush();
  Logger.log("Tạo Bảng Proposal Dallas Studio (Cấu trúc Mới Chi tiết) thành công!");
}
