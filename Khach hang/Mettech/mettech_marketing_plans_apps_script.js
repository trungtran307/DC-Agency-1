/**
 * Apps Script: Dự trù Ngân sách Tổng thể (Google Ads, Facebook B2B, SEO & Entity, Tổng Kết)
 * Chức năng: Tạo 4 Sheet trên Spreadsheet hiện tại, bao gồm Bảng Tổng Kết Dòng Tiền & Dự phóng
 */

function createMettechMarketingPlans() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // ==========================================
  // SHEET 1: TỔNG KẾT TOÀN CHIẾN DỊCH & DỰ PHÓNG
  // ==========================================
  var sheetName0 = "Tổng Kết Toàn Chiến Dịch";
  var sheet0 = ss.getSheetByName(sheetName0);
  if (!sheet0) { sheet0 = ss.insertSheet(sheetName0, 0); } else { sheet0.clear(); }

  sheet0.getRange("A1:C1").merge().setValue("BẢNG TỔNG KẾT TÀI CHÍNH MKT ĐA KÊNH (METTECH 2026)")
        .setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center")
        .setBackground("#21618C").setFontColor("white");

  var summaryData = [
    ["HẠNG MỤC MARKETING TỔNG QUAN", "TỔNG CHI PHÍ THÁNG 1 (SETUP)", "TỔNG CHI PHÍ TỪ THÁNG 2 (DUY TRÌ)"],
    ["1. Kênh Google Ads (Chạy Quảng Cáo Đa Kênh)", "50.000.000 VNĐ", "50.000.000 VNĐ"],
    ["2. Kênh Facebook (Sản xuất 30 Nội dung + Chạy Ads)", "33.998.000 VNĐ", "33.998.000 VNĐ"],
    ["3. Kênh YouTube (Quản trị Kênh & Tối ưu SEO Video)", "6.499.000 VNĐ", "6.499.000 VNĐ"],
    ["4. Chiến dịch SEO & Entity (Làm móng & Viết bài)", "61.500.000 VNĐ", "53.000.000 VNĐ"],
    ["GRAND TOTAL (TỔNG NGÂN SÁCH ĐẦU TƯ)", "151.997.000 VNĐ", "143.497.000 VNĐ / Tháng"]
  ];

  var range0 = sheet0.getRange(2, 1, summaryData.length, 3);
  range0.setValues(summaryData);
  
  sheet0.getRange(2, 1, 1, 3).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  sheet0.getRange(6, 1, 1, 3).setFontWeight("bold").setBackground("#FFF2CC"); // TỔNG CỘNG
  sheet0.getRange(3, 1, summaryData.length - 1, 3).setWrap(true).setVerticalAlignment("middle");
  sheet0.setColumnWidth(1, 400); sheet0.setColumnWidth(2, 300); sheet0.setColumnWidth(3, 300); 
  sheet0.getRange(1, 1, summaryData.length + 1, 3).setBorder(true, true, true, true, true, true);

  // ==========================================
  // SHEET 2: NGÂN SÁCH GOOGLE ADS
  // ==========================================
  var sheetName1 = "Ngân Sách Google Ads Mettech";
  var sheet1 = ss.getSheetByName(sheetName1);
  if (!sheet1) { sheet1 = ss.insertSheet(sheetName1); } else { sheet1.clear(); }

  sheet1.getRange("A1:E1").merge().setValue("BẢNG 1: DỰ TRÙ NGÂN SÁCH QUẢNG CÁO GOOGLE ADS (METTECH 2026)")
        .setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center")
        .setBackground("#21618C").setFontColor("white");

  var adsData = [
    ["Chiến dịch (Campaigns)", "Mục tiêu (Objective)", "Phân bổ (%)", "Ngân sách Dự kiến/Tháng", "Chỉ số Kênh (KPIs)"],
    ["1. Google Search Ads", "Bắt từ khóa mua bán nóng: Báo giá lò hơi, mua lò hơi...", "45%", "22.500.000 VNĐ", "1.500 Clicks chất lượng.\nMục tiêu: 30-50 Leads."],
    ["2. YouTube In-stream Ads", "Chạy Video Ads đè lên kênh của Divi Group & Martech.", "30%", "15.000.000 VNĐ", "75.000 Views.\nTăng độ phủ Brand."],
    ["3. Performance Max (PMax)", "Retargeting khách đã vào web nhưng chưa mua trên Display & Gmail.", "15%", "7.500.000 VNĐ", "Nhắc nhớ khách hàng B2B."],
    ["4. Search Ads Đối Thủ", "Chạy từ khóa: mua lò hơi martech, nồi hơi đông anh...", "10%", "5.000.000 VNĐ", "Tiếp cận khách hàng của đối thủ."],
    ["TỔNG CỘNG", "Đa kênh (Search + Video + Display)", "100%", "50.000.000 VNĐ", "Ngân sách tiêu chuẩn cạnh tranh."]
  ];

  var range1 = sheet1.getRange(2, 1, adsData.length, 5);
  range1.setValues(adsData);
  sheet1.getRange(2, 1, 1, 5).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  sheet1.getRange(3, 1, adsData.length - 1, 5).setWrap(true).setVerticalAlignment("middle");
  sheet1.setColumnWidth(1, 200); sheet1.setColumnWidth(2, 350); sheet1.setColumnWidth(3, 100); sheet1.setColumnWidth(4, 200); sheet1.setColumnWidth(5, 200);
  sheet1.getRange(1, 1, adsData.length + 1, 5).setBorder(true, true, true, true, true, true);

  // ==========================================
  // SHEET 3: KẾ HOẠCH FACEBOOK
  // ==========================================
  var sheetName2 = "Kế Hoạch Facebook Mettech";
  var sheet2 = ss.getSheetByName(sheetName2);
  if (!sheet2) { sheet2 = ss.insertSheet(sheetName2); } else { sheet2.clear(); }

  sheet2.getRange("A1:C1").merge().setValue("BẢNG 2: KẾ HOẠCH NỘI DUNG & TÀI CHÍNH FACEBOOK (15 BÀI + 15 VIDEO)")
        .setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center")
        .setBackground("#21618C").setFontColor("white");

  var fbData = [
    ["Tuyến Nội Dung (Content Pillars)", "Khối lượng / Tháng", "Nội dung chi tiết (What to do)"],
    ["1. Kỹ Thuật Chuyên Sâu", "10 Video Short", "Dạng người thật việc thật (MC Kỹ sư trưởng): Phân tích tại lò hơi, chỉ ra các lỗi tụt áp, đóng xỉ than, hướng dẫn kỹ thuật xả đáy, bảo trì."],
    ["2. Bằng Chứng Thực Tế", "5 Bài (Album)\n3 Video", "Hình ảnh/Video bốc dỡ, cẩu lắp thiết bị. Livestream nghiệm thu, test đốt lò. Đăng giấy tờ chứng chỉ, biên bản bàn giao."],
    ["3. Giải Pháp Tối Ưu Chi Phí", "7 Bài (Infographic)\n2 Video", "Đồ họa trực quan: Phân tích bài toán chi phí nhiên liệu. Bảng liệt kê tổn thất tài chính khi dừng máy. Bảng giá cập nhật."],
    ["4. Văn Hóa Doanh Nghiệp", "3 Bài viết", "Hình ảnh tăng ca tại xưởng, quy trình kiểm định khắt khe trước khi xuất xưởng. Sự kiện nội bộ của công ty."],
    ["TỔNG KHỐI LƯỢNG MỖI THÁNG", "15 Bài tĩnh\n15 Video", "Phủ kín 30 ngày (Trung bình 1 nội dung mỗi ngày). Đa dạng hóa các điểm chạm tiếp thị."],
    ["BẢNG TÀI CHÍNH & NGÂN SÁCH", "Báo giá gốc (Đất Cảng)", "Ghi chú"],
    ["1. Sản xuất Video Short (Gói 1)", "12.499.000 VNĐ", "Sản xuất 15 Video. Gói máy quay chuyên dụng, setup ánh sáng (Không dùng gói đơn giản vì đặc thù mảng công nghiệp)."],
    ["2. Quản trị Fanpage (Gói 1)", "6.499.000 VNĐ", "Viết 15 bài tĩnh. Kèm thiết kế hình ảnh, Infographic dựa trên Brand Guideline."],
    ["3. Ngân sách Quảng cáo Facebook (Ads)", "15.000.000 VNĐ", "Chạy thu thập Data Leads phân bổ trong 30 ngày."],
    ["TỔNG KINH PHÍ FANPAGE / THÁNG", "33.998.000 VNĐ", "Duy trì 30 nội dung chất lượng cao và Ads tiếp cận đúng đối tượng."]
  ];

  var range2 = sheet2.getRange(2, 1, fbData.length, 3);
  range2.setValues(fbData);
  sheet2.getRange(2, 1, 1, 3).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  sheet2.getRange(3, 1, fbData.length - 1, 3).setWrap(true).setVerticalAlignment("middle");
  sheet2.getRange(6, 1, 1, 3).setFontWeight("bold").setBackground("#D9EAD3"); 
  sheet2.getRange(7, 1, 1, 3).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center"); 
  sheet2.getRange(11, 1, 1, 3).setFontWeight("bold").setBackground("#FFF2CC"); 
  sheet2.setColumnWidth(1, 250); sheet2.setColumnWidth(2, 200); sheet2.setColumnWidth(3, 500); 
  sheet2.getRange(1, 1, fbData.length + 1, 3).setBorder(true, true, true, true, true, true);

  // ==========================================
  // SHEET 4: KẾ HOẠCH NỘI DUNG & NGÂN SÁCH KÊNH YOUTUBE
  // ==========================================
  var sheetNameYt = "Kế Hoạch YouTube Mettech";
  var sheetYt = ss.getSheetByName(sheetNameYt);
  if (!sheetYt) { sheetYt = ss.insertSheet(sheetNameYt); } else { sheetYt.clear(); }

  sheetYt.getRange("A1:C1").merge().setValue("BẢNG 3: CHIẾN LƯỢC NỘI DUNG & NGÂN SÁCH KÊNH YOUTUBE")
        .setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center")
        .setBackground("#21618C").setFontColor("white");

  var ytData = [
    ["Tuyến Nội Dung (Content Pillars)", "Khối lượng / Tháng", "Nội dung chi tiết (What to do)"],
    ["1. YouTube Shorts (Video ngắn)", "15 Video Shorts", "Tái sử dụng 15 Video Short từ chiến dịch Facebook. Cắt dọc 9:16, focus vào nhịp độ nhanh, âm thanh hiện trường công trường."],
    ["2. Kỹ Thuật Máy Móc (Long-form)", "2 Video Dài", "Biên tập ghép từ các tư liệu Short thành 1 Video dài (5-8 phút) giải thích nguyên lý hoạt động, cấu tạo chi tiết."],
    ["3. Hồ Sơ Dự Án (Case Study)", "1 Video Dài", "Quay TVC hoặc tổng hợp hình ảnh thi công dự án Nam Định/các dự án lớn để làm video giới thiệu năng lực."],
    ["TỔNG KHỐI LƯỢNG MỖI THÁNG", "15 Shorts + 3 Long", "Phủ kín từ khóa tìm kiếm Video trên YouTube và Google Video."],
    ["BẢNG TÀI CHÍNH & NGÂN SÁCH", "Báo giá gốc (Đất Cảng)", "Ghi chú"],
    ["1. Sản xuất Video (Shorts & TVC)", "0 VNĐ", "Đã tính chi phí sản xuất bên Ngân sách Facebook và Giai đoạn 1. YouTube sẽ tái sử dụng chéo để tiết kiệm ngân sách."],
    ["2. Quản trị & Tối ưu SEO YouTube", "6.499.000 VNĐ", "Upload, thiết kế Thumbnail chuẩn click, viết Tiêu đề/Mô tả (Description) chứa từ khóa SEO, gắn thẻ Tags chuyên ngành."],
    ["3. Ngân sách Chạy YouTube Ads", "0 VNĐ", "Ngân sách 15.000.000đ YouTube In-stream Ads đã được cộng gộp trong Bảng 1 - Google Ads đa kênh."],
    ["TỔNG KINH PHÍ YOUTUBE / THÁNG", "6.499.000 VNĐ", "Chi phí vận hành để biến YouTube thành cỗ máy cày View và SEO Branding."]
  ];

  var rangeYt = sheetYt.getRange(2, 1, ytData.length, 3);
  rangeYt.setValues(ytData);
  sheetYt.getRange(2, 1, 1, 3).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  sheetYt.getRange(3, 1, ytData.length - 1, 3).setWrap(true).setVerticalAlignment("middle");
  sheetYt.getRange(6, 1, 1, 3).setFontWeight("bold").setBackground("#D9EAD3"); 
  sheetYt.getRange(7, 1, 1, 3).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center"); 
  sheetYt.getRange(11, 1, 1, 3).setFontWeight("bold").setBackground("#FFF2CC"); 
  sheetYt.setColumnWidth(1, 250); sheetYt.setColumnWidth(2, 200); sheetYt.setColumnWidth(3, 500); 
  sheetYt.getRange(1, 1, ytData.length + 1, 3).setBorder(true, true, true, true, true, true);

  // ==========================================
  // SHEET 5: DỰ TRÙ NGÂN SÁCH SEO & ENTITY CHI TIẾT THEO THÁNG
  // ==========================================
  var sheetName3 = "Ngân Sách SEO & Entity";
  var sheet3 = ss.getSheetByName(sheetName3);
  if (!sheet3) { sheet3 = ss.insertSheet(sheetName3); } else { sheet3.clear(); }

  sheet3.getRange("A1:E1").merge().setValue("BẢNG 4: CHIẾN LƯỢC TÀI CHÍNH SEO WEBSITE & THIẾT LẬP ENTITY")
        .setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center")
        .setBackground("#21618C").setFontColor("white");

  var seoData = [
    // 3.1 THÁNG 1
    ["3.1 CHI PHÍ THÁNG ĐẦU TIÊN (LÀM MÓNG ENTITY & BƠM BÀI)", "Khối lượng", "Đơn giá", "Thành tiền", "Diễn giải chi tiết Kỹ thuật"],
    ["1. Thiết lập Bộ Social Entity (20+ MXH cốt lõi)", "1 Gói", "3.500.000đ", "3.500.000 VNĐ", "Setup 1 Lần. Tạo 20+ Profile uy tín cao (Facebook, LinkedIn, Twitter...) đồng bộ NAP. Trỏ backlink trần về Web."],
    ["2. Xác minh & Tối ưu Google Maps", "1 Gói", "2.500.000đ", "2.500.000 VNĐ", "Setup 1 Lần. Xác minh chủ quyền Maps, ghim tọa độ chính xác, tối ưu SEO Local."],
    ["3. Seeding Review 5 Sao (Google Maps)", "50 Đánh giá", "50.000đ", "2.500.000 VNĐ", "Setup 1 Lần. Dùng tệp Local Guide thật đánh giá chi tiết kèm hình ảnh lò hơi tăng Trust tuyệt đối."],
    ["4. Sản xuất Bài SEO Pillar (Trụ cột lớn)", "10 Bài", "1.000.000đ", "10.000.000 VNĐ", "Sản xuất bài dài > 2500 từ, cấu trúc E-E-A-T chuyên gia sâu. Kéo rank toàn bộ website."],
    ["5. Sản xuất Bài SEO Cluster (Vệ tinh)", "90 Bài", "300.000đ", "27.000.000 VNĐ", "Bài ~1200 từ, trả lời trực tiếp các câu hỏi ngách (Nguyên lý, cấu tạo). Trỏ Internal Link về Pillar."],
    ["6. Booking báo PR (VnExpress, CafeF)", "2 Bài", "8.000.000đ", "16.000.000 VNĐ", "Đi backlink báo lớn chuyên mục Doanh nghiệp để đẩy điểm tín nhiệm (Domain Authority) tăng vọt."],
    ["TỔNG CHI PHÍ THÁNG 1", "-", "-", "61.500.000 VNĐ", "Tháng bản lề quan trọng nhất quyết định tốc độ thăng hạng."],
    
    // 3.2 TỪ THÁNG 2
    ["3.2 CHI PHÍ DUY TRÌ (TỪ THÁNG 2 TRỞ ĐI)", "Khối lượng", "Đơn giá", "Thành tiền", "Diễn giải chi tiết Kỹ thuật"],
    ["1. Sản xuất Bài SEO Pillar (Trụ cột lớn)", "10 Bài/tháng", "1.000.000đ", "10.000.000 VNĐ", "Đánh sang các ngách từ khóa Sản phẩm khác (Lò dầu tải nhiệt, lò đốt rác...)."],
    ["2. Sản xuất Bài SEO Cluster (Vệ tinh)", "90 Bài/tháng", "300.000đ", "27.000.000 VNĐ", "Trải thảm nội dung bám sát các Keyword kỹ thuật sâu mà kỹ sư hay tìm kiếm."],
    ["3. Booking báo PR (Backlink Báo lớn)", "2 Bài/tháng", "8.000.000đ", "16.000.000 VNĐ", "Duy trì luồng sức mạnh (Link Juice) trút về Website đều đặn hàng tháng."],
    ["TỔNG CHI PHÍ THÁNG 2", "-", "-", "53.000.000 VNĐ", "Chi phí vận hành cố định mỗi tháng để giữ vững vị trí TOP 1."],

    // 3.3 KẾT QUẢ
    ["3.3 DỰ PHÓNG KẾT QUẢ ĐẠT ĐƯỢC SAU 6 THÁNG", "Timeline", "-", "Mục tiêu Kỹ thuật KPI", "Mức độ Hiển thị & Chuyển đổi"],
    ["Giai Đoạn 1: Index & Định danh", "Tháng 1-2", "-", "Web thoát Sandbox. 200 bài viết được lập chỉ mục 100%. Xác thực Entity Mettech rõ ràng.", "Khoảng 30% từ khóa bắt đầu xuất hiện ở Trang 3-5."],
    ["Giai Đoạn 2: Tăng Tốc & Chiếm Lĩnh", "Tháng 3-4", "-", "Khoảng 60% từ khóa phụ (Cluster) lọt TOP 5 - TOP 10. Lên mâm Trang 1 Google.", "Mức độ hiển thị thương hiệu tự nhiên tăng mạnh trên kết quả tìm kiếm."],
    ["Giai Đoạn 3: Thống Trị Ngành & AI SGE", "Tháng 5-6", "-", "Kho dữ liệu 600 bài SEO siêu chất. 20% từ khóa quan trọng cán TOP 1-3. AI SGE trích dẫn >30%.", "Giảm 40% tiền chạy Ads Google do nguồn khách tự nhiên đã dần ổn định."]
  ];

  var range3 = sheet3.getRange(2, 1, seoData.length, 5);
  range3.setValues(seoData);
  
  sheet3.getRange(2, 1, seoData.length, 5).setWrap(true).setVerticalAlignment("middle");
  
  // Highlight Headers
  sheet3.getRange(2, 1, 1, 5).setFontWeight("bold").setBackground("#D9EAD3"); // Header 3.1
  sheet3.getRange(9, 1, 1, 5).setFontWeight("bold").setBackground("#FCE5CD"); // Tong Thang 1
  
  sheet3.getRange(10, 1, 1, 5).setFontWeight("bold").setBackground("#D9EAD3"); // Header 3.2
  sheet3.getRange(14, 1, 1, 5).setFontWeight("bold").setBackground("#FCE5CD"); // Tong Thang 2
  
  sheet3.getRange(15, 1, 1, 5).setFontWeight("bold").setBackground("#D9EAD3"); // Header 3.3
  
  sheet3.setColumnWidth(1, 350); 
  sheet3.setColumnWidth(2, 120); 
  sheet3.setColumnWidth(3, 120); 
  sheet3.setColumnWidth(4, 150); 
  sheet3.setColumnWidth(5, 500);
  
  sheet3.getRange(1, 1, seoData.length + 1, 5).setBorder(true, true, true, true, true, true);

  Browser.msgBox("Đã điều chỉnh lại các dự phóng kết quả SEO an toàn và thực tế hơn theo yêu cầu!");
}
