/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG CLIENT BRIEF CHẠY TRỰC TIẾP (DIRECT-RUN)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets) của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. DÁN nội dung bản Client Brief dạng Markdown đã điền của bạn vào giữa cặp dấu huyền của biến "rawBriefMarkdown" ở dòng 21 dưới đây.
 * 5. Nhấn Lưu (Ctrl + S).
 * 6. Chọn hàm "createClientBriefSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 7. Trang tính sẽ trực tiếp tạo thêm một sheet mới dạng "BRIEF - [Tên Thương Hiệu]" và định dạng hiển thị sang trọng Obsidian & Amber Gold.
 */

// ==========================================
// DÁN NỘI DUNG BRIEF DẠNG MARKDOWN CỦA BẠN VÀO ĐÂY
// ==========================================
var rawBriefMarkdown = `
# 📋 MẪU THU THẬP THÔNG TIN CLIENT CHUẨN HÓA (CLIENT BRIEF TEMPLATE)
*Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số*

---

## I. THÔNG TIN CHUNG THƯƠNG HIỆU (GENERAL BRAND INFORMATION)

* **Tên doanh nghiệp/Thương hiệu:** Đất Cảng Agency
* **Sản phẩm/Ngành hàng kinh doanh:** Dịch vụ Marketing thực chiến tạo đơn / Lead
* **Website/Fanpage hiện tại (nếu có):** https://facebook.com/datcangagency
* **Thông tin người đại diện làm việc:**
  - *Họ và tên:* Duy Linh
  - *Chức vụ:* Giám đốc chiến lược
  - *Số điện thoại & Email:* 0904.xxx.xxx - duylinh@datcang.vn

---

## II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI (THE 5 PILLARS)

### 1. Mục tiêu Chiến dịch (Business & Campaign Objectives)
*Những mục tiêu cụ thể khách hàng muốn đạt được sau khi kết thúc chiến dịch cùng Đất Cảng Agency là gì?*
- [x] **Tạo Lead/Inbox trực tiếp:** Tăng doanh số bán hàng, có khách hàng liên hệ trực tiếp.
- [x] **Nhận diện thương hiệu (Brand Awareness):** Định vị thương hiệu cao cấp tại địa phương, tăng độ phủ trên mạng xã hội.
- [ ] **Phát triển kênh truyền thông:** Xây dựng mới hoặc tối ưu hóa Fanpage/TikTok.
- [ ] **Ra mắt sản phẩm mới:** Giới thiệu dòng sản phẩm đặc thù tới thị trường.
* *Chỉ số đo lường (KPI) mong muốn cụ thể:* Mang về tối thiểu 100 khách hàng tiềm năng thực tế mỗi tháng, mở rộng tệp nhận diện thương hiệu với slogan 4 từ độc đáo "Đất Cảng, thông đơn".

### 2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (Product & USP)
*Đặc tính sản phẩm và lý do lớn nhất để khách hàng chọn bạn thay vì đối thủ?*
* **Mô tả ngắn về sản phẩm/dịch vụ cốt lõi:** Cung cấp dịch vụ Marketing tổng thể từ nghiên cứu brief, phân tích đối thủ, SWOT, viết content đa phong cách, quay dựng video ngắn bắt trend cho tới thiết kế web báo cáo trực quan cho chủ doanh nghiệp.
* **Lợi thế bán hàng độc nhất (USP):** Chúng tôi nói ngôn ngữ "ăn sóng nói gió" của người Hải Phòng - tập trung vào lead thực tế và đơn hàng thực chiến, không cam kết những con số hiển thị ảo. Có quy trình đóng gói và thiết lập kỹ năng thiếu hụt (SOP) tự động bằng hệ sinh thái Agent 6.0 tối tân.
* **Bảng giá bán/Phân khúc giá:** Phân khúc chất lượng cao cấp, báo giá chi tiết theo từng hạng mục rõ ràng, tối ưu chi phí vận hành.
* **Điểm yếu/Rào cản của sản phẩm (nếu có):** Cần sự phối hợp và cung cấp thông tin trung thực, kịp thời từ phía khách hàng ở giai đoạn nghiên cứu ban đầu.

### 3. Chân dung Khách hàng Mục tiêu (Target Audience)
*Ai là người chi tiền thực tế cho sản phẩm này?*
* **Nhóm đối tượng chính (B2C / B2B):** B2B - Các chủ doanh nghiệp, chủ xưởng sản xuất, hộ kinh doanh cá thể tại Hải Phòng và khu vực phía Bắc muốn tối ưu hóa chi phí quảng cáo và gia tăng đơn hàng thực tế.
* **Đặc điểm nhân khẩu học:**
  - *Độ tuổi:* 28 - 50 tuổi
  - *Khu vực địa lý:* Hải Phòng, Quảng Ninh, Hải Dương, Hà Nội.
  - *Thu nhập:* Chủ doanh nghiệp hoặc quản lý ngân sách từ 20M/tháng trở lên.
* **Nỗi đau thầm kín (Pain Points) khi mua sản phẩm cùng loại trên thị trường:** Đốt nhiều tiền cho quảng cáo nhưng chỉ nhận lại tương tác ảo hoặc lead rác; agency ở xa không thấu hiểu văn hóa và đặc tính tiêu dùng địa phương; báo cáo không rõ ràng minh bạch.
* **Mong muốn/Kỳ vọng lớn nhất (Desires):** Tìm kiếm một đối tác thực chiến bám sát sườn dự án, nói thật làm thật, mang lại kết quả đo lường được bằng đơn hàng thực tế và có báo cáo cập nhật trực quan.

### 4. Bối cảnh Thị trường & Đối thủ Cạnh tranh (Competitors & Market Context)
*Đối thủ lớn nhất đang lấy đi khách hàng của bạn là ai?*
* **Top 3 đối thủ cạnh tranh trực tiếp:**
  1. *Agency đối thủ 1* - Điểm mạnh: Quy mô lớn, thương hiệu lâu năm / Điểm yếu: Chi phí rất cao, quy trình rườm rà thiếu linh hoạt.
  2. *Agency đối thủ 2* - Điểm mạnh: Giá rẻ, cam kết số lượng lớn bài đăng / Điểm yếu: Chất lượng nội dung nông, không đo lường được chuyển đổi thực tế.
  3. *Đội ngũ Freelancer tự do* - Điểm mạnh: Linh hoạt, giá rẻ / Điểm yếu: Thiếu tư duy chiến lược hệ thống, rủi ro đứt gãy tiến độ cao.
* **Sự khác biệt lớn nhất doanh nghiệp muốn định vị trước đối thủ:** Đất Cảng Agency là đơn vị đầu tiên ứng dụng hệ sinh thái Multi-Agent 6.0 tự động hóa quy trình nghiệp vụ, kết hợp văn phong của 9 copywriter nổi tiếng để tạo nội dung độc bản bám sát mục tiêu thực chiến.

### 5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)
*Các thông số giới hạn thực thi dự án.*
* **Tổng ngân sách dự kiến (cho quảng cáo và sản xuất):** 30M - 50M VNĐ/tháng.
* **Thời gian mong muốn triển khai:** Triển khai ngay trong Quý II/2026.
* **Ràng buộc đặc thù khác (nếu có):** Mọi số liệu đo lường chiến dịch và kịch bản bài đăng phải được đồng bộ hóa và quản trị tự động trên Google Sheets.

---

## III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION & TONE OF VOICE)

* **Phong cách truyền thông mong muốn (Brand Voice):**
  - [ ] **Chuyên nghiệp, Đáng tin cậy**
  - [x] **Hóm hỉnh, Cá tính**
  - [x] **Chân thực, Đời thường**
  - [ ] **Sang trọng, Đẳng cấp**
* **Quy chuẩn nhận diện thương hiệu số (nếu có):**
  - *Màu sắc chủ đạo:* Vàng hổ phách (Amber) kết hợp đen Obsidian tối.
  - *Yêu cầu logo:* Tích hợp hình ảnh mỏ neo/cánh buồm đại diện cho Đất Cảng.
* **Cấm kỵ của thương hiệu (Brand Don'ts):**
  - *Nội dung/Từ ngữ không được dùng:* Tránh dùng các thuật ngữ chuyên môn marketing sáo rỗng (như lead, funnel, conversion) khi truyền thông tới khách hàng truyền thống; thay bằng các từ bình dân dễ hiểu (khách hàng, phễu tự động, đơn hàng).
  - *Quy định hình ảnh:* Không sử dụng hình ảnh ảo dạng AI hoặc ảnh mạng chất lượng thấp.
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
  titleCell.setBackground("#0f172a"); // Nền tối Obsidian sang trọng
  titleCell.setFontColor("#f59e0b"); // Chữ vàng hổ phách Amber Gold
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
  headerRange.setBackground("#1e293b"); // Slate đậm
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
      rowRange.setBackground("#334155"); // Slate nhạt
      rowRange.setFontColor("#f8fafc"); // Chữ trắng sáng
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28); // Dòng section cố định chiều cao hợp lý
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#f1f5f9"); // Xám nhạt dịu mắt
      rowRange.setFontColor("#0f172a");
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
      cellKey.setFontColor("#475569");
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
        rowRange.setBackground("#f8fafc");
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
