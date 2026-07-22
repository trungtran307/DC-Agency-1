function createClientBriefTemplate() {
  // 1. Tạo một Document mới
  var doc = DocumentApp.create('Mẫu Thu Thập Thông Tin Client - Đất Cảng Agency');
  var body = doc.getBody();
  
  // Thay thế đoạn văn trống đầu tiên bằng Tiêu đề chính
  var title = body.getChild(0).asParagraph();
  title.setText('📋 MẪU THU THẬP THÔNG TIN CLIENT CHUẨN HÓA');
  title.setHeading(DocumentApp.ParagraphHeading.HEADING1);
  title.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  
  var subtitle = body.appendParagraph('Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số\n');
  subtitle.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  subtitle.setItalic(true);

  // Thêm đường kẻ ngang
  body.appendHorizontalRule();

  // --- PHẦN I ---
  var h2_1 = body.appendParagraph('I. THÔNG TIN CHUNG THƯƠNG HIỆU (GENERAL BRAND INFORMATION)');
  h2_1.setHeading(DocumentApp.ParagraphHeading.HEADING2);

  body.appendListItem('Tên doanh nghiệp/Thương hiệu: ..............................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Sản phẩm/Ngành hàng kinh doanh: ............................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Website/Fanpage hiện tại (nếu có): .........................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Thông tin người đại diện làm việc:').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Họ và tên: ..................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Chức vụ: ....................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Số điện thoại & Email: ......................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  
  body.appendParagraph('');
  body.appendHorizontalRule();

  // --- PHẦN II ---
  var h2_2 = body.appendParagraph('II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI (THE 5 PILLARS)');
  h2_2.setHeading(DocumentApp.ParagraphHeading.HEADING2);

  // Trụ cột 1
  var h3_1 = body.appendParagraph('1. Mục tiêu Chiến dịch (Business & Campaign Objectives)');
  h3_1.setHeading(DocumentApp.ParagraphHeading.HEADING3);
  body.appendParagraph('Những mục tiêu cụ thể khách hàng muốn đạt được sau khi kết thúc chiến dịch cùng Đất Cảng Agency là gì?').setItalic(true);
  
  body.appendListItem('☐ Tạo Lead/Inbox trực tiếp (Tăng doanh số, có khách liên hệ)').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('☐ Nhận diện thương hiệu (Định vị thương hiệu cao cấp, tăng phủ sóng)').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('☐ Phát triển kênh truyền thông (Tối ưu Fanpage/TikTok, tăng follower)').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('☐ Ra mắt sản phẩm mới (Giới thiệu dòng sản phẩm đặc thù)').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Chỉ số đo lường (KPI) mong muốn cụ thể: ............................................').setGlyphType(DocumentApp.GlyphType.BULLET);

  // Trụ cột 2
  var h3_2 = body.appendParagraph('\n2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (Product & USP)');
  h3_2.setHeading(DocumentApp.ParagraphHeading.HEADING3);
  body.appendParagraph('Đặc tính sản phẩm và lý do lớn nhất để khách hàng chọn bạn thay vì đối thủ?').setItalic(true);
  
  body.appendListItem('Mô tả ngắn về sản phẩm/dịch vụ cốt lõi: ............................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Lợi thế bán hàng độc nhất (USP): ...................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Bảng giá bán/Phân khúc giá: ........................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Điểm yếu/Rào cản của sản phẩm (nếu có): ............................................').setGlyphType(DocumentApp.GlyphType.BULLET);

  // Trụ cột 3
  var h3_3 = body.appendParagraph('\n3. Chân dung Khách hàng Mục tiêu (Target Audience)');
  h3_3.setHeading(DocumentApp.ParagraphHeading.HEADING3);
  body.appendParagraph('Ai là người chi tiền thực tế cho sản phẩm này?').setItalic(true);
  
  body.appendListItem('Nhóm đối tượng chính (B2C / B2B): ..................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Đặc điểm nhân khẩu học:').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Độ tuổi: ....................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Khu vực địa lý: .............................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Thu nhập: ...................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Nỗi đau thầm kín (Pain Points) của khách hàng: .....................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Mong muốn/Kỳ vọng lớn nhất (Desires): ..............................................').setGlyphType(DocumentApp.GlyphType.BULLET);

  // Trụ cột 4
  var h3_4 = body.appendParagraph('\n4. Bối cảnh Thị trường & Đối thủ Cạnh tranh (Competitors)');
  h3_4.setHeading(DocumentApp.ParagraphHeading.HEADING3);
  body.appendParagraph('Đối thủ lớn nhất đang lấy đi khách hàng của bạn là ai?').setItalic(true);
  
  body.appendListItem('Top 3 đối thủ cạnh tranh trực tiếp:').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Đối thủ 1: ..................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.NUMBER);
  body.appendListItem('Đối thủ 2: ..................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.NUMBER);
  body.appendListItem('Đối thủ 3: ..................................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.NUMBER);
  body.appendListItem('Sự khác biệt lớn nhất doanh nghiệp muốn định vị trước đối thủ: .....................').setGlyphType(DocumentApp.GlyphType.BULLET);

  // Trụ cột 5
  var h3_5 = body.appendParagraph('\n5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)');
  h3_5.setHeading(DocumentApp.ParagraphHeading.HEADING3);
  body.appendParagraph('Các thông số giới hạn thực thi dự án.').setItalic(true);
  
  body.appendListItem('Tổng ngân sách dự kiến (cho quảng cáo và sản xuất): ................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Thời gian mong muốn triển khai: ....................................................').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Ràng buộc đặc thù khác (nếu có): ...................................................').setGlyphType(DocumentApp.GlyphType.BULLET);

  body.appendParagraph('');
  body.appendHorizontalRule();

  // --- PHẦN III ---
  var h2_3 = body.appendParagraph('III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION)');
  h2_3.setHeading(DocumentApp.ParagraphHeading.HEADING2);

  body.appendListItem('Phong cách truyền thông mong muốn (Brand Voice):').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('☐ Chuyên nghiệp, Đáng tin cậy').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('☐ Hóm hỉnh, Cá tính').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('☐ Chân thực, Đời thường').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('☐ Sang trọng, Đẳng cấp').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  
  body.appendListItem('Quy chuẩn nhận diện thương hiệu số (nếu có):').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Màu sắc chủ đạo: ............................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Yêu cầu logo: ...............................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  
  body.appendListItem('Cấm kỵ của thương hiệu (Brand Don\'ts):').setGlyphType(DocumentApp.GlyphType.BULLET);
  body.appendListItem('Nội dung/Từ ngữ không được dùng: ............................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);
  body.appendListItem('Quy định hình ảnh: ..........................................................').setNestingLevel(1).setGlyphType(DocumentApp.GlyphType.HOLLOW_BULLET);

  body.appendParagraph('\n');
  body.appendHorizontalRule();

  var signature = body.appendParagraph('XÁC NHẬN CỦA ĐẠI DIỆN CLIENT');
  signature.setBold(true);
  signature.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  
  var sigNote = body.appendParagraph('(Ký tên hoặc Phê duyệt qua email/tin nhắn)\nNgày duyệt: ____ / ____ / 2026');
  sigNote.setItalic(true);
  sigNote.setAlignment(DocumentApp.HorizontalAlignment.CENTER);

  // Lưu và đóng tài liệu
  doc.saveAndClose();
  
  // Trả về URL của tài liệu vừa tạo
  Logger.log('Đã tạo thành công Mẫu Brief: ' + doc.getUrl());
}
