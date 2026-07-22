/**
 * Apps Script: Báo cáo Phân tích Facebook Nồi Hơi Đông Anh
 * Chức năng: Khi chạy sẽ tạo ra 1 sheet mới (hoặc ghi đè nếu đã có) trong trang tính hiện tại.
 */

function createDongAnhFacebookAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân tích Facebook Đông Anh";
  var sheet = ss.getSheetByName(sheetName);
  
  // Nếu chưa có sheet này thì tạo mới
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    // Nếu có rồi thì xóa nội dung cũ để ghi mới
    sheet.clear();
  }

  // 1. Tạo Tiêu đề
  sheet.getRange("A1:B1").merge();
  sheet.getRange("A1").setValue("BÁO CÁO PHÂN TÍCH ĐỐI THỦ: NỒI HƠI ĐÔNG ANH (FACEBOOK)");
  // Sử dụng tông màu lạnh #21618C theo yêu cầu
  sheet.getRange("A1").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center").setBackground("#21618C").setFontColor("white");

  // 2. Dữ liệu báo cáo
  var reportData = [
    ["Hạng mục", "Chi tiết phân tích"],
    ["Tên thương hiệu", "Công ty cổ phần thiết bị Áp lực Đông Anh"],
    ["Đường dẫn Fanpage", '=HYPERLINK("https://www.facebook.com/thietbiaplucdonganh/"; "Truy cập Fanpage Nồi Hơi Đông Anh")'],
    ["Quy mô Fanpage", "~585 Người theo dõi (Quy mô nhỏ)"],
    ["Sản phẩm B2B cốt lõi", "- Lò hơi / Lò hơi tầng sôi\n- Bình khí nén\n- Bồn LPG (Chứa gas)"],
    ["Định vị thương hiệu", "Nhà sản xuất trực tiếp có xưởng tại Hà Nội. Uy tín, thực tế, gia công theo yêu cầu (đáp ứng cả chuẩn khắt khe của tệp khách FDI Nhật)."],
    ["Tuyến nội dung chính", "1. Cập nhật tiến độ bốc xếp, cẩu hàng thực tế (Behind the scenes).\n2. Giáo dục tầm quan trọng của việc dùng bình chứa khí an toàn.\n3. Đề cao 'Chữ Tín' trong làm ăn.\n4. Khoe đối tác FDI (Nhật Bản)."],
    ["Phong cách (Tone & Visual)", "Giọng văn dân dã, chân thực, gọi thiết bị là 'em bồn LPG'. Hình ảnh rất 'Raw' (thô mộc), chụp bằng điện thoại tại xưởng sắt thép, không làm màu flycam rực rỡ như Martech."],
    ["Tương tác", "Cực thấp (1-2 comment, view vài trăm). Fanpage chủ yếu chỉ làm nhiệm vụ 'Bảo chứng' (cho thấy công ty vẫn đang hoạt động thực tế) chứ không sinh ra phễu khách hàng mới."],
    ["S - Điểm mạnh (SWOT)", "- Xưởng sản xuất thật tại Hà Nội, giá cạnh tranh.\n- Có tệp khách khó tính (Nhật) bảo chứng.\n- Hình ảnh đời thực, tạo cảm giác 'người thật việc thật'."],
    ["W - Điểm yếu (SWOT)", "- Làm hình ảnh online (Digital footprint) quá yếu kém.\n- Thiếu hình ảnh/video chất lượng cao để đi 'lùa' tệp khách hàng Corporate/Tập đoàn.\n- Hầu như không có chiến lược Social Marketing chuyên nghiệp."],
    ["O - Cơ hội (SWOT)", "- Có thể lấy ngay bộ Case Study khách hàng Nhật Bản để chạy quảng cáo.\n- Quay Video ngắn (Reels/TikTok) quy trình ráp lò để lấy Traffic tự nhiên."],
    ["T - Thách thức (SWOT)", "- Rất dễ bị đối thủ cướp khách trên Google Search nếu không đổ tiền vào SEO / Google Ads.\n- Uy tín online hiện tại không xứng tầm với năng lực xưởng thật."],
    ["Đề xuất chiến lược", "1. Đánh phủ đầu bằng Google Ads / SEO (Vớt sạch khách Search từ trên mạng trước khi khách biết tới họ).\n2. Nâng cấp hình ảnh (Chụp máy cơ, công nhân mặc đồng phục sạch sẽ) để hất cẳng họ ở phân khúc tệp khách hàng cao cấp/sếp lớn.\n3. Rút ruột nội dung giáo dục của họ (đang vứt xó trên FB) đem lên Web mình làm chuẩn SEO."]
  ];

  // Ghi dữ liệu vào Sheet
  var startRow = 2;
  var range = sheet.getRange(startRow, 1, reportData.length, 2);
  range.setValues(reportData);

  // 3. Format dữ liệu
  // Header
  sheet.getRange(startRow, 1, 1, 2).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  
  // Cột Hạng mục
  sheet.getRange(startRow + 1, 1, reportData.length - 1, 1).setFontWeight("bold").setVerticalAlignment("top");
  
  // Cột Chi tiết
  sheet.getRange(startRow + 1, 2, reportData.length - 1, 1).setWrap(true).setVerticalAlignment("top");

  // Thay đổi kích thước cột
  sheet.setColumnWidth(1, 250);
  sheet.setColumnWidth(2, 650);

  // Thêm viền (Borders)
  sheet.getRange(1, 1, reportData.length + 1, 2).setBorder(true, true, true, true, true, true);
  
  Browser.msgBox("Đã tạo sheet phân tích Facebook Nồi Hơi Đông Anh thành công!");
}
