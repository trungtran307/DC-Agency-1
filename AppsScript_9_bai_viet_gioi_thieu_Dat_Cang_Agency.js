/**
 * Google Apps Script - NHẬP TRỰC TIẾP 9 BÀI VIẾT GIỚI THIỆU ĐẤT CẢNG AGENCY
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createSocialPostsSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 6. Trang tính sẽ trực tiếp tạo thêm một sheet mới và định dạng hiển thị đẹp mắt.
 */
function createSocialPostsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var baseName = "BÀI VIẾT SOCIAL";
  var sheetName = baseName;
  var counter = 1;
  
  // Kiểm tra tên trang tính để luôn tạo mới không ghi đè dữ liệu cũ
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  
  // Bật hiển thị dòng lưới tọa độ mặc định của Google Sheets
  sheet.setGridlines(true);
  
  // Cài đặt phông chữ chung cho toàn bộ bảng tính
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  
  // --- THIẾT KẾ TIÊU ĐỀ CHÍNH BANNER (Dòng 1) ---
  sheet.getRange("A1:F1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("HỆ THỐNG NỘI DUNG SOCIAL POST - ĐẤT CẢNG AGENCY");
  titleCell.setBackground("#0f172a"); // Nền tối Obsidian sang trọng
  titleCell.setFontColor("#f8fafc"); // Chữ trắng sáng
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 55);
  
  // Dòng 2 trống để làm khoảng giãn cách tự nhiên thoáng mắt
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ DÒNG MỤC CỘT - HEADERS (Dòng 3) ---
  var headers = ["STT", "Tác giả / Copywriter", "Văn phong", "Điểm mạnh cốt lõi", "Tiêu đề bài viết (Hook)", "Nội dung chi tiết bài đăng"];
  var headerRange = sheet.getRange("A3:F3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#1e293b"); // Nền xám Slate đậm
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 35);
  
  // Dữ liệu 9 bài viết của các Copywriter được nhúng cứng trực tiếp
  var dataset = [
    [
      1,
      "David Ogilvy",
      "Chuyên nghiệp & Tin cậy",
      "Ý tưởng lớn & Nghiên cứu sâu",
      "TẠI SAO 78% CHIẾN DỊCH QUẢNG CÁO TẠI HẢI PHÒNG THẤT BẠI TRONG 3 THÁNG ĐẦU?",
      "Chúng tôi vừa hoàn thành cuộc khảo sát thực tế hành vi mua sắm của 2.450 người tiêu dùng tại các quận Ngô Quyền, Lê Chân và huyện Thủy Nguyên. Kết quả chỉ ra một sự thật: Người Hải Phòng ghét nhất sự vòng vo. Khi đọc một bài viết quảng cáo, họ muốn biết ngay sản phẩm này có đặc điểm gì, giá bán bao nhiêu và chế độ bảo hành cụ thể thế nào.\n\nHầu hết các chiến dịch thất bại vì cố tình viết hoa mỹ nhưng thiếu dữ liệu thực tế. Tại Đất Cảng Agency, chúng tôi không vẽ dự án trên giấy. Chúng tôi xây dựng nội dung dựa trên số liệu nghiên cứu sâu sắc về thói quen tiêu dùng địa phương. Nếu bạn muốn bán được hàng cho người đất Cảng, bạn phải hiểu cách họ nghĩ và nói ngôn ngữ của họ.\n\nĐăng ký nhận bản Báo cáo Hành vi người tiêu dùng Hải Phòng miễn phí của chúng tôi tại đường link bên dưới để tối ưu lại ngân sách marketing của bạn."
    ],
    [
      2,
      "Gary Halbert",
      "Thân mật & Trực diện",
      "Viết thư bán hàng & Đánh trúng nỗi đau",
      "Gửi các bác chủ doanh nghiệp tại Hải Phòng đang mệt mỏi vì đốt tiền chạy Facebook Ads...",
      "Em biết các bác đang đau đầu lắm. Mỗi tháng chi vài chục triệu tiền quảng cáo, nhưng inbox đổ về toàn nick ảo hỏi giá xong im lặng. Thợ thì ngồi chơi, hàng hóa chất đầy kho mà đơn thì không thấy đâu.\n\nMấy bên agency ở xa hứa hẹn đủ thứ trên trời dưới đất, nhưng họ có bao giờ xuống tận xưởng của các bác để xem quy trình sản xuất thế nào đâu? Họ làm sao hiểu được tính người Hải Phòng thích nhanh gọn, nói thật làm thật?\n\nEm nói thẳng: Đất Cảng Agency bên em không nhận tiền nếu không đo lường được kết quả cụ thể cho doanh nghiệp của các bác. Bác nào rảnh cứ qua văn phòng bên em uống chén chè, em chỉ ra 3 điểm nghẽn đang làm bác mất tiền oan suốt 6 tháng qua. Không hiệu quả em không lấy một xu."
    ],
    [
      3,
      "Joseph Sugarman",
      "Dẫn dắt & Kể chuyện",
      "Tạo sự tò mò & Kích thích ham muốn",
      "Tôi vừa từ chối một hợp đồng trị giá 150 triệu sáng nay.",
      "Lý do rất đơn giản. Chủ doanh nghiệp đó muốn viết quảng cáo nói quá về chất lượng sản phẩm để chốt đơn nhanh. Tôi bảo thẳng: \"Làm vậy ở Hải Phòng là tự sát\".\n\nNgười đất Cảng họ tinh lắm. Bạn lừa họ một lần, họ sẽ truyền tai nhau và cả họ nhà họ không bao giờ nhìn tới thương hiệu của bạn nữa. Anh ấy im lặng hồi lâu rồi nhận ra điều cốt lõi.\n\nQuảng cáo thành công không phải là nói dối, mà là cách kể lại sự thật sao cho cuốn hút nhất. Đọc tiếp bài viết dưới đây để biết cách chúng tôi giúp một thương hiệu nội thất địa phương vực dậy doanh số chỉ nhờ một câu chuyện thật tại xưởng gỗ."
    ],
    [
      4,
      "Eugene Schwartz",
      "Sắc bén & Trúng đích",
      "Thấu hiểu nhận thức thị trường",
      "BẠN MUỐN LẮP THÊM CHIẾC MÁY MỚI HAY THUÊ ĐỘI MARKETING LÀM THẬT?",
      "Nhiều chủ xưởng tại Hải Phòng vẫn nghĩ: Cứ có máy xịn, hàng tốt tự khắc khách sẽ đến. Đó là tư duy của 5 năm trước. Bây giờ đối thủ mọc lên sát sườn, phôi hàng của họ giống hệt của bạn. Khách hàng đứng trước quá nhiều lựa chọn và họ bắt đầu nghi ngờ mọi lời quảng cáo. Họ sợ mua đắt, sợ chất lượng kém.\n\nĐất Cảng Agency không làm marketing chung chung. Chúng tôi bóc tách nỗi hoài nghi lớn nhất của khách hàng đối với ngành của bạn, rồi dùng bằng chứng thực tế tại xưởng để chứng minh cho họ thấy bạn xứng đáng để họ xuống tiền.\n\nĐừng để máy móc tiền tỷ đắp chiếu chỉ vì thiếu đầu ra. Nhấp vào đây để chúng tôi đánh giá lại nguồn lực marketing hiện tại của bạn hoàn toàn miễn phí."
    ],
    [
      5,
      "Huỳnh Vĩnh Sơn",
      "Hóm hỉnh & Cá tính",
      "Góc nhìn ngược & Chơi chữ thông minh",
      "BA LÝ DO BẠN NÊN TRÁNH XA ĐẤT CẢNG AGENCY",
      "Thứ nhất, tụi tôi cực kỳ thẳng tay gạt đi những ý tưởng \"sang chảnh\" nhưng vô thưởng vô phạt. Ở đây chúng tôi làm marketing kiểu \"ăn sóng nói gió\", có sao nói vậy, thực tế và hiệu quả.\n\nThứ hai, bạn sẽ không nhận được những báo cáo đẹp lung linh với hàng triệu lượt hiển thị ảo. Đất Cảng Agency chỉ nói chuyện bằng đơn hàng, inbox và doanh số thật.\n\nThứ ba, tụi tôi lỳ lợm như thợ cả Hải Phòng, đã nhận dự án là bám sát sườn cho tới khi ra số mới thôi. Bác nào thích nghe lời ngọt ngào vẽ rồng vẽ phượng thì né bên em ra nhé! Còn nếu muốn làm thật, ra số thật thì nhắn tin cho tụi em ngay."
    ],
    [
      6,
      "Trương Tiếp Trương",
      "Trữ tình & Đậm đà bản sắc",
      "Thổi hồn văn hóa & Định vị cảm xúc thương hiệu",
      "Nơi những câu chuyện hào sảng được kể bằng ngôn ngữ của sự tử tế.",
      "Người Hải Phòng sinh ra giữa nắng gió biển khơi, mang trong mình dòng máu tự do, thẳng thắn nhưng đầy tình nghĩa. Chúng tôi hiểu rằng, mỗi thương hiệu tại vùng đất Cảng này đều mang một câu chuyện phi thường về ý chí lập nghiệp và tay nghề miệt mài của những người thợ.\n\nĐất Cảng Agency sinh ra để nâng niu những giá trị đó. Chúng tôi cùng bạn thêu dệt nên niềm tự hào quê hương, đưa những sản phẩm mang tâm huyết người Hải Phòng vươn xa khắp mọi miền Tổ quốc bằng những thông điệp chạm sâu vào lòng người. Hãy để chúng tôi kể câu chuyện của bạn."
    ],
    [
      7,
      "Đào Văn Hoàng",
      "Nhân văn & Chân thực",
      "Kết nối cộng đồng & Kể chuyện truyền cảm hứng",
      "Khi sự tử tế của doanh nghiệp chạm tới trái tim người tiêu dùng.",
      "Chúng tôi tin rằng chiến dịch marketing mạnh mẽ nhất luôn bắt nguồn từ trách nhiệm thực sự với cộng đồng. Đất Cảng Agency đồng hành cùng các doanh nghiệp địa phương để kể lại những hành trình tử tế, những đóng góp lặng thầm cho xã hội mà không cần tô vẽ hay phô trương.\n\nMới đây, chiến dịch đồng hành cùng nông dân vùng ven Hải Phòng đã giúp tiêu thụ hơn 20 tấn nông sản gặp khó khăn đầu ra. Quảng cáo không cần nói quá, quảng cáo chỉ cần là tấm gương phản chiếu những hành động tốt đẹp mà doanh nghiệp của bạn đang mang lại cho cuộc sống này. Hãy cùng chúng tôi xây dựng những thương hiệu tử tế."
    ],
    [
      8,
      "Kawa Nguyễn",
      "Chuẩn mực & Sư phạm",
      "Tư duy chiến lược & Định hình thương hiệu đa kênh",
      "XÂY DỰNG HỆ THỐNG MARKETING ĐA KÊNH ĐỒNG BỘ CHO DOANH NGHIỆP SME",
      "Rất nhiều doanh nghiệp tại Hải Phòng đang gặp phải tình trạng: Kênh Facebook nói một đường, Website viết một nẻo, còn nhân viên sales lại tư vấn theo cách hoàn toàn khác. Sự thiếu nhất quán này đang âm thầm làm suy giảm lòng tin của khách hàng.\n\nTại Đất Cảng Agency, chúng tôi chuẩn hóa thông điệp truyền thông của bạn thông qua hệ thống 4 trụ cột nội dung cốt lõi. Chúng tôi giúp doanh nghiệp đồng bộ hóa mọi điểm chạm truyền thông từ online đến offline, giúp khách hàng nhận diện vị thế chuyên nghiệp của bạn ngay lập tức. Đăng ký tham gia buổi Workshop tối ưu hóa kênh truyền thông của chúng tôi vào thứ Bảy tuần này tại link dưới đây."
    ],
    [
      9,
      "Linh Phan",
      "Đồng cảm & Chữa lành",
      "Viết như trò chuyện & Xây dựng thương hiệu cá nhân tự nhiên",
      "Bức thư muộn gửi những người bạn đang gồng gánh doanh nghiệp tại quê nhà...",
      "Nhiều đêm ngồi một mình tại văn phòng Đất Cảng Agency nhìn ra hướng cửa biển, mình rất hiểu cảm giác cô đơn của những người làm chủ. Gánh nặng chi phí vận hành, lương nhân viên, đơn hàng sụt giảm... có những lo toan không biết bày tỏ cùng ai.\n\nMình lập ra Đất Cảng Agency không phải để làm một đơn vị dịch vụ xa lạ. Mình muốn đây là nơi đồng hành, nơi lắng nghe và cùng bạn tháo gỡ từng nút thắt trên con đường tiếp cận khách hàng. Hãy cứ viết thật, chia sẻ thật về hành trình của bạn, khách hàng sẽ tự tìm đến bằng sự đồng cảm chân thành nhất. Nhắn tin cho mình nếu bạn muốn cùng ngồi xuống trò chuyện nhé."
    ]
  ];
  
  var startRow = 4;
  var numRows = dataset.length;
  var dataRange = sheet.getRange(startRow, 1, numRows, 6);
  dataRange.setValues(dataset);
  
  // --- ĐỊNH DẠNG CHI TIẾT CỦA CÁC CỘT DỮ LIỆU ---
  dataRange.setFontSize(10);
  dataRange.setVerticalAlignment("top"); // Canh lề trên để nội dung dài dễ đọc
  
  // Cột STT (Cột A)
  var colSTT = sheet.getRange(startRow, 1, numRows, 1);
  colSTT.setHorizontalAlignment("center");
  colSTT.setFontWeight("bold");
  colSTT.setFontColor("#475569");
  
  // Cột Copywriter (Cột B)
  var colName = sheet.getRange(startRow, 2, numRows, 1);
  colName.setFontWeight("bold");
  colName.setHorizontalAlignment("center");
  colName.setFontColor("#0f172a");
  
  // Cột Văn phong (Cột C)
  var colStyle = sheet.getRange(startRow, 3, numRows, 1);
  colStyle.setFontStyle("italic");
  colStyle.setHorizontalAlignment("center");
  colStyle.setFontColor("#0284c7");
  
  // Cột Điểm mạnh, Tiêu đề, Nội dung (Cột D, E, F)
  var textRange = sheet.getRange(startRow, 4, numRows, 3);
  textRange.setWrap(true); // Tự động xuống dòng
  textRange.setHorizontalAlignment("left");
  
  // Tiêu đề bài viết (Cột E)
  var colTitle = sheet.getRange(startRow, 5, numRows, 1);
  colTitle.setFontWeight("bold");
  colTitle.setFontColor("#0f172a");
  
  // --- THIẾT KẾ ĐƯỜNG KẺ & TÔ MÀU XEN KẼ (Zebra striping) ---
  for (var i = 0; i < numRows; i++) {
    var currentRow = startRow + i;
    var rowRange = sheet.getRange(currentRow, 1, 1, 6);
    if (i % 2 === 0) {
      rowRange.setBackground("#ffffff");
    } else {
      rowRange.setBackground("#f8fafc"); // Màu nền xám xanh nhạt dịu mắt
    }
  }
  
  // Thiết lập đường viền lưới mảnh màu nhạt để tạo chiều sâu
  var tableRange = sheet.getRange(3, 1, numRows + 1, 6);
  tableRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  // --- ĐỊNH VỊ ĐỘ RỘNG HỢP LÝ CHO CÁC CỘT ---
  sheet.setColumnWidth(1, 55);   // STT
  sheet.setColumnWidth(2, 160);  // Tác giả
  sheet.setColumnWidth(3, 190);  // Văn phong
  sheet.setColumnWidth(4, 220);  // Điểm mạnh cốt lõi
  sheet.setColumnWidth(5, 300);  // Tiêu đề Hook
  sheet.setColumnWidth(6, 600);  // Nội dung chi tiết bài đăng
  
  SpreadsheetApp.flush();
}
