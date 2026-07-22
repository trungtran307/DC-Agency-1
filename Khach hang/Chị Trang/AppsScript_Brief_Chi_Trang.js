/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG MẪU CLIENT BRIEF (CHỊ TRANG)
 * 
 * Hướng dẫn sử dụng:
 * 1. Mở trang tính Google Trang tính (Google Sheets) của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa sạch mọi mã có sẵn, dán toàn bộ mã này vào.
 * 4. Điền các thông tin của khách hàng mới vào nội dung bên dưới (thay thế phần [Điền...] hoặc [Ví dụ...]).
 * 5. Nhấn Lưu (Ctrl + S).
 * 6. Chọn hàm "createClientBriefSheet" ở thanh công cụ phía trên và nhấn nút "Chạy" (Run).
 */

// ==========================================
// DÁN HOẶC ĐIỀN THÔNG TIN MẪU BRIEF MARKDOWN VÀO ĐÂY
// ==========================================
var rawBriefMarkdown = `
# 📋 MẪU THU THẬP THÔNG TIN CLIENT CHUẨN HÓA (CLIENT BRIEF TEMPLATE)
*Đất Cảng Agency - Thực chiến tạo Lead, thúc doanh số*

---

## I. THÔNG TIN CHUNG THƯƠNG HIỆU (GENERAL BRAND INFORMATION)

* **Tên doanh nghiệp/Thương hiệu:** [Điền tên chính thức và tên viết tắt thường dùng]
* **Sản phẩm/Ngành hàng kinh doanh:** [Điền ngành hàng hoạt động, ví dụ: Cửa gỗ nhựa Composite, Tương ớt truyền thống...]
* **Website/Fanpage hiện tại (nếu có):** [Link các kênh truyền thông hiện tại]
* **Thông tin người đại diện làm việc:**
  - *Họ và tên:* [Tên người phụ trách duyệt brief/nội dung]
  - *Chức vụ:* [Ví dụ: Giám đốc Marketing, Chủ doanh nghiệp]
  - *Số điện thoại & Email:* [Thông tin liên hệ]

---

## II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI (THE 5 PILLARS)

### 1. Mục tiêu Chiến dịch (Business & Campaign Objectives)
*Những mục tiêu cụ thể khách hàng muốn đạt được sau khi kết thúc chiến dịch cùng Đất Cảng Agency là gì?*
- [ ] **Tạo Lead/Inbox trực tiếp:** Tăng doanh số bán hàng, có khách hàng liên hệ trực tiếp.
- [ ] **Nhận diện thương hiệu (Brand Awareness):** Định vị thương hiệu cao cấp tại địa phương, tăng độ phủ trên mạng xã hội.
- [ ] **Phát triển kênh truyền thông:** Xây dựng mới hoặc tối ưu hóa Fanpage/TikTok (tăng người theo dõi, tương tác).
- [ ] **Ra mắt sản phẩm mới:** Giới thiệu dòng sản phẩm đặc thù tới thị trường.
* *Chỉ số đo lường (KPI) mong muốn cụ thể:* [Ví dụ: Mang về tối thiểu 100 lead chất lượng/tháng, đạt 100.000 lượt xem video ngắn...]

### 2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (Product & USP)
*Đặc tính sản phẩm và lý do lớn nhất để khách hàng chọn bạn thay vì đối thủ?*
* **Mô tả ngắn về sản phẩm/dịch vụ cốt lõi:** [Mô tả tính năng, công năng chính]
* **Lợi thế bán hàng độc nhất (USP - Unique Selling Proposition):** [Ví dụ: Sản phẩm làm từ 100% nguyên liệu tự nhiên không chất bảo quản, cửa chống nước tuyệt đối 100% không mối mọt bảo hành 15 năm...]
* **Bảng giá bán/Phân khúc giá:** [Giá bán lẻ, giá bán buôn, chiết khấu đại lý]
* **Điểm yếu/Rào cản của sản phẩm (nếu có):** [Ví dụ: Giá thành cao hơn thị trường 15%, thời gian thi công hoàn thiện mất 5-7 ngày...]

### 3. Chân dung Khách hàng Mục tiêu (Target Audience)
*Ai là người chi tiền thực tế cho sản phẩm này?*
* **Nhóm đối tượng chính (B2C / B2B):** [Ví dụ: B2C - Chủ nhà đang hoàn thiện công trình; B2B - Thợ thầu xây dựng, đại lý phân phối]
* **Đặc điểm nhân khẩu học:**
  - *Độ tuổi:* [Ví dụ: 30 - 45 tuổi]
  - *Khu vực địa lý:* [Ví dụ: Hải Phòng và các tỉnh lân cận phía Bắc]
  - *Thu nhập:* [Ví dụ: Khá trở lên, có tiền mua nhà/chung cư tự hoàn thiện]
* **Nỗi đau thầm kín (Pain Points) khi mua sản phẩm cùng loại trên thị trường:** [Ví dụ: Sợ mua phải hàng giả kém chất lượng nhanh xệ cánh mối mọt, sợ thợ lắp đặt ẩu làm hỏng tường...]
* **Mong muốn/Kỳ vọng lớn nhất (Desires):** [Ví dụ: Cửa đẹp sang trọng tôn tầm ngôi nhà, lắp đặt nhanh gọn sạch sẽ, bảo hành rõ ràng uy tín...]

### 4. Bối cảnh Thị trường & Đối thủ Cạnh tranh (Competitors & Market Context)
*Đối thủ lớn nhất đang lấy đi khách hàng của bạn là ai?*
* **Top 3 đối thủ cạnh tranh trực tiếp:**
  - 1. **[Đối thủ 1]:**
    - Điểm mạnh: [Ghi điểm mạnh] / Điểm yếu: [Ghi điểm yếu]
    - Website: [Link Web]
    - Fanpage: [Link Fanpage]
  - 2. **[Đối thủ 2]:**
    - Điểm mạnh: [Ghi điểm mạnh] / Điểm yếu: [Ghi điểm yếu]
    - Website: [Link Web]
    - Fanpage: [Link Fanpage]
  - 3. **[Đối thủ 3]:**
    - Điểm mạnh: [Ghi điểm mạnh] / Điểm yếu: [Ghi điểm yếu]
    - Website: [Link Web]
    - Fanpage: [Link Fanpage]
* **Sự khác biệt lớn nhất doanh nghiệp muốn định vị trước đối thủ:** [Ví dụ: Hoàng Dũng tập trung vào thi công chuyên nghiệp tận tâm, dịch vụ bảo hành 5 sao nhanh chóng]

### 5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)
*Các thông số giới hạn thực thi dự án.*
* **Tổng ngân sách dự kiến (cho quảng cáo và sản xuất):** [Ví dụ: 30.000.000 VNĐ/tháng]
* **Thời gian mong muốn triển khai:** [Ví dụ: Bắt đầu chạy từ ngày 01/06/2026, chiến dịch kéo dài 3 tháng]
* **Ràng buộc đặc thù khác (nếu có):** [Ví dụ: Phải sử dụng hình ảnh thi công thực tế tại Hải Phòng, không sử dụng hình ảnh 3D tải trên mạng; hoặc quy định pháp lý về quảng cáo thực phẩm...]

---

## III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION & TONE OF VOICE)

* **Phong cách truyền thông mong muốn (Brand Voice):**
  - [ ] **Chuyên nghiệp, Đáng tin cậy** (Thích hợp cho tư vấn kỹ thuật, cửa cao cấp, dịch vụ B2B)
  - [ ] **Hóm hỉnh, Cá tính** (Dễ viral, tiếp cận tệp khách hàng trẻ năng động)
  - [ ] **Chân thực, Đời thường** (Kể câu chuyện thực tế thi công, hậu trường xưởng sản xuất)
  - [ ] **Sang trọng, Đẳng cấp** (Tập trung vào thẩm mỹ không gian sống xa hoa)
* **Quy chuẩn nhận diện thương hiệu số (nếu có):**
  - *Màu sắc chủ đạo:* [Ví dụ: Vàng hổ phách và xanh navy]
  - *Yêu cầu logo:* [Đính kèm file logo gốc hoặc quy định sử dụng logo trên ảnh/video]
* **Cấm kỵ của thương hiệu (Brand Don'ts):**
  - *Nội dung/Từ ngữ không được dùng:* [Ví dụ: Không so sánh dìm hàng trực tiếp đối thủ, không dùng từ ngữ giật gân rẻ tiền...]
  - *Quy định hình ảnh:* [Ví dụ: Không đăng ảnh mờ, ảnh chụp thợ không mặc đồng phục bảo hộ...]

---

**XÁC NHẬN CỦA ĐẠI DIỆN CLIENT**
*(Ký tên hoặc Phê duyệt qua email/tin nhắn)*
*Ngày duyệt:* ____ / ____ / 2026
`;

function createClientBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawBriefMarkdown || rawBriefMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Bạn chưa dán nội dung Client Brief dạng Markdown hợp lệ vào biến 'rawBriefMarkdown' ở đầu mã nguồn!");
    return;
  }
  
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
  
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("CLIENT BRIEFING - THƯƠNG HIỆU: " + brandName.toUpperCase());
  titleCell.setBackground("#0f172a");
  titleCell.setFontColor("#f59e0b");
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Hạng mục khảo sát", "Yêu cầu chi tiết", "Nội dung phản hồi từ Client"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#1e293b");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 35);
  
  var data = [];
  var rowStyles = [];
  
  var currentSec = "";
  var currentSubSec = "";
  var dataRowIdx = 4;
  
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    
    if (item.section !== currentSec) {
      currentSec = item.section;
      data.push([currentSec.toUpperCase(), "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SECTION" });
      dataRowIdx++;
    }
    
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
  
  dataRange.setFontSize(10);
  dataRange.setVerticalAlignment("top");
  
  for (var k = 0; k < rowStyles.length; k++) {
    var style = rowStyles[k];
    var r = style.row;
    var rowRange = sheet.getRange(r, 1, 1, 3);
    
    if (style.type === "SECTION") {
      rowRange.merge();
      rowRange.setBackground("#334155");
      rowRange.setFontColor("#f8fafc");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28);
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#f1f5f9");
      rowRange.setFontColor("#0f172a");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(10);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 24);
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      cellKey.setFontWeight("bold");
      cellKey.setFontColor("#475569");
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false);
      
      var valStr = cellValue.getValue();
      if (typeof valStr === 'string' && /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/i.test(valStr)) {
        cellValue.setRichTextValue(createRichTextWithLinks(valStr));
      }
      cellValue.setFontColor("#0f172a");
      cellValue.setWrap(true);
      cellValue.setHorizontalAlignment("left");
      
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#f8fafc");
      }
    }
  }
  
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#e2e8f0", SpreadsheetApp.BorderStyle.SOLID);
  
  sheet.setColumnWidth(1, 220);
  sheet.setColumnWidth(2, 350);
  sheet.setColumnWidth(3, 750);
  
  SpreadsheetApp.flush();
  Logger.log("Đã tạo và định dạng Client Brief thành công tại sheet '" + sheetName + "'!");
}

function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  var brandName = "Khách hàng mới";
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    if (line.indexOf("* **Tên doanh nghiệp/Thương hiệu:**") !== -1) {
      var nameVal = line.replace("* **Tên doanh nghiệp/Thương hiệu:**", "").trim();
      if (nameVal && nameVal.indexOf("[Điền") === -1) {
        brandName = nameVal;
      }
    }
    
    if (line.startsWith("## ")) {
      currentSection = line.replace("## ", "").trim();
      currentSubSection = "";
      continue;
    }
    
    if (line.startsWith("### ")) {
      currentSubSection = line.replace("### ", "").trim();
      continue;
    }
    
    if (line.startsWith("- [x] ") || line.startsWith("- [X] ") || line.startsWith("- [ ] ")) {
      var checked = line.startsWith("- [x] ") || line.startsWith("- [X] ");
      var text = line.substring(6).trim();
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
    
    var cleanLine = line.replace(/^[\*\-\s]+/, "").trim();
    if (cleanLine.startsWith("---") || cleanLine === "") continue;
    
    var colonIdx = cleanLine.indexOf(":");
    
    if (colonIdx !== -1) {
      var rawKey = cleanLine.substring(0, colonIdx).trim();
      var rawVal = cleanLine.substring(colonIdx + 1).trim();
      
      var key = rawKey.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
      var val = rawVal.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
      
      if (val === "") {
        var bulletPoints = [];
        var nextIdx = i + 1;
        while (nextIdx < lines.length) {
          var nextLine = lines[nextIdx].trim();
          if (nextLine.startsWith("- ") || nextLine.startsWith("* ")) {
            if (!nextLine.startsWith("- [ ]") && !nextLine.startsWith("- [x]") && !nextLine.startsWith("- [X]")) {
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
          i = nextIdx - 1;
        }
      }
      
      if (val.indexOf("[Ví dụ") !== -1 || val.indexOf("[Điền") !== -1 || val.indexOf("[Mô tả") !== -1 || val.indexOf("[Thông tin") !== -1) {
        val = "";
      }
      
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
