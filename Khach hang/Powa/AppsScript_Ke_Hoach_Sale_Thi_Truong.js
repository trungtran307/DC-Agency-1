/**
 * Google Apps Script - BẢNG KẾ HOẠCH SALES THỊ TRƯỜNG
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createSalesReportSheet`.
 */

var rawSalesMarkdown = `
# KẾ HOẠCH XÂY DỰNG ĐỘI NGŨ SALES THỊ TRƯỜNG B2B

Mục tiêu chiến dịch: Phủ sóng 1.000 điểm đặt trạm sạc Powa tại Hải Phòng trong vòng 1 tháng (giả định 26 ngày làm việc).
Bản kế hoạch phân tích 3 kịch bản nhân sự để cân đối giữa Chi phí quản lý và Khả năng ép tiến độ.

---

## 1. KỊCH BẢN 1: ĐỘI NGŨ TINH GỌN (10 SALES)
- Chỉ tiêu & Áp lực:
  - Mục tiêu mỗi Sale - 100 điểm/tháng -> Trung bình 4 điểm/ngày.
  - Mức độ khả thi - Rất khó, áp lực cực cao. Chỉ phù hợp nếu đội ngũ 100% là "sói già" (Senior) am hiểu địa bàn, có sẵn network chủ quán F&B tại Hải Phòng.
- Chiến lược thực thi (Đánh thẳng chuỗi lớn):
  - Nhắm vào Cá mập - Bỏ qua các quán lẻ tẻ. Tập trung Pitching vào các Chuỗi nhà hàng, Chuỗi cafe (phủ 1 lúc 5-10 điểm/chuỗi) và các Tổ hợp giải trí/Nightlife quy mô lớn.
  - Cấp quản lý yểm trợ - Cần sự hỗ trợ trực tiếp từ Giám đốc/Quản lý dự án để chốt các Deal lớn.
- Ưu điểm & Nhược điểm:
  - Ưu điểm - Quản lý cực kỳ dễ dàng, chi phí lương cứng thấp, hoa hồng cao tạo động lực mạnh. Không bị chồng chéo địa bàn.
  - Nhược điểm - Nếu 1-2 Sales nghỉ việc hoặc không đạt số, toàn bộ chiến dịch sẽ gãy tiến độ. Rủi ro phụ thuộc vào cá nhân rất cao.

## 2. KỊCH BẢN 2: ĐỘI NGŨ TIÊU CHUẨN (30 SALES) - KHUYẾN NGHỊ CHỌN
- Chỉ tiêu & Áp lực:
  - Mục tiêu mỗi Sale - 33 điểm/tháng -> Trung bình 1.2 đến 1.5 điểm/ngày.
  - Mức độ khả thi - Tối ưu và thực tế nhất. Một Sale đi thị trường 1 ngày chỉ cần chốt thành công 1-2 quán (với vũ khí Zero-cost) là hoàn toàn trong tầm tay.
- Chiến lược thực thi (Chia để trị theo Zone):
  - Phân lô cắt lớp - Chia Hải Phòng thành 5 Zone trọng điểm (Lê Chân, Ngô Quyền, Hồng Bàng, Hải An, Kiến An). Mỗi Zone giao cho 1 Team Leader quản lý 5-6 Sales.
  - Vết dầu loang - Chốt các quán to, quán góc ngã tư trước, sau đó lấy uy tín để chốt nốt các quán nhỏ xung quanh.
- Ưu điểm & Nhược điểm:
  - Ưu điểm - Cân bằng hoàn hảo giữa tốc độ phủ điểm và chi phí quản lý. Áp lực vừa phải giúp Sales không bị nản, duy trì nhiệt huyết.
  - Nhược điểm - Cần 5 Team Leader cứng để dẫn dắt, yêu cầu quy trình đào tạo (Training) kịch bản chốt Sale đồng bộ để tránh làm hỏng thương hiệu.

## 3. KỊCH BẢN 3: ĐỘI NGŨ ĐẠI TRÀ (50 SALES)
- Chỉ tiêu & Áp lực:
  - Mục tiêu mỗi Sale - 20 điểm/tháng -> Trung bình 0.8 điểm/ngày.
  - Mức độ khả thi - Chỉ tiêu rất nhẹ. Phù hợp để tuyển Part-time, sinh viên, Cộng tác viên không cần nhiều kinh nghiệm.
- Chiến lược thực thi (Chiến thuật Biển người):
  - Cày nát địa bàn - Cày nát mọi ngóc ngách, ngõ hẻm. Ai rảnh giờ nào chạy giờ đó.
  - Quản lý bằng Map - Quản lý 100% qua File Map/Phần mềm CRM để ghim tọa độ, tránh tình trạng 2-3 Sales cùng vào chào 1 quán gây phản cảm.
- Ưu điểm & Nhược điểm:
  - Ưu điểm - Phủ điểm với tốc độ ánh sáng. Tận dụng được các mối quan hệ lẻ tẻ của lực lượng CTV.
  - Nhược điểm - Chi phí quản lý và vận hành khổng lồ. Rất dễ xảy ra dẫm chân lên nhau (Conflict) tranh giành khách. Chất lượng Sale không đồng đều dễ nói sai chính sách.

## 4. GÓI CHÍNH SÁCH HỖ TRỢ CHUNG CHO CẢ 3 KỊCH BẢN
- Vũ khí trang bị (Sale Kit):
  - Nhận diện chuyên nghiệp - Áo đồng phục Powa, Thẻ nhân viên (Tạo sự uy tín).
  - Trải nghiệm trực quan - Trạm sạc Demo thực tế bỏ balo mang theo (Để chủ quán sờ tận tay, thấy độ nhỏ gọn).
  - Lá chắn thép - Bản cam kết miễn trừ rủi ro cháy nổ có đóng dấu đỏ của Công ty.
- Chính sách Thưởng Nóng (Incentive):
  - Thưởng mốc (Milestone) - Thưởng ngay 500k cho Sale đầu tiên cắm đủ cờ 10 điểm trong tuần đầu.
  - Thưởng chuỗi - Chốt được 1 chuỗi từ 5 cửa hàng trở lên -> Thưởng nóng thêm %.
  - Kích thích ganh đua - Bảng vinh danh (Leaderboard) cập nhật Real-time hàng ngày trong Group Zalo để kích thích tính hiếu thắng của đội Sales.
`;

function createSalesReportSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawSalesMarkdown || rawSalesMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy dữ liệu Markdown hợp lệ!");
    return;
  }
  
  var briefData = parseBriefMarkdown(rawSalesMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "Chiến Lược Sales";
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
  
  // Header - Giữ nguyên tone màu tối, lạnh (Slate/Navy) theo yêu cầu
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("KẾ HOẠCH XÂY DỰNG ĐỘI NGŨ SALES B2B (MỤC TIÊU 1000 ĐIỂM)");
  titleCell.setBackground("#0f172a"); // Xanh đen Slate 900
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Kịch Bản / Đầu Mục", "Chỉ Tiêu & Hành Động", "Phân Tích Chi Tiết"];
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
        rowRange.setBackground("#f8fafc"); // Slate 50 (rất nhạt)
      }
    }
  }
  
  var tableRange = sheet.getRange(3, 1, numRows + 1, 3);
  tableRange.setBorder(true, true, true, true, true, true, "#94a3b8", SpreadsheetApp.BorderStyle.SOLID);
  
  sheet.setColumnWidth(1, 280);
  sheet.setColumnWidth(2, 280);
  sheet.setColumnWidth(3, 850);
  
  SpreadsheetApp.flush();
  Logger.log("Hoàn tất!");
}

function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  var brandName = "Chiến Lược Sales";
  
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
