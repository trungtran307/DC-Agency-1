/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG CLIENT BRIEF DALLAS STUDIO (DIRECT-RUN)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets) của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createClientBriefSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 6. Trang tính sẽ trực tiếp tạo thêm một sheet mới dạng "BRIEF - [Tên Thương Hiệu]" và định dạng hiển thị phong cách Warm Beige & Brown lãng mạn.
 */

// ==========================================
// NỘI DUNG BRIEF DẠNG MARKDOWN CỦA DALLAS STUDIO
// ==========================================
var rawBriefMarkdown = `
# 📋 MẪU THU THẬP THÔNG TIN CLIENT CHUẨN HÓA (CLIENT BRIEF)
*Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số*

---

## I. THÔNG TIN CHUNG THƯƠNG HIỆU (GENERAL BRAND INFORMATION)

* **Tên doanh nghiệp/Thương hiệu:** Dallas Studio (Dallas Bridal & Wedding)
* **Sản phẩm/Ngành hàng kinh doanh:** Cửa hàng váy cưới & Studio ảnh cưới (Bridal Store & Wedding Photography) - Cung cấp dịch vụ cho thuê váy cưới thiết kế cao cấp, chụp ảnh cưới (Pre-wedding & Phóng sự cưới), trang điểm cô dâu và trang trí sự kiện/tiệc cưới trọn gói.
* **Website/Fanpage hiện tại (nếu có):**
  - Fanpage chính thức: https://www.facebook.com/profile.php?id=100088915753596
  - Kênh đối tác trang trí: https://www.facebook.com/NhaBeDecor/ (Nhà Bé Decor & Event)
* **Thông tin người đại diện làm việc:**
  - *Họ và tên:* Người phụ trách Dallas Studio (Liên hệ qua đại diện quản lý thương hiệu)
  - *Chức vụ:* Đại diện quản lý vận hành studio
  - *Số điện thoại & Email:* 0901.597.997 (hoặc 0921.597.997) - dallasweddinghp@gmail.com
  - *Địa chỉ cơ sở:* 
    - Cơ sở 1: 179 Tôn Đức Thắng, Lê Chân, Hải Phòng.
    - Cơ sở 2: 94/213 Thiên Lôi, Lê Chân, Hải Phòng.

---

## II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI (THE 5 PILLARS)

### 1. Mục tiêu Chiến dịch (Business & Campaign Objectives)
*Những mục tiêu cụ thể khách hàng muốn đạt được sau khi kết thúc chiến dịch cùng Đất Cảng Agency là gì?*
- [x] **Tạo Lead/Inbox trực tiếp:** Tiếp cận các cặp đôi đang lên kế hoạch kết hôn tại Hải Phòng để nhận về tối thiểu 60-80 inbox hỏi bảng giá và đặt lịch tư vấn trực tiếp tại studio mỗi tháng.
- [x] **Nhận diện thương hiệu (Brand Awareness):** Định vị Dallas Studio là thương hiệu váy cưới thiết kế và chụp ảnh cưới phong cách Hàn Quốc/Tối giản lãng mạn hàng đầu cho giới trẻ Hải Phòng.
- [x] **Phát triển kênh truyền thông:** Xây dựng nội dung Fanpage, tối ưu hóa thước phim ngắn (Facebook Reels/TikTok) chia sẻ khoảnh khắc hậu trường và thử váy cưới của cô dâu để thu hút tệp khách hàng tự nhiên.
- [ ] **Ra mắt sản phẩm mới:** Giới thiệu bộ sưu tập váy cưới mới.
* *Chỉ số đo lường (KPI) mong muốn cụ thể:*
  - Đạt tối thiểu 30.000 lượt tiếp cận tự nhiên từ các bạn trẻ trong độ tuổi kết hôn tại Hải Phòng và lân cận mỗi tháng.
  - Chuyển đổi tối thiểu 70 khách hàng tiềm năng gửi tin nhắn/đăng ký nhận báo giá trọn gói/tháng.
  - Tăng trưởng lượng theo dõi Fanpage đạt mức ổn định +1.000 followers thực tế trong chiến dịch.

### 2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (Product & USP)
*Đặc tính sản phẩm và lý do lớn nhất để khách hàng chọn bạn thay vì đối thủ?*
* **Mô tả ngắn về sản phẩm/dịch vụ cốt lõi:**
  - **Cho thuê váy cưới (Dallas Bridal):** Váy cưới thiết kế cao cấp, váy cưới nhập khẩu Hàn Quốc chuẩn form, tôn dáng cô dâu.
  - **Chụp ảnh cưới trọn gói (Pre-wedding):** Gói chụp ảnh cưới tại studio (concept tối giản, Hàn Quốc) hoặc chụp ngoại cảnh, phim trường.
  - **Chụp ảnh phóng sự cưới (Wedding Journalism):** Ghi lại chân thực mọi khoảnh khắc cảm xúc trong ngày ăn hỏi, ngày cưới.
  - **Trang điểm cô dâu (Bridal Makeup):** Makeup trong trẻo, tự nhiên tôn nét đẹp sẵn có của cô dâu.
  - **Trang trí tiệc cưới/ăn hỏi trọn gói:** Kết hợp cùng đối tác chiến lược Nhà Bé Decor cung cấp dịch vụ decor gia tiên, tiệc nhà hàng độc bản.
* **Lợi thế bán hàng độc nhất (USP - Unique Selling Proposition):**
  - **Hệ sinh thái dịch vụ cưới hỏi đồng bộ:** Là sự kết hợp hoàn hảo giữa Dallas Studio (ảnh cưới, váy cưới, makeup) và Nhà Bé Decor & Event (đơn vị trang trí lễ cưới hỏi hàng đầu Hải Phòng). Khách hàng được sở hữu giải pháp trọn gói đồng bộ từ hình ảnh đến không gian tiệc cưới với mức chiết khấu tốt nhất.
  - **Phong cách ảnh cưới tự nhiên, cảm xúc (Emotional & Minimalist):** Khác biệt với lối chụp truyền thống đơ cứng rập khuôn, Dallas Studio tập trung bắt trọn các khoảnh khắc tự nhiên, nụ cười chân thật và câu chuyện tình yêu riêng biệt của mỗi cặp đôi theo phong cách Hàn Quốc thanh lịch.
  - **Bộ sưu tập váy cưới thiết kế liên tục cập nhật:** Đa dạng kiểu dáng từ công chúa bồng bềnh đến tối giản tinh tế, cam kết váy luôn mới và được chuẩn hóa vừa vặn với số đo của từng cô dâu.
* **Bảng giá bán/Phân khúc giá:**
  - Phân khúc tầm trung đến cận cao cấp:
    - Gói chụp ảnh cưới Studio tối giản: Từ 5.500.000 VNĐ - 8.000.000 VNĐ.
    - Gói chụp phim trường/Ngoại cảnh: Từ 8.500.000 VNĐ - 15.000.000 VNĐ.
    - Gói trọn gói cưới (chụp ảnh, váy cưới, makeup ngày cưới): Từ 12.000.000 VNĐ - 22.000.000 VNĐ.
* **Điểm yếu/Rào cản của sản phẩm (nếu có):**
  - Mang tính chất thời vụ cao (mùa cưới từ tháng 8 đến tháng 3 âm lịch năm sau), lượng khách dồn dập vào cuối tuần đòi hỏi năng lực vận hành của ekip chụp và makeup phải cực kỳ linh hoạt và chuẩn xác.

### 3. Chân dung Khách hàng Mục tiêu (Target Audience)
*Ai là người chi tiền thực tế cho sản phẩm này?*
* **Nhóm đối tượng chính (B2C):**
  - Các cặp đôi trẻ (cô dâu và chú rể) sắp kết hôn, sinh sống và làm việc tại Hải Phòng hoặc các tỉnh lân cận (Quảng Ninh, Hải Dương).
* **Đặc điểm nhân khẩu học:**
  - *Độ tuổi:* 22 - 32 tuổi.
  - *Khu vực địa lý:* Thành phố Hải Phòng (các quận Lê Chân, Ngô Quyền, Hồng Bàng, huyện Thủy Nguyên...).
  - *Thu nhập:* Thu nhập cá nhân từ khá trở lên (từ 10.000.000 VNĐ/tháng trở lên), có tích lũy riêng để chuẩn bị cho đám cưới.
* **Nỗi đau thầm kín (Pain Points) khi mua sản phẩm cùng loại trên thị trường:**
  - Sợ ảnh cưới bị rập khuôn, tạo dáng đơ cứng giống hệt các cặp đôi khác, chỉnh sửa ảnh quá đà làm gương mặt không còn tự nhiên.
  - Lo sợ chi phí phát sinh ẩn sau khi ký hợp đồng (như phí vào phim trường, phí đi lại của ekip, phí thuê thêm váy...).
  - Sợ váy cưới tại studio cũ hỏng, rách, lỗi mốt hoặc không được chuẩn bị kỹ càng trước ngày trọng đại.
  - Quá bận rộn, mệt mỏi khi phải tự tìm kiếm và làm việc độc lập với nhiều bên (bên thuê váy, bên chụp ảnh, bên trang trí tiệc cưới).
* **Mong muốn/Kỳ vọng lớn nhất (Desires):**
  - Có một bộ ảnh cưới lãng mạn, nhẹ nhàng, ghi dấu được cảm xúc thật của hai người để làm kỷ niệm trọn đời.
  - Quy trình làm việc và bảng giá minh bạch, trọn gói tiện lợi, cam kết không phát sinh chi phí.
  - Cô dâu được khoác lên mình chiếc váy cưới lộng lẫy nhất, trang điểm xinh đẹp rạng rỡ nhưng vẫn giữ được nét tự nhiên, thanh tú của mình.

### 4. Bối cảnh Thị trường & Đối thủ Cạnh tranh (Competitors & Market Context)
*Đối thủ lớn nhất đang lấy đi khách hàng của bạn là ai?*
* **Top 3 đối thủ cạnh tranh trực tiếp tại Hải Phòng:**
  - 1. *Studio Cưới A (Thương hiệu truyền thống lâu năm):* Điểm mạnh: Quy mô lớn, sở hữu phim trường riêng khép kín / Điểm yếu: Phong cách chụp hình cũ, tạo dáng sến, photoshop ảnh lỗi mốt.
  - 2. *Studio Cưới B (Chuyên thiết kế váy cao cấp):* Điểm mạnh: Nổi tiếng với các dòng váy cưới đắt đỏ, sang xịn / Điểm yếu: Giá các gói chụp cưới đi kèm rất cao, không tiếp cận được tệp khách hàng tầm trung.
  - 3. *Ekip Freelance Nhiếp ảnh & Makeup tự do:* Điểm mạnh: Chụp ảnh tự nhiên, giá thành linh hoạt / Điểm yếu: Không có showroom thử váy, cô dâu tự lo trang phục, tính chuyên nghiệp và cam kết dịch vụ thấp.
* **Sự khác biệt lớn nhất doanh nghiệp muốn định vị trước đối thủ:**
  - Dallas Studio là một "Bridal Studio & Storyteller" – không chỉ là nơi chụp ảnh, chúng tôi kể lại câu chuyện tình yêu của hai bạn bằng hình ảnh và mang đến không gian cưới trọn vẹn nhất thông qua giải pháp kết hợp trang trí cùng Nhà Bé Decor.

### 5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)
*Các thông số giới hạn thực thi dự án.*
* **Tổng ngân sách dự kiến (cho quảng cáo và sản xuất):** 15.000.000 VNĐ/tháng.
* **Thời gian mong muốn triển khai:** Triển khai từ ngày 01/06/2026, thời gian kéo dài 6 tháng bao trùm toàn bộ mùa cưới 2026 - 2027.
* **Ràng buộc đặc thù khác (nếu có):**
  - Hình ảnh và video truyền thông phải sử dụng 100% hình ảnh thực tế của khách hàng chụp tại Dallas Studio hoặc ảnh thực tế cô dâu chú rể Hải Phòng (tuyệt đối không dùng ảnh mẫu nước ngoài, ảnh stock tải trên mạng).

---

## III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION & TONE OF VOICE)

* **Phong cách truyền thông mong muốn (Brand Voice):**
  - [ ] **Chuyên nghiệp, Đáng tin cậy**
  - [ ] **Hóm hỉnh, Cá tính**
  - [x] **Chân thực, Đời thường**
  - [x] **Lãng mạn, Thanh lịch, Đầy cảm xúc**
* **Quy chuẩn nhận diện thương hiệu số (nếu có):**
  - *Màu sắc chủ đạo:* Trắng tinh khôi, Nâu ấm (Beige/Warm Brown) và Kem nhạt mang lại cảm giác ấm áp, tinh tế và lãng mạn.
  - *Yêu cầu logo:* Sử dụng file logo chính thức tại thư mục Logo Đất Cảng (tên tệp: logo.jpg) trên toàn bộ hình ảnh, video và các ấn phẩm thiết kế số.
* **Cấm kỵ của thương hiệu (Brand Don'ts):**
  - *Nội dung/Từ ngữ không được dùng:* Không sử dụng những từ ngữ giật gân, rẻ tiền, sáo rỗng hoặc ngôn từ so sánh dìm hàng các studio khác.
  - *Quy định hình ảnh:* Tránh các góc chụp quá sến sẩm, trang điểm đậm làm đơ cứng khuôn mặt hoặc chỉnh sửa màu sắc ảnh quá sặc sỡ, mất tự nhiên.
`;

/**
 * Hàm chính thực thi việc phân tích cú pháp Markdown và tạo Sheet Client Brief
 */
function createClientBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawBriefMarkdown || rawBriefMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Bạn chưa dán nội dung Client Brief dạng Markdown hợp lệ vào biến 'rawBriefMarkdown' ở đầu mã nguồn!");
    return;
  }
  
  // Phân tích cú pháp Markdown để trích xuất dữ liệu bằng trình phân tích tối ưu
  var briefData = parseBriefMarkdown(rawBriefMarkdown);
  var brandName = briefData.brandName;
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ! Vui lòng kiểm tra lại cấu trúc Markdown.");
    return;
  }
  
  var baseName = "BRIEF - " + brandName;
  var sheetName = baseName;
  var counter = 1;
  
  // Kiểm tra tên trang tính để tránh ghi đè dữ liệu cũ
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  
  // Thiết lập phông chữ đồng bộ cho toàn bộ bảng tính
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  
  // --- THIẾT KẾ BANNER TIÊU ĐỀ CHÍNH (Dòng 1) ---
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("CLIENT BRIEFING - THƯƠNG HIỆU: " + brandName.toUpperCase());
  titleCell.setBackground("#5e544c"); // Nền Nâu ấm sẫm đại diện cho Dallas Studio
  titleCell.setFontColor("#fdfbf7"); // Chữ kem sáng
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  // Dòng 2 trống tạo khoảng thở tự nhiên cho bảng biểu
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ TIÊU ĐỀ CỘT - HEADERS (Dòng 3) ---
  var headers = ["Hạng mục khảo sát", "Yêu cầu chi tiết", "Nội dung phản hồi từ Client"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#8c7b6e"); // Màu nâu ấm trung tính
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 35);
  
  var data = [];
  var rowStyles = []; // Lưu cấu trúc hàng phục vụ định dạng
  
  var currentSec = "";
  var currentSubSec = "";
  var dataRowIdx = 4;
  
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    
    // Nếu chuyển sang Section lớn mới (H2), chèn một dòng tiêu đề phần
    if (item.section !== currentSec) {
      currentSec = item.section;
      data.push([currentSec.toUpperCase(), "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SECTION" });
      dataRowIdx++;
    }
    
    // Nếu chuyển sang Sub-section mới (H3), chèn một dòng tiêu đề phụ
    if (item.subSection && item.subSection !== currentSubSec) {
      currentSubSec = item.subSection;
      data.push(["   " + currentSubSec, "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SUBSECTION" });
      dataRowIdx++;
    }
    
    data.push(["", item.key, item.value]);
    rowStyles.push({ row: dataRowIdx, type: "DATA", idx: i });
    dataRowIdx++;
  }
  
  var numRows = data.length;
  var dataRange = sheet.getRange(4, 1, numRows, 3);
  dataRange.setValues(data);
  
  // --- ĐỊNH DẠNG TỪNG DÒNG THEO NGUYÊN TẮC THẨM MỸ CAO (CHỐNG MẤT CHỮ) ---
  dataRange.setFontSize(10);
  dataRange.setVerticalAlignment("top"); // Căn lề trên giúp văn bản dài dễ nhìn
  
  for (var k = 0; k < rowStyles.length; k++) {
    var style = rowStyles[k];
    var r = style.row;
    var rowRange = sheet.getRange(r, 1, 1, 3);
    
    if (style.type === "SECTION") {
      rowRange.merge();
      rowRange.setBackground("#5e544c"); // Nền nâu đậm
      rowRange.setFontColor("#fdfbf7"); // Chữ kem sáng
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28); // Dòng section cố định chiều cao hợp lý
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#faf6f0"); // Nền kem sữa cực nhạt
      rowRange.setFontColor("#4e463f"); // Chữ nâu đen
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(10);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 24); // Dòng subsection cố định chiều cao hợp lý
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      // Định dạng Cột Tiêu chí (Cột B): Văn bản ngắn, CẤM ngắt dòng vô lý
      cellKey.setFontWeight("bold");
      cellKey.setFontColor("#786c62"); // Màu nâu đất
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false); // Ép hiển thị trên một dòng duy nhất
      
      // Định dạng Cột Phản hồi (Cột C): Văn bản dài, tự xuống dòng tự động
      cellValue.setFontColor("#2d2824"); // Chữ nâu đen sẫm
      cellValue.setWrap(true); // Xuống dòng tự động
      cellValue.setHorizontalAlignment("left");
      
      // Zebra striping cho dữ liệu
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#fdfbf9"); // Kem nhạt mượt mà
      }
      
      // TUYỆT ĐỐI KHÔNG gọi setRowHeight trên các dòng DATA chứa nội dung dài
      // để Google Trang tính tự động giãn dòng theo chiều cao thực tế của chữ, tránh mất chữ.
    }
  }
  
  // Thiết lập viền lưới mảnh màu kem xám dịu để phân tách
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#e9e4df", SpreadsheetApp.BorderStyle.SOLID);
  
  // Định vị độ rộng cột hào phóng để đảm bảo hiển thị đẹp mắt, không ngắt dòng vụn vặt
  sheet.setColumnWidth(1, 220); // Cột Hạng mục lớn
  sheet.setColumnWidth(2, 350); // Cột Tiêu chí (Mở rộng từ 250 lên 350 để chứa trọn vẹn văn bản ngắn)
  sheet.setColumnWidth(3, 750); // Cột Phản hồi (Mở rộng từ 650 lên 750 để tạo không gian thoáng rộng)
  
  SpreadsheetApp.flush();
  Logger.log("Đã tạo và định dạng Client Brief thành công tại sheet '" + sheetName + "'!");
}

/**
 * Trình phân tích cú pháp Markdown siêu việt, nhận diện linh hoạt các định dạng in đậm/in nghiêng
 */
function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  var brandName = "Khách hàng mới";
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    // Tìm tên thương hiệu
    if (line.indexOf("* **Tên doanh nghiệp/Thương hiệu:**") !== -1) {
      var nameVal = line.replace("* **Tên doanh nghiệp/Thương hiệu:**", "").trim();
      if (nameVal && nameVal.indexOf("[Điền") === -1) {
        brandName = nameVal;
      }
    }
    
    // Phát hiện Section lớn (##)
    if (line.startsWith("## ")) {
      currentSection = line.replace("## ", "").trim();
      currentSubSection = "";
      continue;
    }
    
    // Phát hiện Sub-section (###)
    if (line.startsWith("### ")) {
      currentSubSection = line.replace("### ", "").trim();
      continue;
    }
    
    // Xử lý Hộp kiểm lựa chọn (Checkbox)
    if (line.startsWith("- [x] ") || line.startsWith("- [X] ") || line.startsWith("- [ ] ")) {
      var checked = line.startsWith("- [x] ") || line.startsWith("- [X] ");
      var text = line.substring(6).trim();
      
      // Dọn sạch định dạng in đậm trong văn bản lựa chọn nếu có
      text = text.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
      
      if (checked) {
        items.push({
          section: currentSection,
          subSection: currentSubSection,
          key: "Định hướng / Lựa chọn",
          value: "☑️ " + text
        });
      }
      continue;
    }
    
    // Trình phân tích dòng thông tin chung (Xử lý cả bullet points, tab thụt lề, in đậm ** và in nghiêng *)
    // Loại bỏ ký tự bullet dẫn đầu: *, -,   -
    var cleanLine = line.replace(/^[\*\-\s]+/, "").trim();
    
    // Kiểm tra và bỏ qua định dạng dòng kẻ ngang hoặc danh mục rỗng
    if (cleanLine.startsWith("---") || cleanLine === "") continue;
    
    var colonIdx = cleanLine.indexOf(":");
    
    if (colonIdx !== -1) {
      var rawKey = cleanLine.substring(0, colonIdx).trim();
      var rawVal = cleanLine.substring(colonIdx + 1).trim();
      
      // Dọn dẹp ký tự định dạng markdown in đậm/in nghiêng (*, **, _) ở đầu và cuối Key/Value
      var key = rawKey.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
      var val = rawVal.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
      
      // Loại bỏ các trường chỉ dẫn mặc định chưa được điền
      if (val && val.indexOf("[Ví dụ") === -1 && val.indexOf("[Điền") === -1 && val.indexOf("[Mô tả") === -1 && val.indexOf("[Thông tin") === -1 && val.indexOf("[Link") === -1) {
        
        // Loại bỏ trường hợp key trùng lặp tiêu đề phụ
        if (key.toLowerCase() !== "phong cách truyền thông mong muốn (brand voice)") {
          items.push({
            section: currentSection,
            subSection: currentSubSection,
            key: key,
            value: val
          });
        }
      }
    }
  }
  return { brandName: brandName, items: items };
}
