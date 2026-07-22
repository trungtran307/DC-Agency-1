/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG BẢNG INSIGHT KHÁCH HÀNG CUỐI (B2C)
 */

var rawBriefMarkdown = `
# 🎯 BẢNG PHÂN TÍCH INSIGHT KHÁCH HÀNG CUỐI (END-USER)
**Thương hiệu:** Công ty Cổ phần Chống sét HP (Chị Dung)
**Đối tượng:** Khách hàng cuối (B2C) - Chủ nhà dân, biệt thự, chủ công trình tư nhân

---

## 1. CHÂN DUNG KHÁCH HÀNG (DEMOGRAPHICS)
*Link Nguồn tham khảo: Dữ liệu phân tích thị trường Hải Phòng*

### 👤 Thông tin cơ bản
1. **Giới tính & Độ tuổi:** Chủ yếu là Nam giới (Trụ cột gia đình, quyết định các vấn đề kỹ thuật/xây dựng), độ tuổi từ 35 - 55 tuổi.
2. **Kinh tế:** Thu nhập khá trở lên. Đang trong giai đoạn hoàn thiện nhà mới (Biệt thự, nhà mái Thái, nhà ống cao tầng) hoặc vừa sắm sửa nhiều hệ thống điện tử đắt tiền (Smart-home, dàn karaoke, thiết bị bếp cao cấp...).
3. **Địa lý:** Tập trung tại các khu đô thị mới, khu ven đô ở Hải Phòng hoặc các khu vực quang đãng, dễ bị sét đánh thẳng.

---

## 2. NỖI ĐAU VÀ SỰ THẬT NGẦM HIỂU (PAIN POINTS & INSIGHTS)
*Điều gì thực sự khiến họ trằn trọc?*

### 📍 Các nỗi sợ thường trực
1. **Sợ "Cháy túi" & Mất an toàn:** Ám ảnh bởi những tin tức sét đánh cháy nhà, chết người hoặc hỏng toàn bộ thiết bị điện tử. Họ mua hệ thống chống sét là mua "sự bình an" cho gia đình.
2. **Sợ bị lừa kỹ thuật:** Họ hoàn toàn mù tịt về thông số kỹ thuật (Kim thu sét ESE là gì? Bán kính bảo vệ bao nhiêu? Cọc tiếp địa đồng nguyên chất hay mạ?). Rất sợ bị thợ vẽ vời, báo giá cao hoặc dùng hàng giả kém chất lượng.
3. **Hiểu lầm tai hại:** Một số người có tâm lý "Lắp kim thu sét là rước sét vào nhà". Họ sợ hệ thống tiếp địa không chuẩn sẽ làm sét lan truyền ngược làm hỏng thiết bị.
4. **Sợ phá vỡ cấu trúc nhà:** Rất e ngại thợ thi công ẩu đục phá làm hỏng kết cấu mái, gây thấm dột nhà sau này hoặc chạy dây thoát sét nổi làm xấu mặt tiền biệt thự.

---

## 3. KỲ VỌNG VÀ RÀO CẢN MUA HÀNG (DESIRES & BARRIERS)
*Họ muốn gì và điều gì cản trở họ xuống tiền?*

### 🌟 Mong muốn (Kỳ vọng)
1. **Giải pháp trọn gói, minh bạch:** Muốn một báo giá trọn gói (Từ A-Z: Vật tư, thi công, đo điện trở), không phát sinh thêm chi phí. Giá thường dao động chấp nhận được từ 15 - 25 triệu đồng cho nhà dân.
2. **Thi công thẩm mỹ:** Lắp đặt gọn gàng, hệ thống dây thoát sét đi ngầm hoặc đi dọc ống nước thẩm mỹ không làm xấu mặt tiền. Thợ thi công chuyên nghiệp, có đồ bảo hộ, dọn dẹp sạch sẽ sau khi làm.
3. **Bảo hành dài hạn:** Cam kết bảo hành hệ thống lâu dài, gọi là có mặt kiểm tra định kỳ trước mùa mưa bão.

### 🚧 Rào cản mua hàng
1. **Tâm lý "Nước đến chân mới nhảy":** Chỉ khi bước vào mùa mưa bão (tháng 6-9) hoặc hàng xóm bị sét đánh mới cuống cuồng đi tìm.
2. **So sánh giá với thợ vỉa hè:** Hay mang báo giá của công ty chuyên nghiệp đi so sánh với các tốp thợ điện nước làm thêm tay trái (chất lượng tiếp địa thường không đạt chuẩn).

---

## 4. GÓC ĐỘ TIẾP CẬN MARKETING (CONTENT ANGLES)
*Các thông điệp chốt Sale*

### 💡 Các thông điệp chính
1. **Angle Tình cảm/An toàn:** "Mua sự bình an cho gia đình với hệ thống chống sét trọn gói chỉ 15tr - Bảo vệ khối tài sản hàng tỷ đồng trước mùa mưa bão."
2. **Angle Uy tín/Chuyên gia:** "Thi công chống sét biệt thự chuẩn kỹ thuật, cam kết 100% không thấm dột, không khoan phá mặt tiền. Đo điện trở nghiệm thu tận mắt."
3. **Angle Cảnh báo:** "Sai lầm chết người khi lắp chống sét giá rẻ - Tiếp địa không chuẩn rước sét thẳng vào nhà."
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
  
  var baseName = "END-USER INSIGHTS - " + brandName;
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
  titleCell.setValue("END-USER INSIGHTS (B2C) - " + brandName.toUpperCase());
  titleCell.setBackground("#052e16"); // Dark green Tone
  titleCell.setFontColor("#10b981");
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Tệp khách hàng cuối (B2C)", "Phân tích điểm chạm", "Chi tiết Insight"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#064e3b");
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
      rowRange.setBackground("#065f46");
      rowRange.setFontColor("#ecfdf5");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28);
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#d1fae5");
      rowRange.setFontColor("#064e3b");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(10);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 24);
    } 
    else {
      var cellKey = sheet.getRange(r, 2);
      var cellValue = sheet.getRange(r, 3);
      
      cellKey.setFontWeight("bold");
      cellKey.setFontColor("#047857");
      cellKey.setHorizontalAlignment("left");
      cellKey.setWrap(true);
      
      var valStr = cellValue.getValue();
      if (typeof valStr === 'string' && /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/i.test(valStr)) {
        cellValue.setRichTextValue(createRichTextWithLinks(valStr));
      }
      cellValue.setFontColor("#064e3b");
      cellValue.setWrap(true);
      cellValue.setHorizontalAlignment("left");
      
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#f0fdf4");
      }
    }
  }
  
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#a7f3d0", SpreadsheetApp.BorderStyle.SOLID);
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
    
    // Check if it's a link source line like "*Link Nguồn tham khảo: text*"
    if (cleanLine.startsWith("Link Nguồn tham khảo:")) {
        items.push({
            section: currentSection,
            subSection: currentSubSection || "Thông tin nguồn",
            key: "Tài liệu",
            value: cleanLine.replace("Link Nguồn tham khảo:", "").trim()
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
    } else if (/^\d+\.\s+\*\*(.*?)\*\*(.*)/.test(line)) {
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
