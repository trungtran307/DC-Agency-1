/**
 * Google Apps Script - NHẬP BÁNG PHÂN TÍCH NHÀ MÁY THÉP VAS (VAS GROUP)
 */

var rawVASMarkdown = `
# 🏭 BẢNG PHÂN TÍCH NHÀ MÁY THÉP VAS (VAS GROUP)
Đối tác chiến lược - Nguồn cung cấp chính của Nhật Tiến Steel

---

## I. TỔNG QUAN VỀ TẬP ĐOÀN VAS (VAS GROUP)

### 1. Thông tin cơ bản
- Tên tập đoàn: Tập đoàn VAS (VAS Group)
- Website: https://vasgroup.vn
- Fanpage: https://www.facebook.com/tapdoanvas
- Khẩu hiệu (Slogan): "Vững vàng Tâm Thép"
- Năm thành lập: 1997

### 2. Triết lý và Tầm nhìn
- Tầm nhìn: Phát triển bền vững, công nghiệp nặng thân thiện môi trường, đề cao trách nhiệm xã hội và niềm tự hào dân tộc.
- Triết lý kinh doanh: Đề cao chữ TÍN, minh bạch trong cam kết, tạo giá trị thật và bảo vệ môi trường.

---

## II. QUY MÔ & NĂNG LỰC SẢN XUẤT

### 1. Công suất tổng
- Phôi thép: 4.850.000 tấn/năm.
- Thép xây dựng: 3.000.000 tấn/năm.
- Năng lực cảng biển: Xếp dỡ >15.000.000 tấn hàng rời và >100.000 TEU container/năm.
- Nhân sự: Hơn 6.000 người.

### 2. Hệ thống nhà máy (Trải dài Bắc - Trung - Nam)
- Thép VAS Nghi Sơn & Cảng Quốc Tế Nghi Sơn (Thanh Hóa): Tổ hợp lớn nhất với 3.150.000 tấn phôi và 1.500.000 tấn thép xây dựng.
- Thép VAS Hải Phòng (KCN Nam Cầu Kiền): Cung cấp 500.000 tấn phôi và 500.000 tấn thép (Nguồn hàng trực tiếp cho Nhật Tiến).
- Thép VAS Đà Nẵng & Việt Mỹ (Đà Nẵng): Phân phối khu vực miền Trung.
- Thép VAS An Hưng Tường & Tuệ Minh (TP.HCM, Bình Dương): Phân phối khu vực miền Nam.

---

## III. BẢO CHỨNG CHẤT LƯỢNG & CÔNG TRÌNH TIÊU BIỂU

### 1. Chứng chỉ và Chất lượng
- Cam kết: Công bằng, minh bạch, trung thực, cung cấp sản phẩm và dịch vụ chất lượng cao, an toàn lao động.
- Sản phẩm chính: Phôi thép, Thép thanh vằn, Thép cuộn.

### 2. Các đại dự án tiêu biểu (Portfolio)
- Căn hộ/Khách sạn: Asiana Đà Nẵng, Aqua City, Lacasa Quận 7, Marvella Nha Trang.
- Công trình công cộng: KDL Bà Nà Hills, TTTM Nguyễn Kim (Huế).
- Giao thông: Cao tốc Bắc Nam (Dầu Giây - Phan Thiết), Cầu Dây Văng Sông Hiếu (Quảng Trị).

---

## IV. ĐỊNH HƯỚNG CONTENT CHO NHẬT TIẾN TỪ THÔNG TIN VAS

### 1. Góc nhìn truyền thông
- Nhật Tiến không cần phải chứng minh chất lượng thép VAS (vì VAS đã làm marketing quá tốt với định vị "Vững vàng Tâm Thép").
- Nhật Tiến chỉ cần chứng minh: "Chúng tôi là đường ống dẫn thép VAS chuẩn xịn nhất, nhanh nhất từ nhà máy Nam Cầu Kiền đến công trình của bạn."

### 2. Ứng dụng vào Content Pillars
- Mượn uy tín: Sử dụng các đại dự án của VAS làm "bảo chứng vĩ mô" kết hợp với các công trình thực tế của Nhật Tiến làm "bảo chứng vi mô".
- Mượn hệ sinh thái: Nhấn mạnh việc lấy hàng trực tiếp từ Thép VAS Hải Phòng (Nam Cầu Kiền) giúp tối ưu chi phí vận chuyển và đảm bảo nguồn gốc 100% chính hãng.
`;

function createVASAnalysisSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var briefData = parseVASMarkdown(rawVASMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "PHÂN TÍCH NHÀ MÁY VAS";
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
  
  // --- THIẾT KẾ BANNER TIÊU ĐỀ CHÍNH ---
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("BẢNG PHÂN TÍCH NHÀ MÁY THÉP VAS (VAS GROUP)");
  titleCell.setBackground("#111827"); // Đen nhám công nghiệp
  titleCell.setFontColor("#facc15"); // Vàng ánh kim
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ TIÊU ĐỀ CỘT ---
  var headers = ["Hạng mục", "Thông tin Core", "Chi tiết Phân tích"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#374151"); 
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
      rowStyles.push({ row: dataRowIdx, type: "SECTION", sec: currentSec });
      dataRowIdx++;
    }
    
    if (item.subSection && item.subSection !== currentSubSec) {
      currentSubSec = item.subSection;
      data.push(["   " + currentSubSec, "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SUBSECTION" });
      dataRowIdx++;
    }
    
    data.push(["", item.key, item.value]);
    rowStyles.push({ row: dataRowIdx, type: "DATA", idx: i, sec: currentSec });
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
      if (style.sec.indexOf("IV.") !== -1) {
        rowRange.setBackground("#b91c1c"); // Đỏ đun nhấn mạnh phần ứng dụng cho Nhật Tiến
      } else {
        rowRange.setBackground("#1e293b"); // Xám xanh đen
      }
      rowRange.setFontColor("#f8fafc"); 
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28); 
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#f1f5f9"); // Xám nhạt
      rowRange.setFontColor("#334155");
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
      var valStrString = String(valStr);
      if (typeof valStr === 'string' && /(Website|Web|Fanpage|Link):\s*https?:\/\//i.test(valStr)) {
        cellValue.setRichTextValue(createRichTextWithLinks(valStr));
      } else if (valStrString.indexOf('"Vững vàng Tâm Thép"') !== -1 || valStrString.indexOf('đường ống dẫn thép') !== -1) {
        cellValue.setFontWeight("bold");
        cellValue.setFontColor("#b91c1c");
      } else if (valStrString.indexOf('"') !== -1) {
        cellValue.setFontStyle("italic");
        cellValue.setFontColor("#1d4ed8"); 
      } else {
        cellValue.setFontColor("#0f172a");
      }
      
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
  
  sheet.setColumnWidth(1, 200); 
  sheet.setColumnWidth(2, 200); 
  sheet.setColumnWidth(3, 750); 
  
  SpreadsheetApp.flush();
}

function parseVASMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  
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
    if (cleanLine.startsWith("---") || cleanLine === "" || cleanLine.startsWith("#") || cleanLine.startsWith("Đối tác chiến lược")) continue;
    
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
              if (nextLine.indexOf(":") !== -1 && !/^[*\-]\s*(Website|Web|Fanpage|Link):/i.test(nextLine.trim())) {
                break;
              }
              var pointText = nextLine.replace(/^[\*\-\s]+/, "").trim();
              bulletPoints.push("• " + pointText);
              nextIdx++;
              continue;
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
      
      items.push({
        section: currentSection,
        subSection: currentSubSection,
        key: key,
        value: val
      });
    }
  }
  return { items: items };
}

function createRichTextWithLinks(text) {
  var regex = /(Website|Web|Fanpage|Link):\s*(https?:\/\/[^\s\)]+)/gi;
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
