/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG CLIENT BRIEF DALLAS STUDIO (DIRECT-RUN)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets) của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createClientBriefSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 6. Trang tính sẽ trực tiếp tạo thêm một sheet mới dạng "BRIEF - [Tên Thương Hiệu]" và định dạng hiển thị tông màu Nâu sô-cô-la & Kem sữa nhã nhặn khớp với Logo.
 */

// ==========================================
// NỘI DUNG BRIEF DẠNG MARKDOWN CỦA DALLAS STUDIO
// ==========================================
var rawBriefMarkdown = `
# 📋 MẪU THU THẬP THÔNG TIN CLIENT CHUẨN HÓA (CLIENT BRIEF)
*Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số*

---

## I. THÔNG TIN CHUNG THƯƠNG HIỆU (GENERAL BRAND INFORMATION)

* **Tên doanh nghiệp/Thương hiệu:** Tiệm cưới Dallas (Dallas Studio)
* **Sản phẩm/Ngành hàng kinh doanh:** Cửa hàng váy cưới & Studio ảnh cưới (Bridal Store & Wedding Photography) - Cung cấp dịch vụ cho thuê váy cưới thiết kế cao cấp, chụp ảnh cưới (Pre-wedding & Phóng sự cưới) và trang điểm cô dâu.
* **Website/Fanpage hiện tại (nếu có):**
  - Fanpage chính thức: https://www.facebook.com/profile.php?id=100088915753596
* **Thông tin người đại diện làm việc:**
  - *Họ và tên:* Vũ Thu Trang
  - *Chức vụ:* Chủ doanh nghiệp (Owner)
  - *Số điện thoại & Email:* 0942460556 - dallasweddingstudio@gmail.com
  - *Địa chỉ cơ sở:* 104 QUÁN TOAN - HÙNG VƯƠNG - HỒNG BÀNG - HẢI PHÒNG ( Ngay ngã 4 Quán Toan - cạnh Viettel )

---

## II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI (THE 5 PILLARS)

### 1. Mục tiêu Chiến dịch (Business & Campaign Objectives)
*Những mục tiêu cụ thể khách hàng muốn đạt được sau khi kết thúc chiến dịch cùng Đất Cảng Agency là gì?*
- [x] **Tạo Lead/Inbox trực tiếp:** Tăng doanh số bán hàng, có khách hàng liên hệ trực tiếp (tiếp cận các cặp đôi đang lên kế hoạch kết hôn tại Hải Phòng để nhận tin nhắn hỏi bảng giá và đặt lịch tư vấn trực tiếp tại studio).
- [x] **Nhận diện thương hiệu (Brand Awareness):** Định vị Dallas Studio là thương hiệu váy cưới thiết kế và chụp ảnh cưới lãng mạn hàng đầu tại Hải Phòng.
- [ ] **Phát triển kênh truyền thông:** Xây dựng mới hoặc tối ưu hóa Fanpage/TikTok (tăng người theo dõi, tương tác).
- [ ] **Ra mắt sản phẩm mới:** Giới thiệu dòng sản phẩm đặc thù tới thị trường.
* *Chỉ số đo lường (KPI) mong muốn cụ thể:* 80% là khách hàng, 20% là thương hiệu.

### 2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (Product & USP)
*Đặc tính sản phẩm và lý do lớn nhất để khách hàng chọn bạn thay vì đối thủ?*
* **Mô tả ngắn về sản phẩm/dịch vụ cốt lõi:** Cho thuê váy cưới thiết kế cao cấp, chụp ảnh cưới trọn gói (Pre-wedding & Phóng sự cưới) và trang điểm cô dâu.
* **Lợi thế bán hàng độc nhất (USP - Unique Selling Proposition):** Gu chụp ảnh, có phim trường.
* **Bảng giá bán/Phân khúc giá:** 500$ - 1000$ (cho mỗi gói dịch vụ).
* **Điểm yếu/Rào cản của sản phẩm (nếu có):** Dịch vụ mang tính chất thời vụ cao (tập trung vào mùa cưới từ tháng 8 đến tháng 3 năm sau); tệp khách hàng thường chỉ sử dụng dịch vụ một lần trong đời, tỷ lệ khách hàng cũ quay lại thấp.

### 3. Chân dung Khách hàng Mục tiêu (Target Audience)
*Ai là người chi tiền thực tế cho sản phẩm này?*
* **Nhóm đối tượng chính (B2C / B2B):**
  - **Nhóm 1 - Cặp đôi trẻ hiện đại (18 - 25 tuổi):** Ưa thích phong cách ảnh cưới lãng mạn, nhẹ nhàng, tự nhiên; mong muốn khoác lên mình các thiết kế váy cưới trẻ trung; nhạy cảm với các xu hướng trên mạng xã hội (Reels, TikTok).
  - **Nhóm 2 - Cặp đôi công sở bận rộn (25 - 34 tuổi):** Ưu tiên sự chuyên nghiệp, quy trình phục vụ trọn gói nhanh gọn, báo giá minh bạch không phát sinh chi phí ẩn.
  - **Nhóm 3 - Cặp đôi phân khúc khá/cao cấp:** Yêu cầu khắt khe về chất lượng váy cưới thiết kế độc bản (chuẩn form, may đo) và có nhu cầu cá nhân hóa cao cho các concept ảnh cưới của riêng mình.
* **Đặc điểm nhân khẩu học:**
  - *Độ tuổi:* 18 - 34 tuổi (tập trung vào nhóm 18-24 và 25-34).
  - *Khu vực địa lý:* Hải Phòng (80% - trong đó có 40-50% ở gần studio), Quảng Ninh và Hà Nội.
  - *Thu nhập:* Khá trở lên (thu nhập cá nhân từ 12 - 15 triệu VNĐ/tháng trở lên, hoặc thu nhập hộ gia đình từ 25 - 30 triệu VNĐ/tháng).
* **Nỗi đau thầm kín (Pain Points) khi mua sản phẩm cùng loại trên thị trường:**
  - Lo sợ ảnh cưới bị rập khuôn, các tư thế tạo dáng đơ cứng giống hệt các cặp đôi khác, chỉnh sửa photoshop quá đà làm mất đi nét tự nhiên của gương mặt.
  - Lo ngại chi phí phát sinh mập mờ sau khi ký hợp đồng (như phí di chuyển của ekip, phí vào cửa phim trường, phí trang điểm sớm...).
  - Váy cưới thực tế tại studio bị cũ hỏng, lỗi mốt, không chuẩn form thiết kế hoặc không được chuẩn bị chu đáo trước ngày chụp/ngày cưới.
  - Lo lắng về thái độ làm việc của ekip (nhiếp ảnh gia, trợ lý) thiếu nhiệt tình, khó chịu trong buổi chụp hình kéo dài gây mệt mỏi và ức chế tâm lý cho cặp đôi.
  - Sợ phong cách trang điểm bị lỗi thời, quá đậm làm cô dâu bị sến hoặc thay đổi hoàn toàn nét đẹp tự nhiên của khuôn mặt.
  - Lo ngại chất lượng album cưới in ra bị mờ nhòe, màu sắc lệch chuẩn hoặc dễ bị ẩm mốc, bong tróc sau một thời gian ngắn.
  - Lo sợ thời gian bàn giao ảnh chỉnh sửa và album kéo dài, trễ hẹn làm ảnh hưởng trực tiếp đến ngày cưới.
* **Mong muốn/Kỳ vọng lớn nhất (Desires):**
  - Có một bộ ảnh cưới lãng mạn, nhẹ nhàng, ghi dấu được cảm xúc chân thực của hai người để làm kỷ niệm trọn đời.
  - Quy trình làm việc và bảng giá minh bạch, trọn gói tiện lợi, cam kết không phát sinh thêm chi phí ngoài thỏa thuận.
  - Cô dâu được khoác lên mình chiếc váy cưới thiết kế tôn dáng lộng lẫy nhất, trang điểm xinh đẹp rạng rỡ nhưng vẫn giữ nét thanh tú tự nhiên.
  - Mong muốn được ekip tư vấn concept chụp ảnh cá nhân hóa độc bản, gắn liền với câu chuyện tình yêu của riêng mình thay vì chụp rập khuôn theo mẫu.
  - Kỳ vọng nhận được sự hỗ trợ nhiệt tình, vui vẻ từ ekip chụp để tạo không khí thoải mái, tự nhiên nhất trước ống kính.
  - Mong muốn bàn giao sản phẩm (album in, ảnh cổng, file ảnh chỉnh sửa và ảnh gốc) đầy đủ và đúng hẹn theo cam kết trong hợp đồng.

### 4. Bối cảnh Thị trường & Đối thủ Cạnh tranh (Competitors & Market Context)
*Đối thủ lớn nhất đang lấy đi khách hàng của bạn là ai?*
* **Top 4 đối thủ cạnh tranh trực tiếp tại Hải Phòng:** Calila Wedding (185 Tô Hiệu), Layla Bridal Studio (Ngã 5 Sân bay), Hoang Hollywood Bridal (113 Trần Nguyên Hãn), LAEM Couture Wedding (145 Trần Nguyên Hãn)
* **Đối thủ ngoại tỉnh ảnh hưởng đến xu hướng:** Mây Wedding, Triệu Cường Studio (Hà Nội), PhinDump Wedding (Đà Nẵng)
* **Sự khác biệt lớn nhất doanh nghiệp muốn định vị trước đối thủ:** Định vị Dallas Studio là thương hiệu váy cưới thiết kế và chụp ảnh cưới lãng mạn hàng đầu tại Hải Phòng.

### 5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)
*Các thông số giới hạn thực thi dự án.*
* **Tổng ngân sách dự kiến (cho quảng cáo và sản xuất):** 
* **Thời gian mong muốn triển khai:** Bắt đầu từ tháng 6 (Thời gian triển khai dự kiến: 06 Tháng).
* **Ràng buộc đặc thù khác (nếu có):**
  - Hình ảnh và video truyền thông phải sử dụng 100% hình ảnh sản phẩm và khách hàng thực tế tại Dallas Studio (tuyệt đối không dùng ảnh mẫu nước ngoài, ảnh stock tải trên mạng).
  - Đảm bảo tính bảo mật hình ảnh của khách hàng, chỉ đăng tải truyền thông khi có sự đồng ý bằng văn bản hoặc tin nhắn xác nhận.

---

## III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION & TONE OF VOICE)

* **Phong cách truyền thông mong muốn (Brand Voice):**
  - [ ] **Chuyên nghiệp, Đáng tin cậy**
  - [ ] **Hóm hỉnh, Cá tính**
  - [x] **Chân thực, Đời thường** (Kể các câu chuyện thử váy cưới thực tế, hậu trường chụp ảnh tự nhiên)
  - [x] **Lãng mạn, Thanh lịch, Đầy cảm xúc** (Tập trung vào thẩm mỹ và câu chuyện tình yêu chân thực)
* **Quy chuẩn nhận diện thương hiệu số (nếu có):**
  - *Màu sắc chủ đạo:* Nâu ấm/Sô-cô-la sẫm (#5a4647) và màu Kem nhạt (#fffaee) đại diện cho sự ấm áp, lãng mạn, cổ điển và ngọt ngào.
  - *Yêu cầu logo:* Sử dụng file logo chính thức tại thư mục Dallas Studio (tên tệp: logo.jpg) trên toàn bộ hình ảnh, video và các ấn phẩm thiết kế số.
* **Cấm kỵ của thương hiệu (Brand Don'ts):**
  - *Nội dung/Từ ngữ không được dùng:* Không sử dụng những từ ngữ giật gân, rẻ tiền hoặc ngôn từ so sánh dìm hàng các studio khác; tránh các chương trình khuyến mãi giảm giá quá sâu làm mất đi tính cao cấp của thương hiệu váy thiết kế.
  - *Quy định hình ảnh:* Tránh các góc chụp quá sến sẩm, trang điểm quá đậm làm đơ cứng khuôn mặt hoặc chỉnh sửa màu sắc ảnh quá sặc sỡ, mất tự nhiên.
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
  titleCell.setBackground("#5a4647"); // Nền nâu sô-cô-la sẫm từ Logo Dallas
  titleCell.setFontColor("#fffaee"); // Chữ màu kem nhạt từ Logo Dallas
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
  headerRange.setBackground("#5a4647"); // Đồng bộ màu nâu sô-cô-la sẫm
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
      rowRange.setBackground("#5a4647"); // Nền nâu sô-cô-la sẫm
      rowRange.setFontColor("#fffaee"); // Chữ kem nhạt
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28); // Dòng section cố định chiều cao hợp lý
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#fffaee"); // Nền kem sữa cực nhạt từ Logo
      rowRange.setFontColor("#5a4647"); // Chữ nâu sô-cô-la sẫm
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
      cellKey.setFontColor("#5a4647"); // Màu nâu sô-cô-la
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false); // Ép hiển thị trên một dòng duy nhất
      
      // Định dạng Cột Phản hồi (Cột C): Văn bản dài, tự xuống dòng tự động
      cellValue.setFontColor("#2d2824"); // Chữ sẫm tối dễ đọc
      cellValue.setWrap(true); // Xuống dòng tự động
      cellValue.setHorizontalAlignment("left");
      
      // Zebra striping cho dữ liệu
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#fffaee"); // Màu kem nhạt đồng bộ từ Logo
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
      
      // Nếu giá trị rỗng, kiểm tra xem các dòng tiếp theo có phải là danh sách bullet points không
      if (val === "") {
        var bulletPoints = [];
        var nextIdx = i + 1;
        while (nextIdx < lines.length) {
          var nextLine = lines[nextIdx].trim();
          if (nextLine.startsWith("- ") || nextLine.startsWith("* ")) {
            if (!nextLine.startsWith("- [ ]") && !nextLine.startsWith("- [x]") && !nextLine.startsWith("- [X]")) {
              // Nếu dòng tiếp theo chứa dấu hai chấm, coi là một cặp key-value riêng, dừng gộp
              if (nextLine.indexOf(":") !== -1) {
                break;
              }
              var pointText = nextLine.replace(/^[\*\-\s]+/, "").trim();
              bulletPoints.push("• " + pointText);
              nextIdx++;
              continue;
            }
          }
          if (nextLine === "") {
            nextIdx++;
            continue;
          }
          break;
        }
        if (bulletPoints.length > 0) {
          val = bulletPoints.join("\n");
          i = nextIdx - 1; // Nhảy con trỏ dòng của vòng lặp chính
        }
      }
      
      // Nếu giá trị chứa chỉ dẫn/placeholder mặc định thì đưa về chuỗi rỗng
      if (val.indexOf("[Ví dụ") !== -1 || val.indexOf("[Điền") !== -1 || val.indexOf("[Mô tả") !== -1 || val.indexOf("[Thông tin") !== -1 || val.indexOf("[Link") !== -1) {
        val = "";
      }
      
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
  return { brandName: brandName, items: items };
}
