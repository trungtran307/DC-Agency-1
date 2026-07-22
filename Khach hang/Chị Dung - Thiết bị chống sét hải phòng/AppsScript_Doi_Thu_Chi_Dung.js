/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG BẢNG PHÂN TÍCH ĐỐI THỦ (CHỊ DUNG)
 */

var rawBriefMarkdown = `
# ⚔️ BẢNG PHÂN TÍCH ĐỐI THỦ CẠNH TRANH (COMPETITOR ANALYSIS)
**Thương hiệu:** Công ty Cổ phần Chống sét HP (Chị Dung)
**Thị trường:** Hải Phòng

---

## 1. CHỐNG SÉT TOÀN CẦU
*Link Nguồn: [Website](https://chongsettoancau.com) | [Facebook 104K Follow](https://www.facebook.com/) | [TikTok 5K Follow](https://www.tiktok.com/) | [YouTube 1K Sub](https://www.youtube.com/)*

### 🚀 Điểm Mạnh (Strengths)
1. **Độ phủ MXH quá khủng:** Fanpage sở hữu lượng Follower lên tới 104K. Phủ sóng trên cả TikTok và YouTube.
2. **Nội dung thực chiến:** Chủ yếu quay video thực tế tại công trường thi công (nhà dân, biệt thự, nhà xưởng), hướng dẫn lắp đặt kim thu sét, và review các thiết bị. Mang tính chuyên gia cao.
3. **Báo giá rõ ràng:** Website làm khá bài bản, có báo giá trọn gói (gói tiêu chuẩn, gói cao cấp).

### 📉 Điểm Yếu (Weaknesses)
1. **Thiếu tính Local:** Định vị toàn quốc/miền Bắc chứ không tập trung định vị sâu vào Local (Hải Phòng), cự ly và thời gian đáp ứng vật tư có thể chậm hơn nếu không có kho tại chỗ.

---

## 2. CHỐNG SÉT THÀNH ĐẠT (Thành Đạt SJR)
*Link Nguồn: [Facebook 7.3K Follow](https://www.facebook.com/)*

### 🚀 Điểm Mạnh (Strengths)
1. **Phủ sóng mạng xã hội cục bộ:** Kênh Fanpage có hơn 7.3K Follower, lượng tương tác tương đối ổn.
2. **Nội dung tạo Trust (Niềm tin):** Cập nhật thường xuyên hình ảnh, tiến độ thi công thực tế tại công trình để khoe năng lực (dù mưa gió vẫn thi công). Tập trung vào sự tin cậy và tiến độ.
3. **Quan hệ Offline tốt:** Mạnh về quan hệ truyền miệng, quen biết chủ thầu địa phương.

### 📉 Điểm Yếu (Weaknesses)
1. **Chưa tối ưu Video ngắn:** Đa số đăng hình ảnh, chưa khai thác mạnh mảng Video Ngắn (TikTok/Reels/Shorts) vốn rất dễ tiếp cận khách hàng mới.

---

## 3. PCCC ANO (Công Ty Cơ Điện PCCC ANO)
*Link Nguồn: [Website](https://anogroup.vn) | [Facebook 7.2K Follow](https://www.facebook.com/) | [YouTube 1.5K Sub](https://www.youtube.com/)*

### 🚀 Điểm Mạnh (Strengths)
1. **Tệp B2B Dồi dào:** Trụ sở chính ở Hải Dương nhưng phục vụ cả Hải Phòng. Làm mạnh thi công PCCC nên tệp khách hàng nhà máy, nhà xưởng rất khủng.
2. **Nội dung Giáo dục (Edu):** Rất chuyên nghiệp, đầu tư nhiều video phổ biến nghị định luật PCCC mới, thiết kế thẩm duyệt. Khẳng định vị thế chuyên gia đầu ngành.

### 📉 Điểm Yếu (Weaknesses)
1. **Thiếu chuyên biệt:** Bán rất nhiều thứ (tủ điện, PCCC, cơ điện) nên khó tiếp cận nhóm khách B2C nhà dân (họ thường ngại làm việc với công ty to vì sợ giá đắt đỏ).

---

## 4. CHỐNG SÉT KHÁNH LINH
*Link Nguồn: [Website](https://khanhlinh.net)*

### 🚀 Điểm Mạnh (Strengths)
1. **Chi tiết vật tư:** Website có thôngত্তি đầy đủ, chi tiết về các loại kim thu sét, cọc tiếp địa.
2. **Nội dung kỹ thuật:** Viết rất nhiều bài Blog hướng dẫn thi công, tạo độ uy tín tốt về mặt kỹ thuật.

### 📉 Điểm Yếu (Weaknesses)
1. **Bỏ ngỏ MXH hoàn toàn:** Không tìm thấy kênh Facebook, TikTok hay YouTube nào rõ ràng. Bỏ lỡ hoàn toàn lượng lớn khách hàng trẻ và tệp thầu thợ dùng MXH.
2. **UX/UI Kém:** Trải nghiệm web giống dạng blog đọc thông tin hơn là Landing Page chuyên biệt chốt sale.
`;

function createClientBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawBriefMarkdown || rawBriefMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy Markdown!");
    return;
  }
  
  var briefData = parseBriefMarkdown(rawBriefMarkdown);
  var brandName = briefData.brandName;
  var items = briefData.items;
  
  var baseName = "COMPETITORS - " + brandName;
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
  titleCell.setValue("COMPETITOR ANALYSIS - " + brandName.toUpperCase());
  titleCell.setBackground("#18181b");
  titleCell.setFontColor("#facc15");
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Đối thủ cạnh tranh", "Phân tích điểm chạm", "Chi tiết"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#27272a");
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
      rowRange.setBackground("#3f3f46");
      rowRange.setFontColor("#f4f4f5");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28);
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#e4e4e7");
      rowRange.setFontColor("#18181b");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(10);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 24);
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      cellKey.setFontWeight("bold");
      cellKey.setFontColor("#52525b");
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(true);
      
      var valStr = cellValue.getValue();
      if (typeof valStr === 'string' && /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/i.test(valStr)) {
        cellValue.setRichTextValue(createRichTextWithLinks(valStr));
      }
      cellValue.setFontColor("#18181b");
      cellValue.setWrap(true);
      cellValue.setHorizontalAlignment("left");
      
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#fafafa");
      }
    }
  }
  
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#d4d4d8", SpreadsheetApp.BorderStyle.SOLID);
  sheet.setColumnWidth(1, 250);
  sheet.setColumnWidth(2, 250);
  sheet.setColumnWidth(3, 800);
  SpreadsheetApp.flush();
}

function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  var brandName = "CHỐNG SÉT HP";
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    if (line.indexOf("**Thương hiệu:**") !== -1) {
      var nameVal = line.replace("**Thương hiệu:**", "").trim();
      brandName = nameVal;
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
    
    var cleanLine = line.replace(/^[\*\-\s]+/, "").trim();
    if (cleanLine.startsWith("---") || cleanLine === "") continue;
    
    // Check if it's a link source line like "*Link Nguồn: [Website](url)*"
    if (cleanLine.startsWith("Link Nguồn:")) {
        items.push({
            section: currentSection,
            subSection: currentSubSection || "Thông tin nguồn",
            key: "Các kênh MXH",
            value: cleanLine.replace("Link Nguồn:", "").trim()
        });
        continue;
    }

    var colonIdx = cleanLine.indexOf(":");
    if (colonIdx !== -1) {
      var rawKey = cleanLine.substring(0, colonIdx).trim();
      var rawVal = cleanLine.substring(colonIdx + 1).trim();
      
      var key = rawKey.replace(/^[\d]+\.\s*/, "").replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
      var val = rawVal.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
      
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
