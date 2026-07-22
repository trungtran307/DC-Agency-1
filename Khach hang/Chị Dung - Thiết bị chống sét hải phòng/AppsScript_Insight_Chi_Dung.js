/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG BẢNG INSIGHT KHÁCH HÀNG (CHỊ DUNG)
 */

var rawBriefMarkdown = `
# 🎯 BẢNG PHÂN TÍCH INSIGHT KHÁCH HÀNG (CUSTOMER INSIGHTS)
**Thương hiệu:** Công ty Cổ phần Chống sét HP (Chị Dung)
**Ngành hàng:** Thi công & Bán vật tư chống sét (B2C & B2B)

---

## 1. PHÂN TÍCH NHÓM KHÁCH HÀNG B2C (CHỦ NHÀ DÂN, BIỆT THỰ)
*Đặc điểm: Độ tuổi 35+, có tài chính, đang xây nhà hoặc vừa sắm sửa nhiều thiết bị điện tử đắt tiền.*

### 📍 Nỗi đau thầm kín (Pain Points)
1. **Nỗi sợ vô hình:** Ám ảnh bởi các vụ sét đánh gây cháy nổ, chết người hoặc hỏng hóc toàn bộ hệ thống tivi, tủ lạnh, thiết bị smart-home hàng trăm triệu đồng trong mùa mưa bão.
2. **Sợ "lợn lành thành lợn què":** Rất e ngại thợ thi công ẩu đục phá làm hỏng kết cấu mái, gây thấm dột nhà sau này.
3. **Mù mờ về kỹ thuật:** Không hiểu rõ kim thu sét loại nào tốt (Ellips, LPI, ONAY...), sợ bị "lùa gà" báo giá cao hoặc dùng hàng nhái kém chất lượng.
4. **Sợ đem con bỏ chợ:** Lắp xong lấy tiền, lúc thiết bị lỗi hay cần bảo hành thì gọi không nghe máy.

### 🌟 Mong muốn & Kỳ vọng (Desires & Needs)
1. **Sự an tâm tuyệt đối (Peace of mind):** Cảm giác kê cao gối ngủ dù ngoài trời mưa giông sấm chớp.
2. **Minh bạch & Trọn gói:** Báo giá trọn gói (15 - 50tr), cam kết không phát sinh. Có hợp đồng và giấy tờ bảo hành rõ ràng.
3. **Thi công thẩm mỹ:** Lắp đặt gọn gàng, hệ thống dây thoát sét đi ngầm hoặc đi thẩm mỹ không làm xấu mặt tiền ngôi nhà.

---

## 2. PHÂN TÍCH NHÓM KHÁCH HÀNG B2B (CHỦ THẦU, CHỦ XƯỞNG, NHÀ MÁY)
*Đặc điểm: Thầu xây dựng, chủ doanh nghiệp, ban quản lý khu công nghiệp tại HP, QN, HN.*

### 📍 Nỗi đau thầm kín (Pain Points)
1. **Áp lực nghiệm thu & Pháp lý:** Đau đầu vì hệ thống chống sét cũ không đạt chuẩn, không vượt qua được các đợt kiểm tra PCCC hàng năm của cơ quan chức năng.
2. **Thiệt hại kinh tế khủng khiếp:** Sét đánh lan truyền làm cháy hệ thống server, dây chuyền sản xuất tiền tỷ, đình trệ tiến độ kinh doanh.
3. **Đứt gãy chuỗi cung ứng vật tư:** Đang cần gấp vật tư (cọc tiếp địa, kim thu sét) để thi công nhưng đại lý báo hết hàng, phải đợi ship từ xa làm chậm tiến độ công trình. Vật tư không đủ giấy tờ chứng nhận (CO/CQ).
4. **Tối ưu chi phí:** Áp lực biên độ lợi nhuận mỏng, luôn muốn tìm nhà cung cấp vật tư giá tận gốc.

### 🌟 Mong muốn & Kỳ vọng (Desires & Needs)
1. **Kho hàng sẵn sàng (Lợi thế cực lớn của HP):** Kho tại Cát Bi luôn full hàng, gọi là có xe chở vật tư (3 - 15tr) đến tận công trình trong 2 giờ.
2. **Đầy đủ pháp lý:** Vật tư 100% chuẩn hãng, có CO/CQ đầy đủ để kẹp vào hồ sơ nghiệm thu công trình.
3. **Giá "cắt máu" cho đối tác:** Chính sách chiết khấu sâu cho thầu thợ nhập sỉ vật tư thường xuyên.
4. **Hỗ trợ kỹ thuật chéo:** Vì Chống sét HP cũng là đơn vị thi công thực chiến, B2B kỳ vọng được tư vấn bản vẽ kỹ thuật, đo đạc điện trở đất chuyên nghiệp nếu họ thiếu chuyên môn.

---

## 💡 CHIẾN LƯỢC CONTENT MARKETING DỰA TRÊN INSIGHT

### Hướng tiếp cận
1. **Angle Đánh vào Nỗi sợ (B2C):** "Đừng để khối tài sản hàng tỷ đồng bốc cháy chỉ vì tiếc 15 triệu lắp chống sét! - Trọn gói thi công chống sét an toàn tuyệt đối 100%."
2. **Angle Uy tín & Sẵn sàng (B2B & Mua vật tư):** "Kho vật tư chống sét lớn nhất Cát Bi - Đủ CO/CQ, Cần là có ngay không chờ đợi. Chiết khấu kịch sàn cho thầu thợ toàn miền Bắc."
3. **Angle Chuyên gia giải quyết pháp lý (B2B):** "Bảo dưỡng, đo đạc điện trở hệ thống chống sét đạt chuẩn kiểm tra PCCC - Nhanh chóng, chuẩn xác, đầy đủ giấy tờ."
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
  
  var baseName = "INSIGHT - " + brandName;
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
  titleCell.setValue("CUSTOMER INSIGHTS - " + brandName.toUpperCase());
  titleCell.setBackground("#0f172a");
  titleCell.setFontColor("#f59e0b");
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Tệp khách hàng", "Phân tích điểm chạm", "Chi tiết Insight"];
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
      cellKey.setWrap(true);
      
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
    
    // Parse numbered lists correctly for insights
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
    } else if (/^\d+\.\s+\*\*(.*?)\*\*(.*)/.test(line)) {
      // Bắt các dòng dạng 1. **Angle Đánh vào Nỗi sợ (B2C):** Text
      var match = line.match(/^\d+\.\s+\*\*(.*?)\*\*(.*)/);
      if(match && match[1]) {
        items.push({
           section: currentSection,
           subSection: currentSubSection,
           key: match[1].replace(/:$/, "").trim(),
           value: match[2].trim()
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
