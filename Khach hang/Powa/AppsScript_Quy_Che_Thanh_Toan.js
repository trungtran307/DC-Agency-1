/**
 * Google Apps Script - QUY CHẾ THANH TOÁN & QUY CHẾ NHÂN SỰ DỰ ÁN POWA
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createQuyCheSheet`.
 */

var rawContentMarkdown = `
# QUY CHẾ THANH TOÁN & QUY CHẾ NHÂN SỰ DỰ ÁN POWA

Để đảm bảo dòng tiền triển khai chiến dịch không bị đứt đoạn và lực lượng nhân sự hoạt động theo đúng khuôn khổ kỷ luật, dưới đây là các quy chế ràng buộc liên quan đến Tài chính và Nhân sự dự án.

---

## 1. QUY CHẾ THANH TOÁN (ÁP DỤNG ĐỐI VỚI CLIENT)
- Thanh toán Tháng đầu tiên (Khởi động): Client cần thanh toán trước 100% các chi phí thuộc Phần 1 (Chi phí Chuẩn bị) và Phần 2 (Chi phí Marketing) ngay trong tháng đầu tiên sau khi ký hợp đồng để Agency có ngân sách khởi động dự án.
- Chu kỳ Nghiệm thu & Thanh toán kế tiếp: Sau 1 tháng triển khai, hai bên sẽ tiến hành họp nghiệm thu thực tế, đánh giá hiệu quả công việc và tiến hành thanh toán cho tháng tiếp theo.
- Các khoản chưa bao gồm (Phát sinh ngoài ngân sách): 
  - Chi phí di chuyển, đi lại, ăn ở của ekip sản xuất nội dung (nếu cần sản xuất ngoài địa bàn thành phố Hải Phòng).
  - Chi phí booking báo đài, truyền hình, hoặc các nền tảng phát sinh không có trong kế hoạch ban đầu.
  - Chi phí in ấn, sản xuất các ấn phẩm vật lý bổ sung theo từng chiến dịch phát sinh.
  - Chi phí xử lý khủng hoảng truyền thông (nếu có sự cố xảy ra ngoài ý muốn).

## 2. QUY CHẾ QUẢN TRỊ NHÂN SỰ ĐỘI SALE (ĐỀ XUẤT)
- Quy chế chất lượng điểm lắp đặt (Chống "Điểm ảo"): Yêu cầu Sale phải khảo sát và chọn lọc các quán F&B có lưu lượng khách (Traffic) thực tế. Nghiêm cấm hành vi cắm máy bừa bãi vào các điểm vắng khách chỉ để chạy đủ số lượng KPI.
- Cơ chế Giám sát thực địa: Các Team Leader bắt buộc phải tiến hành Audit (kiểm tra chéo) ngẫu nhiên 20% lượng điểm đã cắm máy mỗi tuần để đánh giá chất lượng. Phát hiện gian lận sẽ có chế tài phạt nặng hoặc sa thải.
- Cơ chế Đào thải (Đảm bảo tiến độ): Do áp lực tốc độ 1000 điểm cực cao, nếu nhân sự Sale liên tiếp không đạt tối thiểu 70% KPI được giao trong 2 tuần đầu tiên sẽ bị thay thế ngay lập tức để không làm nghẽn tiến độ chung của toàn chiến dịch.
`;

function createQuyCheSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawContentMarkdown || rawContentMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy dữ liệu Markdown hợp lệ!");
    return;
  }
  
  var briefData = parseBriefMarkdown(rawContentMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "Quy Chế Thanh Toán";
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
  
  // Header - Tone màu Slate/Navy
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("QUY CHẾ THANH TOÁN & QUẢN TRỊ NHÂN SỰ DỰ ÁN POWA");
  titleCell.setBackground("#0f172a"); // Xanh đen Slate 900
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Nhóm Quy chế", "Hạng mục", "Nội dung Chi tiết Quy chế"];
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
  var dataRowIdx = 4;
  
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    
    if (item.section !== currentSec) {
      currentSec = item.section;
      data.push([currentSec.toUpperCase(), "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SECTION" });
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
      rowRange.setFontSize(12);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 32);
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
  
  sheet.setColumnWidth(1, 280);
  sheet.setColumnWidth(2, 280);
  sheet.setColumnWidth(3, 820);
  
  SpreadsheetApp.flush();
  Logger.log("Hoàn tất!");
}

function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var items = [];
  var brandName = "Quy Che Thanh Toan Nhan Su";
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    // SECTION
    if (line.startsWith("## ")) {
      currentSection = line.replace("## ", "").trim();
      continue;
    }
    
    var cleanLine = line.replace(/^[\*\-\s]+/, "").trim();
    if (cleanLine.startsWith("---") || cleanLine === "") continue;
    
    var colonIdx = cleanLine.indexOf("- ");
    if (colonIdx === -1) colonIdx = cleanLine.indexOf(":");
    
    if (colonIdx !== -1) {
      var realColon = cleanLine.indexOf(":");
      var splitIdx = -1;
      
      if (realColon !== -1) {
         splitIdx = realColon;
      } else {
         splitIdx = cleanLine.indexOf("- ");
      }

      var bracketIdx = cleanLine.indexOf("):");
      if (bracketIdx !== -1) {
          splitIdx = bracketIdx + 1;
      }
      
      if (splitIdx !== -1) {
          var rawKey = cleanLine.substring(0, splitIdx).trim();
          var rawVal = cleanLine.substring(splitIdx + 1).trim();
          
          var key = rawKey.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
          var val = rawVal.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
          
          if (val === "") {
            var bulletPoints = [];
            var nextIdx = i + 1;
            while (nextIdx < lines.length) {
              var rawNextLine = lines[nextIdx];
              var nextLine = rawNextLine.trim();
              
              if (nextLine === "") {
                nextIdx++;
                continue;
              }
              
              if (rawNextLine.startsWith("- ")) {
                 break;
              }
              
              if (nextLine.startsWith("- ") || nextLine.startsWith("* ")) {
                  var pointText = nextLine.replace(/^[\*\-\s]+/, "").trim();
                  bulletPoints.push("• " + pointText);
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
          
          items.push({
            section: currentSection,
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
