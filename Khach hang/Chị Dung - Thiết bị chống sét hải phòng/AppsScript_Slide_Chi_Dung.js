/**
 * Script tự động tạo Slide Proposal trên Google Slides
 * Sau khi chạy, bạn có thể tải về file .pptx (Tệp -> Tải xuống -> Microsoft PowerPoint)
 */
function createProposalSlide() {
  var presentation = SlidesApp.create('Marketing Proposal - Chống Sét HP');
  var slides = presentation.getSlides();
  var slide1 = slides[0]; 
  
  // --- TRANG 1: TIÊU ĐỀ ---
  slide1.getShapes()[0].getText().setText('ĐẤT CẢNG AGENCY\nMARKETING PROPOSAL');
  slide1.getShapes()[1].getText().setText('KHÁCH HÀNG: CHỐNG SÉT HẢI PHÒNG (CHỊ DUNG)\nGiải pháp Tăng doanh thu bán vật tư & Khẳng định năng lực thi công');
  
  // --- TRANG 2: VẤN ĐỀ ---
  var slide2 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
  slide2.getShapes()[0].getText().setText('TẠI SAO CẦN MARKETING NGAY?');
  slide2.getShapes()[1].getText().setText(
    '1. Khủng hoảng niềm tin B2C:\nKhách hàng sợ hàng giả. Cần trở thành người bảo chứng niềm tin.\n\n' +
    '2. Mỏ vàng SEO:\nWebsite đang Top 1 nhưng thiếu danh mục bán lẻ. Đang lãng phí traffic.\n\n' +
    '3. Bài toán dòng tiền:\nBán lẻ vật tư tạo ra dòng tiền (Cash flow) luân chuyển mỗi ngày thay vì chờ nghiệm thu công trình.'
  );
  
  // --- TRANG 3: 4 DỊCH VỤ CỐT LÕI ---
  var slide3 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
  slide3.getShapes()[0].getText().setText('CHIẾN LƯỢC 4 DỊCH VỤ CỐT LÕI');
  slide3.getShapes()[1].getText().setText(
    '1. QUẢN TRỊ FANPAGE (Xây dựng niềm tin):\nĐăng tải nội dung tư vấn kỹ thuật, phân biệt vật tư thật/giả.\n\n' +
    '2. SẢN XUẤT 15 VIDEO (Vũ khí chốt sale):\nKịch bản chuyên sâu, bắt trend TikTok/Reels tại công trường.\n\n' +
    '3. QUẢN TRỊ WEBSITE & SEO (Cửa hàng B2B):\nDuy trì Top 1 Google, bổ sung Catalogue vật tư thương mại.\n\n' +
    '4. QUẢNG CÁO ADS (Tối ưu chuyển đổi):\nĐổ traffic phễu về Form nhận báo giá cho Telesale chốt deal.'
  );

  // --- TRANG 4: BÁO GIÁ ---
  var slide4 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
  slide4.getShapes()[0].getText().setText('BẢNG BÁO GIÁ DỊCH VỤ (VNĐ)');
  slide4.getShapes()[1].getText().setText(
    '1. Quản trị Fanpage (Gói Cơ Bản): 6.499.000\n' +
    '2. Sản xuất 15 Video (Gói Video Short 1): 12.499.000\n' +
    '3. Quản trị Website (Cập nhật Sản phẩm & SEO): 2.939.000\n\n' +
    '>> TỔNG CHI PHÍ DỊCH VỤ: 21.937.000 <<\n\n' +
    '4. Ngân sách Quảng cáo (Ads): Tùy chọn\n' +
    '(Đề xuất: 10.000.000 bao gồm VAT và phí dịch vụ)'
  );

  // --- TRANG 5: KẾT THÚC ---
  var slide5 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
  slide5.getShapes()[0].getText().setText('CẢM ƠN BẠN!');
  slide5.getShapes()[1].getText().setText('Đất Cảng Agency - Giải pháp Marketing Thực chiến\nSẵn sàng bùng nổ doanh số cùng Chống Sét Hải Phòng.');

  Logger.log('Đã tạo thành công! Vui lòng truy cập Google Drive của bạn để xem và tải về file .pptx.');
  Logger.log('Link truy cập nhanh: ' + presentation.getUrl());
}
