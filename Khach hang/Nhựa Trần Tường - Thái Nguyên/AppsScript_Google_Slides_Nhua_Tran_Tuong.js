/**
 * Script tự động tạo Presentation cho Nhựa Trần Tường trên Google Slides
 * Dành cho ID: 1HXZ9Nm3w2wRl1z7h1tTqZHSkBShhdzJFgQqwUn7Gmh8
 */

function generateProposalSlides() {
  // Mở presentation bằng ID do khách hàng cung cấp
  var presentationId = '1HXZ9Nm3w2wRl1z7h1tTqZHSkBShhdzJFgQqwUn7Gmh8';
  var presentation = SlidesApp.openById(presentationId);
  
  // Xóa các slide cũ (nếu có) để tạo mới từ đầu (chừa lại 1 slide gốc để tránh lỗi)
  var slides = presentation.getSlides();
  for (var i = 1; i < slides.length; i++) {
    slides[i].remove();
  }

  // --- SLIDE 1: TITLE ---
  var titleSlide = slides[0]; // Tái sử dụng slide đầu tiên
  // Đặt lại layout nếu cần, hoặc đơn giản là xóa tất cả các elements và tạo lại
  titleSlide.getPageElements().forEach(function(el) { el.remove(); });
  
  var titleShape = titleSlide.insertShape(SlidesApp.ShapeType.TEXT_BOX, 50, 100, 600, 100);
  titleShape.getText().setText("PHÂN TÍCH SWOT & GIẢI PHÁP TRUYỀN THÔNG").getTextStyle().setBold(true).setFontSize(32).setForegroundColor('#1a73e8');
  
  var subtitleShape = titleSlide.insertShape(SlidesApp.ShapeType.TEXT_BOX, 50, 220, 600, 150);
  subtitleShape.getText().setText("Khách hàng: Nhựa Trần Tường ZCA (Thái Nguyên)\nVấn đề: Lượng khách tụt 50-60% sau 2 ngày quảng cáo\nĐơn vị tư vấn: Đất Cảng Agency").getTextStyle().setFontSize(18);

  // --- SLIDE 2: SWOT (Điểm Mạnh & Điểm Yếu) ---
  var slide2 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
  slide2.getShapes()[0].getText().setText("1. Phân Tích SWOT (Strengths & Weaknesses)");
  var body2 = slide2.getShapes()[1].getText();
  body2.setText(
    "ĐIỂM MẠNH (Strengths):\n" +
    "- Quy mô lớn với 4 kho hàng (Phú Thọ & Thái Nguyên).\n" +
    "- Đã có tệp người theo dõi tốt (4.2K Followers tổng kho, 2.6K Đại Từ).\n" +
    "- Thông điệp bán hàng rõ ràng, sản phẩm chuẩn xu hướng hiện tại.\n\n" +
    "ĐIỂM YẾU (Weaknesses):\n" +
    "- Google Maps bị báo 'Đóng cửa vĩnh viễn' -> Mất uy tín, rớt khách tự nhiên.\n" +
    "- Nội dung thiếu tính kể chuyện, thẩm mỹ thấp (đăng ảnh kho bãi công nghiệp).\n" +
    "- Lệ thuộc quảng cáo: Hết tiền là tụt số ngay lập tức (thiếu tệp tự nhiên).\n" +
    "- Bài chốt sale ngắn hạn, thiếu hệ thống phễu Retargeting."
  );
  body2.getTextStyle().setFontSize(14);

  // --- SLIDE 3: SWOT (Cơ Hội & Thách Thức) & Đối thủ ---
  var slide3 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
  slide3.getShapes()[0].getText().setText("2. Cơ Hội, Thách Thức & Đối Thủ");
  var body3 = slide3.getShapes()[1].getText();
  body3.setText(
    "CƠ HỘI & THÁCH THỨC:\n" +
    "- Cơ hội: Nhu cầu cải tạo nhà cửa chống nồm ẩm cao. Sức mạnh Viral của Short Video dạng 'Biến hình không gian' (Before/After) đang cực lớn.\n" +
    "- Thách thức: Cạnh tranh giá gắt gao từ thợ tự do. CPM Facebook đắt đỏ.\n\n" +
    "ĐỐI THỦ CẠNH TRANH:\n" +
    "- Tổng kho Haroma: Làm đa kênh mạnh, chuyên nghiệp nhưng thiếu tính Local.\n" +
    "- Nội thất Việt Ánh: Cung ứng mạnh nhưng thương hiệu cá nhân ở Thái Nguyên chưa cao.\n" +
    "- Đội thợ lẻ, thạch cao: Cạnh tranh giá nhưng thiếu Marketing."
  );
  body3.getTextStyle().setFontSize(14);

  // --- SLIDE 4: GIẢI PHÁP TRUYỀN THÔNG (P1) ---
  var slide4 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
  slide4.getShapes()[0].getText().setText("3. Giải Pháp Truyền Thông - Giai Đoạn 1 & 2");
  var body4 = slide4.getShapes()[1].getText();
  body4.setText(
    "VẤN ĐỀ CỐT LÕI: 'Ad Fatigue' (Vắt kiệt nội dung quảng cáo chốt sale).\n\n" +
    "Giai đoạn 1: Tái Cấu Trúc Nội Dung (Content Strategy)\n" +
    "- Công thức 70/30: 70% trao giá trị (so sánh nhựa/thạch cao, tính chi phí), 30% bán hàng.\n" +
    "- Tập trung Series 'Giải Cứu Nhà Ẩm Mốc' (Before/After) dạng Reels/TikTok.\n\n" +
    "Giai đoạn 2: Tối Ưu Quảng Cáo Phễu & Local SEO Map\n" +
    "- Local SEO: Khôi phục & Tối ưu Google Maps lên Top 1 Phú Thọ/Thái Nguyên.\n" +
    "- Location-based Ads: Quảng cáo quét bán kính quanh 4 kho hàng.\n" +
    "- Retargeting Funnel: Chạy Ads tin nhắn nhắm lại những người đã xem >50% video."
  );
  body4.getTextStyle().setFontSize(14);

  // --- SLIDE 5: GIẢI PHÁP TRUYỀN THÔNG (P2) ---
  var slide5 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
  slide5.getShapes()[0].getText().setText("4. Giải Pháp Truyền Thông - Giai Đoạn 3 & 4");
  var body5 = slide5.getShapes()[1].getText();
  body5.setText(
    "Giai đoạn 3: Xây Dựng Kênh TikTok Chuyên Nghiệp\n" +
    "- Sử dụng gói Media chuyên nghiệp của Đất Cảng Agency.\n" +
    "- Lên kịch bản Before/After, quay dựng tại công trình, hậu kỳ bắt trend.\n\n" +
    "Giai đoạn 4: Xây Dựng Thương Hiệu Cá Nhân (Personal Branding)\n" +
    "- Đưa Anh Long lên sóng làm 'Chuyên gia không gian sống'.\n" +
    "- Tư vấn mộc mạc, đi khảo sát thực tế, bắt bệnh tường ẩm mốc.\n" +
    "- Gia tăng 'Trust' (Niềm tin) với khách hàng ở tỉnh qua uy tín của ông chủ."
  );
  body5.getTextStyle().setFontSize(14);

  // --- SLIDE 6: BẢNG GIÁ HẠNG MỤC 1 ---
  var slide6 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_ONLY);
  slide6.getShapes()[0].getText().setText("5.1. Hạng mục 1: Sản xuất Nội dung Hàng tháng");
  
  // Tạo bảng giá 4 dòng, 4 cột
  var table1 = slide6.insertTable(4, 4, 30, 80, 620, 150);
  
  // Header
  table1.getCell(0, 0).getText().setText("STT");
  table1.getCell(0, 1).getText().setText("Hạng mục (Sản phẩm/Dịch vụ)");
  table1.getCell(0, 2).getText().setText("Số lượng");
  table1.getCell(0, 3).getText().setText("Thành tiền");
  
  // Row 1
  table1.getCell(1, 0).getText().setText("1");
  table1.getCell(1, 1).getText().setText("Quản trị kênh TikTok (chuẩn SEO)");
  table1.getCell(1, 2).getText().setText("30 Ngày");
  table1.getCell(1, 3).getText().setText("3.499.000 đ");

  // Row 2
  table1.getCell(2, 0).getText().setText("2");
  table1.getCell(2, 1).getText().setText("Quản trị Fanpage Facebook (Gói 2 - Nâng cao)");
  table1.getCell(2, 2).getText().setText("30 Ngày");
  table1.getCell(2, 3).getText().setText("9.499.000 đ");

  // Row 3
  table1.getCell(3, 0).getText().setText("3");
  table1.getCell(3, 1).getText().setText("Sản xuất Video Short (Gói 2)");
  table1.getCell(3, 2).getText().setText("30 Video");
  table1.getCell(3, 3).getText().setText("20.099.000 đ");

  // Định dạng bảng 1
  for (var r = 0; r < 4; r++) {
    for (var c = 0; c < 4; c++) {
      var textRange = table1.getCell(r, c).getText();
      textRange.getTextStyle().setFontSize(10);
      if (r === 0) textRange.getTextStyle().setBold(true).setForegroundColor('#ffffff');
      table1.getCell(r, c).getFill().setSolidFill(r === 0 ? '#1a73e8' : '#f8f9fa');
    }
  }

  // --- SLIDE 7: BẢNG GIÁ HẠNG MỤC 2 ---
  var slide7 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_ONLY);
  slide7.getShapes()[0].getText().setText("5.2. Hạng mục 2: Thương hiệu Đầu tư 1 Lần");
  
  // Tạo bảng giá 6 dòng, 4 cột
  var table2 = slide7.insertTable(6, 4, 30, 80, 620, 200);
  
  // Header
  table2.getCell(0, 0).getText().setText("STT");
  table2.getCell(0, 1).getText().setText("Hạng mục (Sản phẩm/Dịch vụ)");
  table2.getCell(0, 2).getText().setText("Số lượng");
  table2.getCell(0, 3).getText().setText("Thành tiền");
  
  // Row 1
  table2.getCell(1, 0).getText().setText("1");
  table2.getCell(1, 1).getText().setText("Khởi tạo & Đồng bộ Google Maps (Kho chính)");
  table2.getCell(1, 2).getText().setText("1 Điểm");
  table2.getCell(1, 3).getText().setText("2.499.000 đ");

  // Row 2
  table2.getCell(2, 0).getText().setText("2");
  table2.getCell(2, 1).getText().setText("Thiết kế Website (Gói cơ bản)");
  table2.getCell(2, 2).getText().setText("1 Gói");
  table2.getCell(2, 3).getText().setText("15.999.000 đ");

  // Row 3
  table2.getCell(3, 0).getText().setText("3");
  table2.getCell(3, 1).getText().setText("Từ khóa tối ưu AI cơ bản");
  table2.getCell(3, 2).getText().setText("1 Gói");
  table2.getCell(3, 3).getText().setText("10.000.000 đ");

  // Row 4
  table2.getCell(4, 0).getText().setText("4");
  table2.getCell(4, 1).getText().setText("Chụp ảnh TMĐT (Gói cơ bản)");
  table2.getCell(4, 2).getText().setText("50 ảnh");
  table2.getCell(4, 3).getText().setText("3.199.000 đ");

  // Row 5
  table2.getCell(5, 0).getText().setText("5");
  table2.getCell(5, 1).getText().setText("Thiết kế Logo & Nhận diện thương hiệu (Nâng cao)");
  table2.getCell(5, 2).getText().setText("1 Gói");
  table2.getCell(5, 3).getText().setText("8.499.000 đ");

  // Định dạng bảng 2
  for (var r = 0; r < 6; r++) {
    for (var c = 0; c < 4; c++) {
      var textRange = table2.getCell(r, c).getText();
      textRange.getTextStyle().setFontSize(10);
      if (r === 0) textRange.getTextStyle().setBold(true).setForegroundColor('#ffffff');
      table2.getCell(r, c).getFill().setSolidFill(r === 0 ? '#1a73e8' : '#f8f9fa');
    }
  }

  // --- SLIDE 8: TỔNG KẾT ---
  var slide8 = presentation.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
  slide8.getShapes()[0].getText().setText("Tổng Đầu Tư & Lời Cảm Ơn");
  var body8 = slide8.getShapes()[1].getText();
  body8.setText(
    "TỔNG HẠNG MỤC 1: 33.097.000 VNĐ\n" +
    "TỔNG HẠNG MỤC 2: 40.196.000 VNĐ\n" +
    "TỔNG NGÂN SÁCH QUẢNG CÁO (GỒM CẢ 10% PHÍ QL): 22.000.000 VNĐ\n" +
    "TỔNG CỘNG ĐẦU TƯ GIAI ĐOẠN 1: 95.293.000 VNĐ\n\n" +
    "Định hướng: Bảng giá ưu tiên giải quyết ngay điểm yếu tử huyệt (Google Maps bị đóng) và thiết lập mũi nhọn Marketing mới (TikTok Video Short 30 bài) để không còn bị phụ thuộc vào Ads chốt đơn ngắn hạn.\n\n" +
    "Giải pháp được biên soạn độc quyền bởi:\nĐẤT CẢNG AGENCY - Giải pháp Marketing Thực Chiến."
  );
  body7.getTextStyle().setFontSize(16);
  body7.getTextStyle().setBold(true);

  Logger.log('Đã tạo xong các Slide báo cáo Truyền thông!');
}
