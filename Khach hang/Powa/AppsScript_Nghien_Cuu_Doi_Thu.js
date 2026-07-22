/**
 * Google Apps Script - BÁO CÁO NGHIÊN CỨU ĐỐI THỦ
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createCompetitorReportSheet`.
 */

var rawReportMarkdown = `
# BÁO CÁO NGHIÊN CỨU ĐỐI THỦ CẠNH TRANH CHI TIẾT
Dự án: Powa Sharing (Thị trường Hải Phòng)

---

## I. TỔNG QUAN THỊ TRƯỜNG POWERBANK SHARING TẠI VIỆT NAM
- Đánh giá chung: Thị trường dịch vụ cho thuê pin sạc dự phòng đang phát triển mạnh tại 2 đô thị lớn là TP.HCM và Hà Nội. Tuy nhiên, thị trường các thành phố cấp 1 khác (như Hải Phòng) vẫn đang bị bỏ ngỏ hoặc mức độ thâm nhập còn rất mỏng.
- Mô hình kinh doanh: Các thương hiệu thường áp dụng mô hình nhượng quyền điểm đặt (chia sẻ doanh thu) và kiếm lời dựa trên phí thuê pin theo giờ.

## II. PHÂN TÍCH CHI TIẾT CÁC ĐỐI THỦ CHÍNH

### 1. PINBUS - "Ông Lớn" Thống Lĩnh Thị Phần
- Định vị: Pinbus hiện là tay chơi lớn nhất với độ phủ điểm đặt cực kỳ dày đặc tại TP.HCM và Hà Nội, thương hiệu định vị rất mạnh vào tệp khách hàng Gen Z.
- Kênh truyền thông:
  - [Link Website Pinbus](https://pinbus.vn/)
  - [Link Facebook Pinbus](https://www.facebook.com/pinbusVN)
  - [Link Youtube Pinbus](https://www.youtube.com/channel/UCU72iYm93ehsXyrGPLfZ92A)
  - [Link Instagram Pinbus](https://www.instagram.com/pinbus_vietnam/)
- Chính sách Giá & Cọc:
  - Tiền cọc: 300.000 VNĐ.
  - Giá thuê: Khởi điểm từ 10.000 VNĐ/giờ (có thể tính theo block 30 phút ở một số khu vực). Miễn phí 5 phút đầu để khách test/đổi ý.
  - Giới hạn: Sau 72 giờ không trả pin, sẽ bị trừ toàn bộ tiền cọc (coi như mua pin).
- Điểm mạnh (Strengths):
  - Hệ sinh thái thanh toán cực kỳ đa dạng (Tích hợp sâu với MoMo, ZaloPay, VNPay). Rút cọc rất nhanh.
  - Marketing mạnh: Tổ chức nhiều chiến dịch kết hợp với các thương hiệu F&B lớn (Highlands, GS25...).
  - App mượt mà, nhận diện thương hiệu màu Vàng đặc trưng rất bắt mắt.
- Điểm yếu (Weaknesses):
  - Tiền cọc 300.000đ vẫn là mức cao đối với nhóm sinh viên.
  - Chưa chú trọng đánh sâu vào thị trường Hải Phòng (tạo lỗ hổng cho Powa).

### 2. EMBERA - Tay Chơi "Bình Ổn Giá"
- Định vị: Embera là đối thủ đáng gờm với chính sách giá và cọc "mềm" hơn, hướng tới việc giảm thiểu rào cản tài chính cho người dùng cuối.
- Kênh truyền thông:
  - [Link Website Embera](https://embera.vn/)
  - [Link Facebook Embera](https://www.facebook.com/Embera.vn/)
- Chính sách Giá & Cọc:
  - Tiền cọc: 240.000 VNĐ (Thấp hơn 20% so với Pinbus và Powa).
  - Giá thuê: 10.000 VNĐ/giờ. Có gói cố định 52.000 VNĐ/24 giờ.
  - Miễn phí: Miễn phí 5 phút đầu tiên (cho phép khách đổi ý hoặc test pin, tương tự Pinbus).
- Điểm mạnh (Strengths):
  - Tiền cọc thấp hơn là một lợi thế cực lớn trong việc ra quyết định của khách hàng mới.
  - Các gói giá (52k/ngày) phù hợp cho dân du lịch thuê xuyên ngày.
- Điểm yếu (Weaknesses):
  - Số lượng trạm sạc còn hạn chế so với Pinbus.
  - Thương hiệu và các chiến dịch Media chưa thực sự bùng nổ, độ nhận diện thấp hơn.

### 3. VECOPIN - Thương Hiệu Nhấn Mạnh Công Nghệ
- Định vị: Vecopin tập trung vào tính công nghệ và trải nghiệm mượt mà tại các điểm công cộng (sân bay, bệnh viện, TTTM).
- Kênh truyền thông:
  - [Link Website Vecopin](https://vecopin.com/)
- Chính sách Giá & Cọc:
  - Tiền cọc: Tương đương mặt bằng chung thị trường (thường giao động 250k - 300k).
- Điểm mạnh (Strengths):
  - Thiết kế trạm sạc nhỏ gọn, hiện đại, thân thiện với các không gian sang trọng.
  - Tích hợp tốt vào các mô hình khép kín như sân bay, TTTM.
- Điểm yếu (Weaknesses):
  - Định vị thương hiệu chưa thực sự cá tính như Pinbus.
  - Khả năng tiếp cận tại các quán ăn lề đường, quán nhậu, cafe nhỏ (những nơi phát sinh nhu cầu cao nhất) chưa tốt.

---

## III. BÀI HỌC VÀ LỢI THẾ ĐỊNH VỊ CHO POWA TẠI HẢI PHÒNG
Từ các phân tích trên, khi đối chiếu với dự án Powa (Cọc 300.000đ - Giá 10.000đ/giờ), ta có thể rút ra các chiến lược đắc lực sau:

- 1. Khai thác "Khoảng Gap Truyền Thông": Các đối thủ đều đang có những khoảng Gap truyền thông, thời gian gap khiến nhận thức của người dùng cuối chưa được hoàn thiện, ảnh hưởng tới hành vi ra quyết định sử dụng sản phẩm dịch vụ. Đây là khoảng trống để Powa tập trung làm truyền thông thương hiệu, đánh phủ thị trường, xây dựng các nền tảng truyền thông số "đều đặn", "có chất" và "tác động đến việc ra quyết định của người dùng cuối".
- 2. Khắc phục Điểm yếu Cọc 300k bằng Gamification: Powa có mức cọc ngang Pinbus và cao hơn Embera. Việc xây dựng các trải nghiệm Gamification (như vòng quay may mắn, thu thập huy hiệu) cho End-user là cực kỳ cần thiết để khách thấy "vui" khi nạp 300k.
- 3. Bổ sung Gói thuê linh hoạt: Powa nên có các gói ngày (ví dụ 50k/ngày như Embera) để phục vụ tệp khách du lịch lưu trú lâu tại Hải Phòng.
- 4. Miễn phí 5 phút đầu tiên: Học tập các hãng đi trước, việc này xóa bỏ tâm lý "sợ máy hỏng vẫn bị trừ tiền", tạo sự an tâm tuyệt đối cho khách Hải Phòng khi lần đầu dùng Powa.
- 5. Khai thác tử huyệt "Bỏ ngỏ Hải Phòng" của đối thủ: Pinbus và Embera đang mải mê "đốt tiền" giành giật các chuỗi lớn tại HN và HCM. Powa cần lợi dụng thời cơ này để nhuộm kín Hải Phòng trong 1 tháng, cắm rễ vào các điểm F&B, quán nhậu, đường Văn Cao, Ga Hải Phòng... để tạo rào cản độc quyền vị trí.
- 6. Dịch vụ khách hàng siêu tốc: Một trong những khiếu nại phổ biến nhất của Pinbus là lỗi không hoàn cọc hoặc hoàn cọc chậm. Powa cần thiết lập một kênh CSKH (Zalo OA) phản hồi cực kỳ nhanh (dưới 5 phút) để xây dựng lòng tin.
`;

function createCompetitorReportSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawReportMarkdown || rawReportMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy dữ liệu Markdown hợp lệ!");
    return;
  }
  
  var briefData = parseBriefMarkdown(rawReportMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "ĐỐI THỦ - Powa";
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
  titleCell.setValue("BÁO CÁO NGHIÊN CỨU ĐỐI THỦ CẠNH TRANH - DỰ ÁN POWA SHARING");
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
  sheet.setColumnWidth(2, 280);
  sheet.setColumnWidth(3, 800);
  
  SpreadsheetApp.flush();
  Logger.log("Hoàn tất!");
}

function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  var brandName = "Báo cáo";
  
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
