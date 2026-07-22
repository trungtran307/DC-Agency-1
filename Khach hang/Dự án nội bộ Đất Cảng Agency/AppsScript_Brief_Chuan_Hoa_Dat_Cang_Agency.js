/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG CLIENT BRIEF ĐẤT CẢNG AGENCY (DIRECT-RUN)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets) của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createClientBriefSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 6. Trang tính sẽ trực tiếp tạo thêm một sheet mới dạng "BRIEF - [Tên Thương Hiệu]" và định dạng hiển thị sang trọng Obsidian & Amber Gold.
 */

// ==========================================
// NỘI DUNG BRIEF DẠNG MARKDOWN CỦA ĐẤT CẢNG AGENCY
// ==========================================
var rawBriefMarkdown = `
# 📋 MẪU THU THẬP THÔNG TIN CLIENT CHUẨN HÓA (CLIENT BRIEF)
*Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số*

---

## I. THÔNG TIN CHUNG THƯƠNG HIỆU (GENERAL BRAND INFORMATION)

* **Tên doanh nghiệp/Thương hiệu:** Công ty Cổ phần Quảng cáo và Truyền thông Đất Cảng Agency (Đất Cảng Agency)
* **Sản phẩm/Ngành hàng kinh doanh:** Giải pháp Digital Marketing & Công nghệ (Thiết kế Website/Landing Page, Chạy quảng cáo Google/Facebook/TikTok, SEO, Thiết kế nhận diện thương hiệu, Setup và Vận hành Sàn Thương mại điện tử, Sản xuất Media & Production).
* **Website/Fanpage hiện tại (nếu có):**
  - Website: https://datcangagency.github.io/Landipage/
  - Fanpage: https://www.facebook.com/DatCangAgency
* **Thông tin người đại diện làm việc:**
  - *Họ và tên:* Đào Thanh Dương
  - *Chức vụ:* Giám đốc điều hành (CEO) / Đại diện pháp luật
  - *Số điện thoại & Email:* 0359.845.261 (hoặc 0379.658.829 / 0329.838.326) - mediadatcang@gmail.com
  - *Địa chỉ văn phòng:* Số 5/65 Quán Nam, Kênh Dương, Lê Chân, Hải Phòng.

---

## II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI (THE 5 PILLARS)

### 1. Mục tiêu Chiến dịch (Business & Campaign Objectives)
*Những mục tiêu cụ thể khách hàng muốn đạt được sau khi kết thúc chiến dịch cùng Đất Cảng Agency là gì?*
- [x] **Tạo Lead/Inbox trực tiếp:** Tiếp cận các chủ doanh nghiệp sản xuất, chủ nhà hàng F&B, các cửa hàng bán lẻ tại Hải Phòng để mang về tối thiểu 100 lead (đăng ký tư vấn) chất lượng mỗi tháng qua website và Fanpage.
- [x] **Nhận diện thương hiệu (Brand Awareness):** Định vị Đất Cảng Agency là đơn vị cung cấp giải pháp Marketing & Chuyển đổi số thực chiến hàng đầu tại Hải Phòng với phong cách "nói thật làm thật - ăn sóng nói gió".
- [x] **Phát triển kênh truyền thông:** Xây dựng và chuẩn hóa hệ thống đa kênh của Đất Cảng Agency (Fanpage Facebook đạt 5.000+ followers mới, Website được tối ưu và cập nhật đầy đủ các dự án tiêu biểu).
- [ ] **Ra mắt sản phẩm mới:** Giới thiệu dòng sản phẩm đặc thù tới thị trường.
* *Chỉ số đo lường (KPI) mong muốn cụ thể:*
  - Tiếp cận tối thiểu 50.000 chủ doanh nghiệp và chủ shop tại khu vực Hải Phòng qua các kênh truyền thông số trong vòng 3 tháng.
  - Mang về ít nhất 100 lead chất lượng (khách hàng có nhu cầu thiết kế website, chạy quảng cáo, làm sàn TMĐT hoặc sản xuất media).
  - Tăng trưởng 5.000 followers thực tế cho Fanpage.

### 2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (Product & USP)
*Đặc tính sản phẩm và lý do lớn nhất để khách hàng chọn bạn thay vì đối thủ?*
* **Mô tả ngắn về sản phẩm/dịch vụ cốt lõi:**
  - **Tư vấn giải pháp bán hàng:** Thiết kế Sales Kit, tư vấn chiến lược và tối ưu quy trình bán hàng thực chiến.
  - **Marketing Online:** Quản trị kênh truyền thông đa nền tảng và tối ưu hóa chiến dịch quảng cáo (Ads) hiệu suất cao.
  - **Thiết kế Website & Landing Page:** Thiết kế web chuẩn SEO, tối ưu tỷ lệ chuyển đổi và lập trình các hệ thống E-commerce chuyên nghiệp.
  - **Sàn Thương mại điện tử:** Setup, trang trí và tối ưu hóa gian hàng chuẩn SEO trên Shopee, Lazada, TikTok Shop. Vận hành marketing nội sàn.
  - **Media & Production:** Sản xuất hình ảnh sản phẩm, profile thương hiệu, TVC và video ngắn viral đa nền tảng.
  - **Graphic Design:** Thiết kế nhận diện thương hiệu, bao bì nhãn mác và ấn phẩm truyền thông sáng tạo.
* **Lợi thế bán hàng độc nhất (USP - Unique Selling Proposition):**
  - **Thấu hiểu sâu sắc thị trường bản địa:** Đất Cảng Agency hiểu rõ tính cách người Hải Phòng - thích sự trực diện, nhanh gọn, "ghét sự vòng vo", từ đó triển khai nội dung truyền thông "ăn sóng nói gió" cực kỳ chạm.
  - **Nói chuyện bằng kết quả thật:** Cam kết mang lại doanh số, đơn hàng và inbox thật. Không báo cáo bằng các chỉ số ảo như lượt hiển thị hay lượt tương tác ảo. Lỳ lợm như thợ cả đất Cảng - bám sát sườn dự án cho tới khi ra số mới thôi.
  - **Đội ngũ chuyên gia tại chỗ (On-site Experts):** Sở hữu 24+ chuyên gia giàu kinh nghiệm (5+ năm) sẵn sàng xuống trực tiếp tận nhà xưởng, cửa hàng của đối tác để nghiên cứu sản phẩm, chụp ảnh, quay video chân thực mà không làm việc hời hợt từ xa.
* **Bảng giá bán/Phân khúc giá:**
  - Hướng tới phân khúc khách hàng là các doanh nghiệp SMEs, chủ xưởng sản xuất, và các chuỗi F&B tại Hải Phòng với mức giá hợp lý, cạnh tranh, đi kèm cam kết hiệu quả rõ ràng. Chi phí triển khai linh hoạt được thiết kế riêng cho từng gói dịch vụ.
* **Điểm yếu/Rào cản của sản phẩm (nếu có):**
  - Đất Cảng Agency kiên quyết từ chối những dự án yêu cầu quảng cáo nói quá sự thật, thổi phồng chất lượng hoặc so sánh dìm hàng đối thủ. Đây là rào cản đối với những khách hàng muốn chốt đơn nhanh bằng mọi giá.

### 3. Chân dung Khách hàng Mục tiêu (Target Audience)
*Ai là người chi tiền thực tế cho sản phẩm này?*
* **Nhóm đối tượng chính (B2B):**
  - Chủ doanh nghiệp SMEs tại Hải Phòng và khu vực phía Bắc (Quảng Ninh, Hải Dương...).
  - Chủ xưởng sản xuất địa phương (ví dụ: xưởng gỗ nhựa Composite Hoàng Dũng, xưởng sản xuất nước chấm/gia vị Việt Bắc).
  - Chủ các cơ sở kinh doanh F&B, nhà hàng đặc sản (ví dụ: Trâu Giật Chi An Kiệt), và mô hình nightlife/giải trí (Beer Garden Xập Xình).
  - Chủ các shop kinh doanh online lớn muốn chuyên nghiệp hóa vận hành và mở rộng sang sàn TMĐT.
* **Đặc điểm nhân khẩu học:**
  - *Độ tuổi:* 28 - 45 tuổi.
  - *Khu vực địa lý:* Thành phố Hải Phòng (các quận Lê Chân, Ngô Quyền, Hồng Bàng, huyện Thủy Nguyên...) và các tỉnh lân cận phía Bắc.
  - *Thu nhập:* Khá trở lên, có ngân sách sẵn sàng đầu tư cho Marketing từ 15.000.000 VNĐ đến 50.000.000 VNĐ/tháng.
* **Nỗi đau thầm kín (Pain Points) khi mua sản phẩm cùng loại trên thị trường:**
  - Sợ gặp phải các agency thiếu uy tín, chỉ "vẽ rồng vẽ phượng" trên giấy tờ, viết báo cáo đẹp nhưng thực tế không mang lại đơn hàng hay doanh số.
  - Mệt mỏi vì chi tiền chạy quảng cáo nhưng chỉ nhận về inbox ảo từ nick clone, tin nhắn rác, trong khi kho hàng vẫn tồn đọng.
  - Gặp khó khăn khi thuê agency ở xa (Hà Nội, Sài Gòn) vì họ không hiểu rõ văn hóa tiêu dùng địa phương, viết content hời hợt, không xuống trực tiếp để chụp ảnh, quay phim thực tế.
  - Đau đầu vì hệ thống truyền thông thiếu đồng bộ: Fanpage nói một đằng, website viết một nẻo, nhân viên tư vấn một kiểu khác.
* **Mong muốn/Kỳ vọng lớn nhất (Desires):**
  - Tìm được một đối tác Marketing đồng hành đáng tin cậy, "nói thật làm thật", có cam kết rõ ràng về mặt hiệu quả kinh doanh.
  - Có đội ngũ chụp ảnh, quay video thực tế tại Hải Phòng để thể hiện đúng quy mô nhà xưởng hoặc sự chuyên nghiệp của quán.
  - Tối ưu hóa chi phí vận hành quảng cáo và xây dựng thương hiệu phát triển bền vững lâu dài.

### 4. Bối cảnh Thị trường & Đối thủ Cạnh tranh (Competitors & Market Context)
*Đối thủ lớn nhất đang lấy đi khách hàng của bạn là ai?*
* **Top 3 đối thủ cạnh tranh trực tiếp tại Hải Phòng:**
  - 1. *Agency Marketing A (Ví dụ: HP Media)* - Điểm mạnh: Hoạt động lâu năm, có thương hiệu tốt tại Hải Phòng / Điểm yếu: Ý tưởng truyền thông và phong cách thiết kế đi theo lối mòn, chưa tối ưu tốt các hệ thống đa kênh trực tuyến và E-commerce.
  - 2. *Agency Marketing B (Ví dụ: Hải Phòng Ads)* - Điểm mạnh: Chi phí chạy Ads rẻ, kỹ thuật setup tốt / Điểm yếu: Chỉ tập trung vào kỹ thuật chạy ads cơ bản, thiếu định hướng chiến lược thương hiệu lâu dài và chất lượng nội dung content không sâu.
  - 3. *Các nhóm Freelancer tự do tại Hải Phòng* - Điểm mạnh: Chi phí dịch vụ rất rẻ, linh hoạt / Điểm yếu: Thiếu tính cam kết dài hạn, không có quy trình làm việc chuẩn hóa, năng lực sản xuất media chất lượng cao hạn chế.
* **Sự khác biệt lớn nhất doanh nghiệp muốn định vị trước đối thủ:**
  - Đất Cảng Agency định vị là đơn vị tiên phong kết hợp giữa Sáng tạo thực chiến (sản xuất media chân thật tại hiện trường, viết content chạm đúng tâm lý người tiêu dùng địa phương) và Công nghệ dẫn đầu (website chuẩn SEO tối ưu chuyển đổi, setup sàn TMĐT chuyên nghiệp). Chúng tôi cam kết đồng hành tử tế, mang lại doanh số thực thay vì các chỉ số tương tác ảo.

### 5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)
*Các thông số giới hạn thực thi dự án.*
* **Tổng ngân sách dự kiến (cho quảng cáo và sản xuất):** 5.000.000 VNĐ/tháng.
* **Thời gian mong muốn triển khai:** Từ ngày 01/06/2026, thời gian chạy thử nghiệm chiến dịch kéo dài trong 3 tháng.
* **Ràng buộc đặc thù khác (nếu có):**
  - Tất cả hình ảnh và video quảng bá phải sử dụng hình ảnh thực tế của đội ngũ Đất Cảng Agency hoặc các dự án thật đã triển khai.
  - Nội dung viết phải đi thẳng vào vấn đề, rõ ràng, mang tinh thần hào sảng của người Hải Phòng nhưng vẫn giữ được sự chuyên nghiệp và uy tín của một doanh nghiệp.

---

## III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION & TONE OF VOICE)

* **Phong cách truyền thông mong muốn (Brand Voice):**
  - [x] **Chuyên nghiệp, Đáng tin cậy**
  - [ ] **Hóm hỉnh, Cá tính**
  - [x] **Chân thực, Đời thường**
  - [x] **Hào sảng, Thẳng thắn (Ăn sóng nói gió)**
* **Quy chuẩn nhận diện thương hiệu số (nếu có):**
  - *Màu sắc chủ đạo:* Đỏ hoa phượng Hải Phòng (Crimson Red / #e70012), Đen (Black / #000000) và Trắng.
  - *Yêu cầu logo:* Sử dụng file logo chính thức tại thư mục Logo Đất Cảng (tên tệp: logo.jpg) trên toàn bộ hình ảnh, video và các ấn phẩm thiết kế số.
* **Cấm kỵ của thương hiệu (Brand Don'ts):**
  - *Nội dung/Từ ngữ không được dùng:* Không sử dụng những từ ngữ hoa mỹ sáo rỗng, vòng vo dài dòng. Tuyệt đối không dìm hàng hoặc so sánh trực tiếp, tiêu cực với các agency đối thủ tại Hải Phòng.
  - *Quy định hình ảnh:* Không đăng tải ảnh chụp mờ nhạt, ảnh copy chất lượng thấp, hoặc các hình ảnh thiết kế thiếu sự nhất quán về mặt nhận diện.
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
  titleCell.setBackground("#000000"); // Nền đen tuyền sang trọng
  titleCell.setFontColor("#e70012"); // Chữ đỏ hoa phượng Hải Phòng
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
  headerRange.setBackground("#e70012"); // Màu đỏ hoa phượng Hải Phòng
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
      rowRange.setBackground("#18181b"); // Nền đen/xám tối Obsidian
      rowRange.setFontColor("#f8fafc"); // Chữ trắng sáng
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28); // Dòng section cố định chiều cao hợp lý
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#fff1f2"); // Nền đỏ hồng cực nhạt (Rose light)
      rowRange.setFontColor("#991b1b"); // Chữ đỏ sẫm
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
      cellKey.setFontColor("#b91c1c"); // Màu đỏ sẫm để nổi bật tiêu đề
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false); // Ép hiển thị trên một dòng duy nhất
      
      // Định dạng Cột Phản hồi (Cột C): Văn bản dài, tự xuống dòng tự động
      cellValue.setFontColor("#0f172a");
      cellValue.setWrap(true); // Xuống dòng tự động
      cellValue.setHorizontalAlignment("left");
      
      // Zebra striping cho dữ liệu
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#fff5f5"); // Màu hồng đỏ nhạt xen kẽ
      }
      
      // TUYỆT ĐỐI KHÔNG gọi setRowHeight trên các dòng DATA chứa nội dung dài
      // để Google Trang tính tự động giãn dòng theo chiều cao thực tế của chữ, tránh mất chữ.
    }
  }
  
  // Thiết lập viền lưới mảnh màu xám dịu để phân tách
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#e2e8f0", SpreadsheetApp.BorderStyle.SOLID);
  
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
