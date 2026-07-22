/**
 * TẠO BIÊN BẢN GIAO VIỆC TRỰC TIẾP TRONG GOOGLE DOCS 
 * (CHUẨN VĂN BẢN HÀNH CHÍNH - THEO MẪU HỢP ĐỒNG NỘI BỘ)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở một tệp Google Docs mới.
 * 2. Chọn Tiện ích mở rộng > Apps Script.
 * 3. Xóa mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu, chọn hàm "taoBienBanGiaoViec" và nhấn Chạy (Run).
 */

function taoBienBanGiaoViec() {
  var doc = DocumentApp.getActiveDocument();
  var body = doc.getBody();
  
  // --- CÀI ĐẶT LỀ TRANG (Margin) ---
  // Chuẩn văn bản: Trái 3cm (~85pt), Phải 2cm (~56.7pt), Trên 2cm, Dưới 2cm
  body.setMarginLeft(85);
  body.setMarginRight(56.7);
  body.setMarginTop(56.7);
  body.setMarginBottom(56.7);

  // --- CÀI ĐẶT FONT CHỮ CHUẨN (Chuẩn theo Hợp đồng: Size 13) ---
  var style = {};
  style[DocumentApp.Attribute.FONT_FAMILY] = 'Times New Roman';
  style[DocumentApp.Attribute.FONT_SIZE] = 13; 
  style[DocumentApp.Attribute.LINE_SPACING] = 1.15; 
  body.setAttributes(style);

  // --- TIÊU ĐỀ QUỐC HIỆU ---
  var quocHieu = body.appendParagraph("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM");
  quocHieu.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  quocHieu.setBold(true);
  quocHieu.setFontSize(13); 

  var tieuNgu = body.appendParagraph("Độc lập – Tự do – Hạnh phúc");
  tieuNgu.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  tieuNgu.setBold(true);
  tieuNgu.setFontSize(13);
  
  var line = body.appendParagraph("-----------------------");
  line.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  line.setBold(true);
  
  // --- TÊN BIÊN BẢN ---
  var title = body.appendParagraph("\nBIÊN BẢN GIAO VIỆC");
  title.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  title.setBold(true);
  title.setFontSize(13);
  
  var subTitle = body.appendParagraph("(Số: ......./BBGV-ĐCA)");
  subTitle.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  subTitle.setFontSize(13);
  
  // --- MỞ ĐẦU ---
  var intro = body.appendParagraph("\nCăn cứ vào kế hoạch triển khai công việc của Đất Cảng Agency;");
  var intro2 = body.appendParagraph("Căn cứ vào năng lực và nhiệm vụ của nhân sự;");
  
  var datePara = body.appendParagraph("\nHôm nay, ngày ...... tháng ...... năm 20......, tại văn phòng Đất Cảng Agency, chúng tôi gồm có:");
  
  // --- PHẦN I: THÔNG TIN CÁC BÊN ---
  var section1 = body.appendParagraph("\nI. THÔNG TIN CÁC BÊN");
  section1.setBold(true);
  
  var pA = body.appendParagraph("1. BÊN A: NGƯỜI GIAO VIỆC");
  
  body.appendParagraph("Ông/Bà: ....................................................................................................................");
  body.appendParagraph("Chức vụ: ....................................................................................................................");
  body.appendParagraph("Bộ phận: ....................................................................................................................");
  
  var pB = body.appendParagraph("\n2. BÊN B: NGƯỜI NHẬN VIỆC");
  
  body.appendParagraph("Ông/Bà: ....................................................................................................................");
  body.appendParagraph("Chức vụ: ....................................................................................................................");
  body.appendParagraph("Bộ phận: ....................................................................................................................");

  // --- PHẦN II: NỘI DUNG GIAO VIỆC ---
  var section2 = body.appendParagraph("\nII. NỘI DUNG CÔNG VIỆC BÀN GIAO");
  section2.setBold(true);
  
  var s2Intro = body.appendParagraph("Bên A giao cho Bên B thực hiện các hạng mục công việc thuộc dự án: ........................................................ với các yêu cầu cụ thể như sau:\n");
  s2Intro.setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);

  // Bảng công việc
  var tableData = [
    ["STT", "Nội dung công việc\n(Hạng mục chi tiết)", "Tiêu chuẩn nghiệm thu\n(KPIs / Yêu cầu chất lượng)", "Thời hạn\n(Deadline)"]
  ];
  for (var i = 1; i <= 4; i++) {
    tableData.push([i.toString(), "", "", ""]);
  }
  
  var table = body.appendTable(tableData);
  
  // Thiết kế header bảng
  var headerRow = table.getRow(0);
  for (var i = 0; i < headerRow.getNumCells(); i++) {
    var cell = headerRow.getCell(i);
    cell.setBackgroundColor("#f3f4f6");
    var cellText = cell.getChild(0).asParagraph();
    cellText.setBold(true);
    cellText.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  }
  
  // Đặt độ rộng các cột (Tổng khoảng 450pt cho trang A4 trừ lề)
  var colWidths = [40, 160, 150, 100];
  for (var r = 0; r < table.getNumRows(); r++) {
    var row = table.getRow(r);
    for (var c = 0; c < row.getNumCells(); c++) {
      row.getCell(c).setWidth(colWidths[c]);
    }
  }

  body.appendParagraph("\nCác ghi chú bổ sung (nếu có): ...........................................................................................................\n..................................................................................................................................................................");

  // --- PHẦN III: TÀI NGUYÊN ---
  var section3 = body.appendParagraph("\nIII. TÀI NGUYÊN VÀ CÔNG CỤ HỖ TRỢ");
  section3.setBold(true);
  
  body.appendParagraph("1. Tài liệu dự án (Brief, Hợp đồng, Brand Guidelines):\n    - Link đính kèm: ..........................................................................................................\n2. Quyền truy cập (Tài khoản, Admin phân quyền):\n    - .................................................................................................................................\n    - .................................................................................................................................\n3. Hỗ trợ khác (Ngân sách, Thiết bị, Nhân sự phụ): ........................................................");

  // --- PHẦN IV: TRÁCH NHIỆM ---
  var section4 = body.appendParagraph("\nIV. ĐIỀU KHOẢN VÀ TRÁCH NHIỆM");
  section4.setBold(true);
  
  var pBB = body.appendParagraph("1. Trách nhiệm của Bên B:");
  
  body.appendListItem("Thực hiện công việc đúng tiến độ (Deadline) và đảm bảo chất lượng (KPIs) đã cam kết.").setGlyphType(DocumentApp.GlyphType.BULLET).setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);
  body.appendListItem("Chủ động báo cáo tiến độ định kỳ và thông báo ngay cho Bên A nếu có rủi ro hoặc vướng mắc phát sinh.").setGlyphType(DocumentApp.GlyphType.BULLET).setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);
  body.appendListItem("Cam kết bảo mật tuyệt đối mọi thông tin dự án, dữ liệu khách hàng và tài nguyên nội bộ của công ty.").setGlyphType(DocumentApp.GlyphType.BULLET).setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);
  
  var pAA = body.appendParagraph("2. Trách nhiệm của Bên A:");
  
  body.appendListItem("Cung cấp đầy đủ thông tin, tài nguyên và hướng dẫn chi tiết (Brief) cho Bên B.").setGlyphType(DocumentApp.GlyphType.BULLET).setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);
  body.appendListItem("Phối hợp giải quyết các vướng mắc vượt quá thẩm quyền hoặc khả năng của Bên B.").setGlyphType(DocumentApp.GlyphType.BULLET).setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);
  body.appendListItem("Tổ chức nghiệm thu công việc đúng thời hạn và có đánh giá khách quan làm cơ sở tính thưởng/phạt hiệu suất.").setGlyphType(DocumentApp.GlyphType.BULLET).setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);

  // --- PHẦN CHỮ KÝ ---
  var signIntro = body.appendParagraph("\nBiên bản này được lập thành 02 (hai) bản có giá trị pháp lý như nhau, mỗi bên giữ 01 (một) bản để làm căn cứ thực hiện và đánh giá hiệu quả công việc.\n");
  signIntro.setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);

  // Dùng bảng ẩn viền để căn chỉnh chữ ký
  var signTableData = [
    ["ĐẠI DIỆN BÊN A", "ĐẠI DIỆN BÊN B"],
    ["(Ký, ghi rõ họ tên)\n\n\n\n\n\n........................................", "(Ký, ghi rõ họ tên)\n\n\n\n\n\n........................................"]
  ];
  
  var signTable = body.appendTable(signTableData);
  signTable.setBorderWidth(0); 
  
  var signRow0 = signTable.getRow(0);
  signRow0.getCell(0).getChild(0).asParagraph().setBold(true).setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  signRow0.getCell(1).getChild(0).asParagraph().setBold(true).setAlignment(DocumentApp.HorizontalAlignment.CENTER);

  var signRow1 = signTable.getRow(1);
  signRow1.getCell(0).getChild(0).asParagraph().setAlignment(DocumentApp.HorizontalAlignment.CENTER).setItalic(true);
  signRow1.getCell(1).getChild(0).asParagraph().setAlignment(DocumentApp.HorizontalAlignment.CENTER).setItalic(true);

  // Xóa đoạn văn trống đầu tiên (thường sinh ra mặc định khi tạo file mới)
  var paragraphs = body.getParagraphs();
  if (paragraphs.length > 1 && paragraphs[0].getText().trim() === "") {
    paragraphs[0].removeFromParent();
  }
}
