/**
 * Google Apps Script - BẢNG PHÂN TÍCH SWOT
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createSwotReportSheet`.
 */

var rawSwotMarkdown = `
# BẢNG PHÂN TÍCH SWOT - DỰ ÁN POWA SHARING
*Thị trường mục tiêu: Hải Phòng*

---

## S - STRENGTHS (ĐIỂM MẠNH)

- Sẵn sàng về phần cứng (Hardware): Sở hữu ngay lập tức 1.000 thiết bị trạm sạc đa dạng quy mô (trạm 8 pin nhỏ gọn cho quán cafe, trạm 16 pin cho nhà hàng, trạm có màn hình LCD phát quảng cáo cho TTTM/Ga tàu).
- Trải nghiệm người dùng (UX) tinh gọn: Không ép buộc tải App (Native App). Khách hàng chỉ cần dùng camera điện thoại quét mã QR -> Nạp cọc -> Bật pin ra dùng ngay lập tức. Đây là yếu tố sống còn để khách không bị "nản" ở bước tiếp cận.
- Tập trung nguồn lực (Focus): Không phân tán ngân sách. Đánh tập trung 100% vào Hải Phòng, cho phép Powa tối ưu hóa được chi phí logistic, bảo trì và chăm sóc điểm đặt (B2B) nhanh hơn bất kỳ đối thủ nào từ tỉnh khác tới.

## W - WEAKNESSES (ĐIỂM YẾU)

- Rào cản tài chính "Cọc 300K": 300.000 VNĐ là một số tiền cọc tương đối lớn với tệp khách học sinh/sinh viên. Nếu không khéo léo trong luồng thanh toán, đây sẽ là điểm nghẽn khiến tỷ lệ rớt khách (Drop-off rate) cực cao.
- Bắt đầu từ con số 0 (Zero Base):
  - Thương hiệu hoàn toàn mới, chưa ai biết đến.
  - Kênh Media truyền thông chưa được xây dựng.
  - Đội ngũ Sales B2B chưa có, phải setup và đào tạo cấp tốc từ đầu.
- Áp lực thời gian (Time Constraint): Quỹ thời gian chuẩn bị quá ngắn (chỉ có vài tuần để kịp ra mắt vào giữa tháng 7).

## O - OPPORTUNITIES (CƠ HỘI)

- Thị trường Đại Dương Xanh: Hải Phòng là một thành phố cấp 1 có sức mua cực kỳ lớn nhưng lại đang bị các "ông lớn" (Pinbus, Embera) bỏ ngỏ do họ mải mê giành giật thị phần tại Hà Nội và TP.HCM.
- Sức mạnh "Tệp khách kép":
  - Dân nội địa Hải Phòng - Lực lượng tiêu dùng chính, sẵn sàng chi trả cho sự tiện lợi.
  - Khách Foodtour cuối tuần - Lượng khách dồn từ Hà Nội xuống rất đông. Tệp này vô cùng quý giá vì họ đã được educate (đã quen dùng Pinbus/Embera ở HN), nên chỉ cần thấy trạm Powa là họ biết cách thuê ngay mà không cần hướng dẫn.
- Khoảng "Gap" Truyền Thông của đối thủ: Đối thủ làm truyền thông chưa đều đặn, chủ yếu chạy khuyến mãi thay vì xây dựng thói quen. Powa có cơ hội "tẩy não" thị trường Hải Phòng bằng những chiến dịch Media có chất, ghim Powa = Thuê pin vào tâm trí người dùng.
- Nỗi đau của giới F&B (SOP): Các nhà hàng, quán nhậu rất sợ cảnh nhân viên phải cắm sạc hộ khách (mất thời gian, dễ cháy nổ, nguy cơ đền bù do rơi vỡ điện thoại). Mô hình "Zero-Cost" của Powa giải quyết triệt để nỗi đau này, biến lời chào hàng B2B thành "Không thể chối từ".

## T - THREATS (THÁCH THỨC & MỐI ĐE DỌA)

- Sự trỗi dậy của đối thủ: Nếu Powa không đánh nhanh thắng nhanh (chiếm lĩnh đủ 1.000 điểm vị trí vàng trong 1 tháng), các đối thủ lớn với nguồn vốn mạnh có thể ngay lập tức tràn xuống Hải Phòng và tung các gói trợ giá/cọc thấp (như 240k của Embera) để đè bẹp Powa.
- Rủi ro vận hành dòng tiền (Niềm tin khách hàng): Với việc cọc 300k, nếu hệ thống trả pin bị lỗi không hoàn tiền, hoặc hoàn tiền quá chậm (chờ 3-5 ngày), uy tín thương hiệu sẽ sụp đổ ngay lập tức tại một thị trường có tính kết nối cộng đồng mạnh như Hải Phòng. Cần kênh CSKH thần tốc để xử lý.
- Vấn nạn mất cắp/Hư hỏng: Việc quản lý bảo trì 1.000 trạm sạc đòi hỏi đội ngũ vận hành kỹ thuật (Operation) phải cực kỳ linh hoạt để thay pin hỏng, luân chuyển pin từ trạm đầy sang trạm rỗng.

---

### ĐỀ XUẤT CHIẾN LƯỢC HÀNH ĐỘNG TỪ BẢNG SWOT

- Chiến lược Đánh nhanh Thắng nhanh (S + O): Dùng lợi thế 1.000 máy có sẵn và kịch bản giải quyết nỗi đau SOP cho chủ quán F&B để "nhuộm kín" các vị trí đắc địa (Đường Văn Cao, Ga Hải Phòng, NightLife) trước khi đối thủ kịp nhận ra.
- Chiến lược Vượt rào cản 300k (W + O): Dùng trải nghiệm Gamification (vòng quay may mắn, tích huy hiệu) và chính sách "Miễn phí 5 phút đầu" để chuyển hóa nỗi lo mất 300k của khách hàng thành cảm giác hào hứng, an tâm.
- Chiến lược Dịch vụ Phủ đầu (S + T): Lợi thế đánh tập trung 1 thị trường cho phép Powa thiết lập đội ngũ vận hành phản ứng nhanh. Cam kết "Hoàn cọc tức thì - CSKH dưới 5 phút" để tạo ra khác biệt sống còn chặn đứng mọi rủi ro về niềm tin.
`;

function createSwotReportSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawSwotMarkdown || rawSwotMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy dữ liệu Markdown hợp lệ!");
    return;
  }
  
  var briefData = parseBriefMarkdown(rawSwotMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "SWOT - Powa";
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
  
  // Header
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("BẢNG PHÂN TÍCH SWOT - DỰ ÁN POWA SHARING");
  titleCell.setBackground("#0f172a"); // Xanh đen Slate 900
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Hạng mục Phân tích", "Chỉ tiêu", "Đánh giá chi tiết"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#1e293b"); // Slate 800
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
      rowRange.setBackground("#334155"); // Slate 700
      rowRange.setFontColor("#f1f5f9");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28);
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#e2e8f0"); // Slate 200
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
      cellKey.setFontColor("#0f172a");
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false);
      
      var valStr = cellValue.getValue();
      if (typeof valStr === 'string' && /\[.+\]\(https?:\/\/[^\s\)]+\)/i.test(valStr)) {
        cellValue.setRichTextValue(createRichTextWithLinks(valStr));
      }
      cellValue.setFontColor("#1e293b");
      cellValue.setWrap(true);
      cellValue.setHorizontalAlignment("left");
      
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#f8fafc"); // Slate 50
      }
    }
  }
  
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#94a3b8", SpreadsheetApp.BorderStyle.SOLID);
  
  sheet.setColumnWidth(1, 220);
  sheet.setColumnWidth(2, 350);
  sheet.setColumnWidth(3, 750);
  
  SpreadsheetApp.flush();
  Logger.log("Hoàn tất!");
}

function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  var brandName = "Phân Tích SWOT";
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    if (line.startsWith("## ")) {
      currentSection = line.replace("## ", "").trim();
      currentSubSection = "";
      continue;
    }
    
    if (line.startsWith("### ")) {
      currentSubSection = line.replace("### ", "").trim();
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
      
      items.push({
        section: currentSection,
        subSection: currentSubSection,
        key: key,
        value: val
      });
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
