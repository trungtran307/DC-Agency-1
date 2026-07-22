function createCompetitorAnalysisTemplate() {
  // 1. Tạo một Document mới
  var doc = DocumentApp.create('Mẫu Phân Tích Đối Thủ & Định Vị Chiến Lược - Đất Cảng Agency');
  var body = doc.getBody();
  
  // Thay thế đoạn văn trống đầu tiên bằng Tiêu đề chính
  var title = body.getChild(0).asParagraph();
  title.setText('BẢN PHÂN TÍCH ĐỐI THỦ & ĐỊNH VỊ CHIẾN LƯỢC');
  title.setHeading(DocumentApp.ParagraphHeading.HEADING1);
  title.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  
  var subtitle = body.appendParagraph('Khách hàng: [Tên Thương Hiệu/Khách Hàng]\nThực hiện bởi: Đất Cảng Agency\n');
  subtitle.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  subtitle.setItalic(true);

  body.appendHorizontalRule();

  // --- PHẦN 1: PHÂN TÍCH ĐỐI THỦ ---
  var h2_1 = body.appendParagraph('1. PHÂN TÍCH TOP ĐỐI THỦ TRỌNG ĐIỂM (COMPETITOR ANALYSIS)');
  h2_1.setHeading(DocumentApp.ParagraphHeading.HEADING2);
  body.appendParagraph('Đánh giá chi tiết các đối thủ đang trực tiếp tranh giành thị phần với khách hàng.').setItalic(true);

  // Đối thủ 1
  var h3_1 = body.appendParagraph('Đối thủ 1: [Tên Đối Thủ A]');
  h3_1.setHeading(DocumentApp.ParagraphHeading.HEADING3);
  body.appendListItem('Quy mô & Vị thế: .....................................................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Điểm mạnh (Strengths):').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('....................................................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('....................................................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Điểm yếu (Weaknesses - Lỗ hổng thị trường):').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('....................................................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('....................................................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);

  // Đối thủ 2
  var h3_2 = body.appendParagraph('\nĐối thủ 2: [Tên Đối Thủ B]');
  h3_2.setHeading(DocumentApp.ParagraphHeading.HEADING3);
  body.appendListItem('Quy mô & Vị thế: .....................................................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Điểm mạnh (Strengths):').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('....................................................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Điểm yếu (Weaknesses - Lỗ hổng thị trường):').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('....................................................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);

  // Đối thủ 3
  var h3_3 = body.appendParagraph('\nĐối thủ 3: [Tên Đối Thủ C]');
  h3_3.setHeading(DocumentApp.ParagraphHeading.HEADING3);
  body.appendListItem('Quy mô & Vị thế: .....................................................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Điểm mạnh (Strengths):').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('....................................................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Điểm yếu (Weaknesses - Lỗ hổng thị trường):').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('....................................................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);

  body.appendParagraph('');
  body.appendHorizontalRule();

  // --- PHẦN 2: ĐÁNH GIÁ KHÁCH HÀNG ---
  var h2_2 = body.appendParagraph('2. ĐÁNH GIÁ NỘI TẠI KHÁCH HÀNG (INTERNAL ANALYSIS)');
  h2_2.setHeading(DocumentApp.ParagraphHeading.HEADING2);
  
  body.appendListItem('Đặc tính sản phẩm/dịch vụ cốt lõi: ................................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Tài nguyên hiện có (Ngân sách, Nhân sự, Hệ thống): ............................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Điểm yếu / Thách thức lớn nhất hiện tại: ..........................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  
  var warning = body.appendParagraph('\nLưu ý cảnh báo rủi ro:');
  warning.setBold(true);
  warning.setForegroundColor('#c0392b');
  body.appendParagraph('Nếu khách hàng tiếp tục đi theo lối mòn của đối thủ mà không có sự khác biệt, chiến dịch sẽ gặp rủi ro thất bại cao (CPA đắt, Tỷ lệ chuyển đổi thấp).').setItalic(true);

  body.appendParagraph('');
  body.appendHorizontalRule();

  // --- PHẦN 3: ĐỊNH VỊ CHIẾN LƯỢC ---
  var h2_3 = body.appendParagraph('3. ĐỀ XUẤT ĐỊNH VỊ & LỢI THẾ CẠNH TRANH ĐỘC NHẤT (USP)');
  h2_3.setHeading(DocumentApp.ParagraphHeading.HEADING2);

  var bigIdea = body.appendParagraph('BIG IDEA / ĐỊNH VỊ CHIẾN LƯỢC:');
  bigIdea.setBold(true);
  body.appendParagraph('"[Điền câu Slogan / Thông điệp định vị ngắn gọn, sắc bén vào đây]"').setItalic(true).setAlignment(DocumentApp.HorizontalAlignment.CENTER);

  body.appendParagraph('\nCác mũi nhọn (USP) để đánh bại đối thủ:');
  body.appendListItem('Mũi nhọn 1 (Đánh vào giá/chất lượng/dịch vụ): .....................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Mũi nhọn 2 (Đánh vào mô hình/trải nghiệm): .......................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Mũi nhọn 3 (Đánh vào hình ảnh truyền thông thực chiến): ..........................................').setGlyphType(DocumentApp.GlyphType.BULLET);

  body.appendParagraph('');
  body.appendHorizontalRule();

  // --- PHẦN 4: HƯỚNG TRIỂN KHAI ---
  var h2_4 = body.appendParagraph('4. KẾ HOẠCH HÀNH ĐỘNG ĐỀ XUẤT (ACTION PLAN)');
  h2_4.setHeading(DocumentApp.ParagraphHeading.HEADING2);
  
  body.appendListItem('Tài nguyên cần chuẩn bị: (VD: Thiết kế lại Logo, Quay Video Short thực chiến...)').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Kênh truyền thông trọng điểm: (VD: Fanpage chạy Ads, Không dùng Website giai đoạn đầu...)').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Đề xuất gói dịch vụ phù hợp từ Đất Cảng Agency: .................................................').setGlyphType(DocumentApp.GlyphType.BULLET);

  // Lưu và đóng tài liệu
  doc.saveAndClose();
  
  // Trả về URL của tài liệu vừa tạo
  Logger.log('Đã tạo thành công Mẫu Phân Tích Đối Thủ: ' + doc.getUrl());
}
