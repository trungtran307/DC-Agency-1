/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG MẪU CLIENT BRIEF CHUẨN HÓA (DIRECT-RUN)
 * DÀNH RIÊNG CHO DỰ ÁN POWA SHARING
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets) của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Nhấn Lưu (Ctrl + S).
 * 5. Chọn hàm "createClientBriefSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 * 6. Trang tính sẽ trực tiếp tạo thêm một sheet mới "BRIEF - Powa Sharing" với giao diện sang trọng.
 */

// ==========================================
// THÔNG TIN MẪU BRIEF MARKDOWN DỰ ÁN POWA
// ==========================================
var rawBriefMarkdown = `
# 📋 MẪU THU THẬP THÔNG TIN CLIENT CHUẨN HÓA (CLIENT BRIEF TEMPLATE)
Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số

---

## I. THÔNG TIN CHUNG THƯƠNG HIỆU (GENERAL BRAND INFORMATION)

- Tên doanh nghiệp/Thương hiệu: Powa Sharing
- Sản phẩm/Ngành hàng kinh doanh: Dịch vụ cho thuê pin sạc dự phòng (Powerbank Sharing)
- Website/Fanpage hiện tại (nếu có): Website: https://powa.vn/
- Thông tin người đại diện làm việc:
  - Họ và tên: 
  - Chức vụ: Giám đốc / Trưởng dự án
  - Số điện thoại & Email: 

---

## II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI (THE 5 PILLARS)

### 1. Mục tiêu Chiến dịch (Business & Campaign Objectives)
Những mục tiêu cụ thể khách hàng muốn đạt được sau khi kết thúc chiến dịch là gì?
- [x] Tạo Lead/Inbox trực tiếp: Tăng doanh số bán hàng, có khách hàng liên hệ trực tiếp. (Đánh B2B chốt Sales điểm đặt).
- [x] Nhận diện thương hiệu (Brand Awareness): Định vị thương hiệu tại địa phương, tăng độ phủ trên mạng xã hội.
- [x] Phát triển kênh truyền thông: Xây dựng mới từ con số 0 các kênh Fanpage/TikTok.
- [x] Ra mắt sản phẩm mới: Giới thiệu dòng sản phẩm đặc thù tới thị trường.
- Chỉ số đo lường (KPI) mong muốn cụ thể: Triển khai thành công 1.000 điểm trạm sạc trong 1 tháng (bắt đầu từ 15/07). Mỗi trạm sạc đạt doanh thu trung bình 40.000đ/ngày (tương đương 4 giờ sạc/ngày).

### 2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (Product & USP)
Đặc tính sản phẩm và lý do lớn nhất để khách hàng chọn bạn thay vì đối thủ?
- Mô tả ngắn về sản phẩm/dịch vụ cốt lõi: Dịch vụ cho thuê pin sạc dự phòng nhanh chóng thông qua thao tác quét mã QR. Có app, nhưng người dùng cuối có thể không cần tải app, chỉ cần quét mã đặt cọc là có thể sử dụng. Cung cấp đa dạng trạm sạc: để bàn (8 pin), trạm đứng (16 pin), trạm có màn LCD quảng cáo.
- Lợi thế bán hàng độc nhất (USP - Unique Selling Proposition): Miễn phí lắp đặt hoàn toàn cho chủ điểm đặt (B2B), chia sẻ 20% doanh thu thụ động, hỗ trợ Cross-marketing. Trạm sạc tiêu thụ điện siêu thấp (chỉ 1-1.5W/ngày). Về B2C: Khai thác tốt tệp khách hàng đi chơi cuối tuần tại Hải Phòng khi các đối thủ chưa tập trung ở đây.
- Bảng giá bán/Phân khúc giá: Giá thuê End-user: 10.000đ/giờ. Tiền cọc: 300.000đ/lần.
- Điểm yếu/Rào cản của sản phẩm (nếu có): Rào cản tiền cọc 300.000đ có thể khiến end-user e ngại. Bắt đầu từ con số 0 về mặt nhận diện thương hiệu.

### 3. Chân dung Khách hàng Mục tiêu (Target Audience)
Dự án chia làm 2 tệp khách hàng riêng biệt với hành trình và thông điệp truyền thông khác nhau:

- 1. Nhóm đối tác B2B (Chủ điểm đặt):
  - Đối tượng: Chủ các cơ sở kinh doanh dịch vụ F&B (quán cafe, nhà hàng, quán nhậu, bida...).
  - Nỗi đau (Pain Points): Sợ tốn diện tích, tốn tiền điện, thủ tục rườm rà.
  - Mong muốn: Có thêm thu nhập thụ động mà không phải làm gì, kéo thêm khách tới quán.
  
- 2. Nhóm khách hàng B2C (Người thuê sạc):
  - Đối tượng: Giới trẻ, dân văn phòng tại Hải Phòng (tệp chính). Tệp bổ sung là khách du lịch Foodtour cuối tuần (tận dụng do đã quen với dịch vụ này ở HN).
  - Nỗi đau (Pain Points): Sợ tải app rườm rà, lười đăng ký tài khoản, xót ruột khi nạp cọc 300k.
  - Mong muốn: Quét QR là sạc ngay lập tức. Hoàn cọc tức thì khi trả pin.

### 4. Bối cảnh Thị trường & Đối thủ Cạnh tranh (Competitors & Market Context)
Đối thủ lớn nhất đang lấy đi khách hàng của bạn là ai?
- Top 3 đối thủ cạnh tranh trực tiếp:
  - 1. Pinbus:
    - Điểm mạnh: Phủ sóng rộng ở HN/HCM, hệ sinh thái thanh toán tốt / Điểm yếu: Chưa tập trung nguồn lực mạnh tại Hải Phòng.
    - Kênh truyền thông: 
      - [Link Website Pinbus](https://pinbus.vn/)
      - [Link Facebook Pinbus](https://www.facebook.com/pinbusVN)
      - [Link Youtube Pinbus](https://www.youtube.com/channel/UCU72iYm93ehsXyrGPLfZ92A)
      - [Link Instagram Pinbus](https://www.instagram.com/pinbus_vietnam/)
  - 2. Embera:
    - Điểm mạnh: Trạm sạc đa dạng, hiện đại / Điểm yếu: Chưa có dấu ấn tại Hải Phòng.
    - Kênh truyền thông: 
      - [Link Website Embera](https://embera.vn/)
      - [Link Facebook Embera](https://www.facebook.com/Embera.vn/)
  - 3. Vecopin:
    - Điểm mạnh: Thiết kế trẻ trung, thu hút điểm đặt.
    - Kênh truyền thông: 
      - [Link Website Vecopin](https://vecopin.com/)
- Sự khác biệt lớn nhất doanh nghiệp muốn định vị trước đối thủ: Powa là thương hiệu đầu tiên đánh tập trung phục vụ tệp khách nội địa Hải Phòng, đồng thời tận dụng lượng khách du lịch Foodtour dịp cuối tuần (nhóm khách đã được educate quen với việc thuê pin từ HN xuống).

### 5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)
Các thông số giới hạn thực thi dự án.
- Tổng ngân sách dự kiến: Đất Cảng đề xuất 3 Option ứng với các kế hoạch khác nhau: 250.000.000 VNĐ, 375.000.000 VNĐ, hoặc 500.000.000 VNĐ.
- Thời gian mong muốn triển khai: Triển khai thần tốc. Ngày 15/07 bắt đầu tung ra thị trường.
- Ràng buộc đặc thù khác (nếu có): Chưa có team Sales B2B, cần setup từ đầu. Chưa có kênh Media truyền thông. Người dùng cuối (B2C) ưu tiên quét mã đặt cọc thay vì ép tải App.

---

## III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION & TONE OF VOICE)

- Phong cách truyền thông mong muốn (Brand Voice):
  - [x] Chuyên nghiệp, Đáng tin cậy (Cho tệp B2B: Cam kết doanh thu, lắp đặt uy tín)
  - [x] Hóm hỉnh, Cá tính (Cho tệp B2C: Bắt trend Tiktok, hài hước)
  - [x] Chân thực, Đời thường (Dạng video Review Foodtour ngày cuối tuần)
  - [ ] Sang trọng, Đẳng cấp
- Quy chuẩn nhận diện thương hiệu số (nếu có):
  - Màu sắc chủ đạo: Theo nhận diện hiện tại của Powa (Cần update thêm file thiết kế).
  - Yêu cầu logo: Sử dụng logo Powa (Chờ cung cấp file vector).
- Cấm kỵ của thương hiệu (Brand Don'ts):
  - Quy định hình ảnh: Đặt trạm sạc vào bối cảnh các quán ăn nổi tiếng, mang đậm màu sắc văn hóa ẩm thực "Local" của Hải Phòng.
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
      var valStr = cellValue.getValue();
      if (typeof valStr === 'string' && /\[.+\]\(https?:\/\/[^\s\)]+\)/i.test(valStr)) {
        cellValue.setRichTextValue(createRichTextWithLinks(valStr));
      }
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
    if (line.indexOf("- Tên doanh nghiệp/Thương hiệu:") !== -1) {
      var nameVal = line.replace("- Tên doanh nghiệp/Thương hiệu:", "").trim();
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
              // Ngoại trừ các bullet point chứa markdown link
              if (nextLine.indexOf(":") !== -1 && !/\[[^\]]+\]\(https?:\/\//i.test(nextLine.trim())) {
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
      if (val.indexOf("[Ví dụ") !== -1 || val.indexOf("[Điền") !== -1 || val.indexOf("[Mô tả") !== -1 || val.indexOf("[Thông tin") !== -1) {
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

/**
 * Hàm hỗ trợ tự động chuyển đổi Markdown Link thành RichText chứa Hyperlink click được.
 * Áp dụng cho các chuỗi có định dạng: "[Text](https://...)"
 */
function createRichTextWithLinks(text) {
  var regex = /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/gi;
  var match;
  var newText = "";
  var lastIndex = 0;
  var linkData = [];
  
  while ((match = regex.exec(text)) !== null) {
    var before = text.substring(lastIndex, match.index);
    newText += before;
    var startLinkIdx = newText.length;
    var label = match[1];
    var url = match[2];
    newText += label;
    var endLinkIdx = newText.length;
    
    linkData.push({start: startLinkIdx, end: endLinkIdx, url: url});
    lastIndex = regex.lastIndex;
  }
  newText += text.substring(lastIndex);
  
  var rtv = SpreadsheetApp.newRichTextValue().setText(newText);
  for (var i = 0; i < linkData.length; i++) {
    rtv.setLinkUrl(linkData[i].start, linkData[i].end, linkData[i].url);
  }
  return rtv.build();
}
