/**
 * Google Apps Script - NHẬP BÁNG PHÂN TÍCH CUSTOMER INSIGHT
 */

var rawInsightMarkdown = `
# BẢNG PHÂN TÍCH CUSTOMER INSIGHT - NHẬT TIẾN STEEL
Được trích xuất từ Creative Brief và Báo cáo Phân tích Đối thủ.

---

## I. CHÂN DUNG KHÁCH HÀNG (CUSTOMER PERSONAS)

### 1. Nhóm B2C: Gia chủ xây nhà (Người ra quyết định)
- Độ tuổi: 35 - 55 tuổi (Thường là lần đầu hoặc lần 2 cất nhà).
- Đặc điểm tâm lý: Tích cóp nhiều năm để xây nhà, cực kỳ cẩn thận với phần kết cấu (móng, cột). Không rành về kỹ thuật thép nhưng hay nghe thợ/chủ thầu tư vấn.
- Hành vi: Lên mạng tra cứu giá thép, xem các dấu hiệu nhận biết hàng thật/giả. Thường chọn theo số đông (như Hòa Phát) để an tâm.

### 2. Nhóm B2B: Chủ thầu xây dựng / Đại lý nhỏ (Người mua hàng)
- Độ tuổi: 30 - 50 tuổi.
- Đặc điểm tâm lý: Rành kỹ thuật, chịu áp lực tiến độ và lợi nhuận. Uy tín của họ gắn liền với độ bền của công trình mà họ xây cho chủ nhà.
- Hành vi: Quan tâm đến mức chiết khấu, tốc độ giao hàng, có xe cẩu tận nơi, đầy đủ hóa đơn chứng từ (CO/CQ).

---

## II. BÓC TÁCH NỖI ĐAU & SỰ THẬT NGẦM HIỂU (PAIN POINTS & TRUTHS)

### 1. Nỗi đau thực sự (Pain Points)
- Đối với B2C (Gia chủ):
  - "Sợ bị thầu hoặc đại lý ruột trộn thép thiếu ly (thép non, thép giả) vào móng."
  - "Sợ thép bị rỉ sét nặng do để ngoài trời lâu ngày trước khi đổ bê tông."
- Đối với B2B (Chủ thầu):
  - "Sợ đại lý hứa giao sáng nhưng chiều mới tới, làm cả đội thợ 10 người phải ngồi chơi xơi nước chờ vật tư."
  - "Sợ giá thép biến động từng ngày, ký hợp đồng trọn gói xong giá vọt lên là lỗ."

### 2. Sự thật ngầm hiểu (Customer Insight)
- Thông điệp bí mật từ khách hàng: "Thép Hòa Phát hay Việt Nhật thì nổi tiếng thật đấy, nhưng tôi mua ở đại lý gần nhà thì ai đảm bảo đó là hàng chính hãng 100%? Tôi không cần một thương hiệu quá vĩ mô ở tận đâu đâu, tôi cần một nhà phân phối uy tín ngay tại địa phương, có thể mang giấy tờ đỏ (chứng chỉ) ra đảm bảo với tôi và bảo chứng bằng chính những công trình lớn ngay tại quê hương tôi."

---

## III. KẼ HỞ THỊ TRƯỜNG & CƠ HỘI CHO NHẬT TIẾN (THE MARKET GAP)

### 1. Phân tích điểm yếu đối thủ
- Hòa Phát & Việt Nhật: Định vị "Thị phần số 1" và "Cao cấp Đông Á". Họ đang giao tiếp từ Tập đoàn đến Khách hàng (Góc độ Vĩ mô).
- Kẽ hở: Thiếu sự kết nối gần gũi, thực tế, thực chiến tại công trường địa phương.

### 2. Định vị chiến lược (Local King)
- Giải pháp của Nhật Tiến (Thép VAS): Đóng vai trò Local King. Giao tiếp từ Chuyên gia Địa phương đến Khách hàng (Góc độ Vi mô, Đời thường).
- Thông điệp tiếp cận: "Chúng tôi không khoe công nghệ xa xôi, chúng tôi khoe sự tận tâm giao hàng đúng giờ và khoe các công trình biểu tượng của chính Hải Phòng mà chúng tôi đã xây dựng."

---

## IV. TUYÊN NGÔN ĐỊNH VỊ (CORE MESSAGE)

### 1. Thông điệp truyền thông cốt lõi
- Tuyên ngôn chính: "Nhật Tiến Steel - Thép chuẩn Quốc gia, Bảo chứng cho ngôi nhà của bạn."

### 2. 3 Trụ cột nội dung cần đánh mạnh để chốt sale
- Tính Minh bạch: Có chứng chỉ xanh, CO/CQ đầy đủ cho từng cuộn thép (Giải quyết nỗi lo thép giả của gia chủ).
- Tốc độ: Hệ thống xe cẩu giao hàng đúng hẹn từng phút (Giải quyết nỗi lo thợ ngồi chơi của nhà thầu).
- Bảo chứng uy tín: Đã thi công Cầu Hoàng Văn Thụ, TT Hành Chính Hải Phòng (Lấy uy tín công trình Nhà nước để làm bảo chứng thép thép xây nhà dân).
`;

function createCustomerInsightSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var briefData = parseInsightMarkdown(rawInsightMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "CUSTOMER INSIGHT - NHẬT TIẾN";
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
  titleCell.setValue("BẢNG PHÂN TÍCH CUSTOMER INSIGHT - NHẬT TIẾN STEEL");
  titleCell.setBackground("#4c1d95"); // Nền tím hoàng gia đậm (Royal Purple)
  titleCell.setFontColor("#fcd34d"); // Chữ vàng nhạt sang trọng
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ TIÊU ĐỀ CỘT ---
  var headers = ["Hạng mục phân tích", "Yếu tố cốt lõi", "Chi tiết Insight & Giải pháp"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#2e1065"); 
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
        rowRange.setBackground("#be123c"); // Màu đỏ hồng nhấn mạnh cho tuyên ngôn
      } else {
        rowRange.setBackground("#5b21b6"); // Tím nhạt hơn
      }
      
      rowRange.setFontColor("#ffffff"); 
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28); 
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#f3f4f6"); 
      rowRange.setFontColor("#1f2937");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(10);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 24); 
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      cellKey.setFontWeight("bold");
      cellKey.setFontColor("#4c1d95");
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(false); 
      
      var valStr = cellValue.getValue();
      var valStrString = String(valStr);
      if (typeof valStr === 'string' && /(Website|Web|Fanpage|Link):\s*https?:\/\//i.test(valStr)) {
        cellValue.setRichTextValue(createRichTextWithLinks(valStr));
      } else if (valStrString.indexOf('"Thép chuẩn Quốc gia') !== -1 || valStrString.indexOf('"Nhật Tiến Steel') !== -1) {
        cellValue.setFontWeight("bold");
        cellValue.setFontColor("#be123c");
      } else if (valStrString.indexOf('"') !== -1) {
        cellValue.setFontStyle("italic");
        cellValue.setFontColor("#0369a1"); // Màu xanh blue cho insight/quote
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
  sheet.setColumnWidth(2, 250); 
  sheet.setColumnWidth(3, 750); 
  
  SpreadsheetApp.flush();
}

function parseInsightMarkdown(mdText) {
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
    if (cleanLine.startsWith("---") || cleanLine === "" || cleanLine.startsWith("#") || cleanLine.startsWith("Được trích xuất")) continue;
    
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
    } else {
      // Dòng không có dấu hai chấm (ví dụ Quote Insight dài)
      if (cleanLine.length > 5) {
         items.push({
          section: currentSection,
          subSection: currentSubSection,
          key: "Ghi chú Insight",
          value: cleanLine
        });
      }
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
