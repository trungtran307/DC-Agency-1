/**
 * Google Apps Script - NHẬP BẢN KẾ HOẠCH THỰC THI CHI TIẾT (ACTION PLAN)
 */

var rawActionPlanMarkdown = `
# KẾ HOẠCH THỰC THI MARKETING CHI TIẾT (ACTION PLAN)
Dự án: Nhật Tiến Steel
Mục tiêu: Chiếm lĩnh thị trường Hải Phòng (Local King)
Thời gian triển khai: 1 Quý (3 Tháng)

---

## I. GIAI ĐOẠN 1: SETUP NỀN MÓNG & BỘ CÔNG CỤ (THÁNG 1)

### 1. Hoàn thiện Bộ nhận diện (Design)
- Chốt duyệt: Phương án Logo "Hoa Sen Thép".
- Brand Guideline: Lên quy chuẩn màu Xanh Navy/Cam, Font chữ cơ bản.
- Ấn phẩm Offline: Thiết kế áo phản quang công nhân, nón bảo hộ, decal dán hông xe cẩu.

### 2. Xây dựng Kênh Digital (Foundation)
- Fanpage Facebook: Cập nhật Tuyên ngôn "Thép chuẩn Quốc gia". Lên 15 bài viết nền tảng giới thiệu nhà máy VAS, giấy chứng nhận CO/CQ.
- Nền tảng Website & Tối ưu AI: Tối ưu hóa tìm kiếm tự nhiên và tối ưu hóa đề xuất của AI để đón lỏng khách hàng B2B tra cứu giá thép.
- Kênh TikTok: Xây dựng nội dung tiếp cận các chủ nhà, chủ thầu nhỏ lẻ để phủ sóng, tăng khả năng viral.

### 3. Sản xuất Nội dung Đinh (Content Production)
- Kịch bản Video: Soạn 5 kịch bản Video TikTok/Reels đánh thẳng vào nỗi đau chủ nhà (VD: "3 phút kiểm tra thép móng").
- Quay dựng: Tổ chức 1 buổi quay tại bãi tập kết thép Nhật Tiến và 1 buổi tại công trình thực tế.

---

## II. GIAI ĐOẠN 2: BÙNG NỔ NHẬN DIỆN & QUÉT LEAD B2B/B2C (THÁNG 2)

### 1. Triển khai Quảng cáo (Performance Ads)
- Facebook Lead Ads (B2C): Chiến dịch "Nhận tư vấn dự toán thép móng miễn phí". Target: Nam 35-55 tuổi, sắp xây nhà tại Hải Phòng.
- TikTok Ads: Đẩy mạnh quảng cáo tiếp cận các chủ nhà, chủ thầu nhỏ lẻ để phủ sóng, tăng khả năng viral.
- Google Search Ads: Chạy mồi các từ khóa có ý định mua cao (Buyer Intent).

### 2. Phát sóng Kênh Video Ngắn (TikTok / Reels)
- Phân phối nội dung: Đăng tải đều đặn chuỗi 5 Video đã quay.
- Chạy Ads tương tác: Dùng quỹ ngân sách đẩy views để tạo hiệu ứng chuyên gia lan truyền tại địa phương.

### 3. Hiện diện Vật lý (Trade Marketing)
- Thi công biển bạt: Treo biển hộp đèn hoặc bạt Hiflex (Tông Xanh Cam) cho 10-15 đại lý ruột cấp dưới để khẳng định vị thế bao phủ.

---

## III. GIAI ĐOẠN 3: TỐI ƯU HÓA & KHAI THÁC PHỄU CHĂM SÓC (THÁNG 3)

### 1. Phối hợp Sale & Marketing (Lead Nurturing)
- Đánh giá chất lượng Lead: Lọc lại danh sách Data đổ về xem tỷ lệ chốt cọc thực tế. Thu hẹp target nếu cần thiết.
- Chăm sóc qua TikTok & Social: Đội Sale dùng thông điệp giá cập nhật hàng ngày (Daily Price) kèm hình ảnh xe cẩu tấp nập để tạo hiệu ứng FOMO.

### 2. Sản xuất Nội dung Thực tế (Testimonial)
- Quay Video Review: Phỏng vấn chủ nhà/chủ thầu về "Tốc độ giao hàng" và "Giấy tờ minh bạch" tại công trình.
- Cập nhật Website: Đẩy hình ảnh công trình tiêu biểu lên Website để tăng độ uy tín (Trust) cho SEO.
`;

function createActionPlanSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var briefData = parseActionPlanMarkdown(rawActionPlanMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "ACTION PLAN - 3 THÁNG";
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
  titleCell.setValue("KẾ HOẠCH THỰC THI MARKETING CHI TIẾT (ACTION PLAN) - 1 QUÝ");
  titleCell.setBackground("#0f172a"); // Xám đen sắc lạnh
  titleCell.setFontColor("#f8fafc"); // Trắng sáng
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  // --- THIẾT KẾ TIÊU ĐỀ CỘT ---
  var headers = ["Timeline (Giai đoạn)", "Đầu mục Công việc (Task)", "Chi tiết Thực thi (Action)"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#ea580c"); // Cam đất
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(3, 40);
  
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
      if (style.sec.indexOf("GIAI ĐOẠN 2") !== -1) {
        rowRange.setBackground("#b91c1c"); // Đỏ đun nhấn mạnh Phase 2 bùng nổ Ads
      } else {
        rowRange.setBackground("#1e3a8a"); // Xanh Navy cho Phase 1 và 3
      }
      rowRange.setFontColor("#ffffff"); 
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 30); 
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#f1f5f9"); 
      rowRange.setFontColor("#1d4ed8");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(10);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 26); 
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
      } else if (valStrString.indexOf('Facebook Lead Ads') !== -1 || valStrString.indexOf('TikTok Ads') !== -1 || valStrString.indexOf('Google Search Ads') !== -1) {
        cellValue.setFontWeight("bold");
        cellValue.setFontColor("#b91c1c"); // Nhấn mạnh các kênh ra Lead
      } else if (valStrString.indexOf('"') !== -1) {
        cellValue.setFontStyle("italic");
        cellValue.setFontColor("#0f766e"); // Xanh ngọc
      } else {
        cellValue.setFontColor("#334155");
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
  tableRange.setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);
  
  sheet.setColumnWidth(1, 250); 
  sheet.setColumnWidth(2, 200); 
  sheet.setColumnWidth(3, 750); 
  
  SpreadsheetApp.flush();
}

function parseActionPlanMarkdown(mdText) {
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
    if (cleanLine.startsWith("---") || cleanLine === "" || cleanLine.startsWith("#") || cleanLine.startsWith("Dự án") || cleanLine.startsWith("Mục tiêu") || cleanLine.startsWith("Thời gian")) continue;
    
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
