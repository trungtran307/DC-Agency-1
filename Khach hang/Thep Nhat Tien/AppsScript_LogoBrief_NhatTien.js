/**
 * Google Apps Script - NHẬP BÁNG LOGO BRIEF (ĐỊNH HƯỚNG THIẾT KẾ LOGO)
 */

var rawLogoBriefMarkdown = `
# 🎨 BẢN ĐỊNH HƯỚNG THIẾT KẾ LOGO (LOGO BRIEF) - NHẬT TIẾN STEEL
Phân tích yêu cầu và Giải pháp thiết kế từ Đất Cảng Agency

---

## I. TỔNG QUAN & YÊU CẦU TỪ KHÁCH HÀNG (CLIENT REQUIREMENTS)

### 1. Thông tin nền tảng
- Tên thương hiệu: Nhật Tiến Steel
- Ngành nghề: Phân phối thép xây dựng (Thép VAS, Hòa Phát, Việt Nhật...)
- Định vị cốt lõi: "Local King" tại Hải Phòng - Chuyên gia địa phương minh bạch, tốc độ và uy tín.

### 2. "Đề bài" của khách hàng
- Cảm giác mang lại: Phải thể hiện được sức mạnh của ngành công nghiệp nặng, cứng cáp, nam tính và tạo cảm giác an tâm tuyệt đối cho các chủ thầu/chủ nhà.
- Giới hạn thiết kế: Không dùng lại các mô-típ quá cũ kỹ như hình mái nhà, hình ngôi nhà lồng vào chữ, hay các bánh răng cưa rập khuôn.
- Yêu cầu đặc biệt: Khách hàng muốn có hình ảnh "Đóa hoa sen" (để tạo sự liên kết tinh thần với dòng thép VAS và văn hóa phương Đông) nhưng tuyệt đối không được mềm mại, sến súa hay nữ tính.

---

## II. GIẢI PHÁP TỪ ĐẤT CẢNG AGENCY (AGENCY DIRECTION)

### 1. Phân tích bài toán
- Sự mâu thuẫn trong yêu cầu: "Hoa sen" vốn dĩ mang tính nữ, mềm mại và uyển chuyển. Ngược lại, "Ngành thép" đòi hỏi sự thô ráp, góc cạnh và vĩ mô. 
- Nhiệm vụ đặt ra: Bài toán đặt ra cho Đất Cảng là phải Cơ khí hóa (Mechanicalize) một hình tượng hữu cơ. 

### 2. Concept Chủ đạo: HOA SEN THÉP (The Mechanical Lotus)
- Ý tưởng cốt lõi: Sử dụng cấu trúc "Dầm thép chữ H / Cột thép xây dựng" kết hợp lại với nhau theo quy tắc đối xứng để tạo ảo giác quang học (Negative Space) hình đóa sen.
- Tại sao chọn concept này: Cột thép đại diện cho tính cốt lõi của sản phẩm, móng nhà vững chắc. Hoa sen đại diện cho sự vươn lên, sự trường tồn. Sự kết hợp này mang lại 1 Logo vừa thỏa mãn sự cứng cáp B2B, vừa có chiều sâu ý nghĩa văn hóa.

---

## III. CHI TIẾT Ý TƯỞNG THIẾT KẾ CHỐT (OPTION: RÕ HOA SEN 1)

### 1. Phân tích Hình Khối (Shape & Structure)
- Cấu trúc: Bao gồm 4 cột sắt/dầm thép thẳng đứng vươn lên. 
- Kỹ thuật thi công: Các cột hai bên được vát chéo góc ở đỉnh và có đường uốn nếp hình học chuẩn xác, dứt khoát. Khoảng trống (Negative Space) giữa 4 cột thép tình cờ tạo ra đường nét của một búp sen đang hé nở.
- Cảm giác thị giác: Cực kỳ tối giản (Minimalist), kiến trúc vĩ mô, nhìn xa giống như 4 tòa tháp chọc trời đang mọc lên từ một nền móng vững chắc. Nhìn ra rõ hoa sen nhưng không hề ẻo lả.

### 2. Phân tích Màu Sắc (Brand Colors)
- Xanh Navy (Deep Navy Blue): Màu chủ đạo. Thể hiện sự chuyên nghiệp, độ bền vững với thời gian và tính uy tín (Trust) của một tập đoàn cung ứng.
- Cam Sáng (Furnace Orange): Màu điểm xuyết. Tượng trưng cho màu của lò nung luyện kim, màu của sự sống, năng lượng nhiệt huyết và tốc độ giao hàng thần tốc.

---

## IV. ĐỊNH HƯỚNG ỨNG DỤNG THỰC TẾ (MOCKUP APPLICATIONS)

### 1. Ưu điểm ứng dụng của Logo "Hoa Sen Thép"
- Dập nổi trên sản phẩm: Với các nét thẳng và mảng khối đậm (solid), logo dễ dàng được khắc laser hoặc dập nổi trực tiếp lên thân cây thép/cuộn thép mà không bị mất nét.
- Biển bạt & Kho bãi: Màu Xanh Navy và Cam bắt sáng rất tốt trên các biển hiệu kho bãi cỡ lớn hoặc decal dán trên thân dàn xe cẩu.
- Nhận diện đồng phục: Thêu nổi trên nón bảo hộ (Hard hat) và áo bảo hộ phản quang của công nhân cực kỳ sắc nét và ra "chất" dân kỹ thuật.
`;

function createLogoBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var briefData = parseLogoBriefMarkdown(rawLogoBriefMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "LOGO BRIEF - NHẬT TIẾN";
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
  titleCell.setValue("BẢN ĐỊNH HƯỚNG THIẾT KẾ LOGO (LOGO BRIEF) - NHẬT TIẾN STEEL");
  titleCell.setBackground("#1e3a8a"); // Xanh Navy đậm (Hợp phong thủy logo)
  titleCell.setFontColor("#fb923c"); // Cam sáng (Furnace Orange)
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ TIÊU ĐỀ CỘT ---
  var headers = ["Hạng mục Phân tích", "Yếu tố Core", "Diễn giải Chi tiết từ Đất Cảng"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#3b82f6"); 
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
      rowRange.setBackground("#172554"); // Xanh dương rất đậm
      rowRange.setFontColor("#f8fafc"); 
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28); 
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#eff6ff"); // Xanh nhạt
      rowRange.setFontColor("#1e40af");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(10);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 24); 
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      cellKey.setFontWeight("bold");
      cellKey.setFontColor("#ea580c"); // Cam đậm cho Key
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false); 
      
      var valStr = cellValue.getValue();
      var valStrString = String(valStr);
      if (typeof valStr === 'string' && /(Website|Web|Fanpage|Link):\s*https?:\/\//i.test(valStr)) {
        cellValue.setRichTextValue(createRichTextWithLinks(valStr));
      } else if (valStrString.indexOf('"Local King"') !== -1 || valStrString.indexOf('Cơ khí hóa') !== -1 || valStrString.indexOf('HOA SEN THÉP') !== -1) {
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
  
  sheet.setColumnWidth(1, 250); 
  sheet.setColumnWidth(2, 200); 
  sheet.setColumnWidth(3, 700); 
  
  SpreadsheetApp.flush();
}

function parseLogoBriefMarkdown(mdText) {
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
    if (cleanLine.startsWith("---") || cleanLine === "" || cleanLine.startsWith("#") || cleanLine.startsWith("Phân tích yêu cầu")) continue;
    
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
