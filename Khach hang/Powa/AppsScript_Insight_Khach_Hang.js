/**
 * Google Apps Script - BẢNG INSIGHT KHÁCH HÀNG
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createInsightReportSheet`.
 */

var rawInsightMarkdown = `
# BẢNG PHÂN TÍCH INSIGHT KHÁCH HÀNG - DỰ ÁN POWA

Hồ sơ chân dung và phân tích tâm lý chuyên sâu của 2 nhóm khách hàng trọng tâm.

---

## I. KHÁCH HÀNG B2B (ĐỐI TÁC ĐIỂM ĐẶT TRẠM SẠC)
- Nỗi đau hiện tại (Pain Points):
  - Mất cơ hội tăng doanh thu (Up-sale) - Khách hàng thường xuyên có xu hướng thanh toán và ra về sớm khi điện thoại sập nguồn, khiến quán bị sụt giảm thời gian lưu trú và mất cơ hội bán thêm đồ uống/món ăn.
  - Trải nghiệm dịch vụ không trọn vẹn - Quán phải tự mua dây cáp sạc lằng nhằng gây mất thẩm mỹ, dễ đứt hỏng; hoặc khi từ chối sạc hộ thì khách phật ý, dễ để lại Review xấu.
  - Rủi ro chi phí ngầm & Trách nhiệm - Khi nhân viên nhận sạc hộ, nếu xảy ra cháy nổ, cầm nhầm hoặc rơi vỡ điện thoại đắt tiền, chủ quán là người chịu trách nhiệm đền bù và xử lý khủng hoảng truyền thông.
- Nhu cầu thầm kín (Needs):
  - Tối ưu hóa vận hành (SOP) - Muốn một giải pháp tự động giải quyết nhu cầu sạc pin của khách mà không cần nhân viên nhúng tay vào.
  - Tăng điểm chạm dịch vụ - Cung cấp thêm tiện ích "xịn xò" để giữ chân khách hàng ngồi lâu hơn (ngồi lâu = gọi thêm đồ).
- Động lực hợp tác (Motivations - Hero Key Pitching):
  - Lời chào hàng "5 KHÔNG" triệt tiêu rủi ro - Đối tác thấy cực an tâm vì Không phí đầu tư, Không phí lắp đặt, Không tốn nhân sự, Không công vận hành, Không lo sự cố (bảo hành, đền bù, CSKH).
  - Lợi ích "5 ĐƯỢC" đầy cám dỗ - Không chỉ có trạm sạc nhỏ gọn thẩm mỹ, đối tác còn được Chia sẻ doanh thu, Giữ chân khách, Hút khách mới từ App Powa, Được truyền thông chéo miễn phí, và Gián tiếp tăng doanh thu quán nhờ khách check-in tạo UGC.
- Rào cản chốt Sale (Barriers):
  - Sợ trách nhiệm - Lo lắng nếu trạm sạc bị hỏng hoặc khách lấy cắp pin thì quán có phải đền tiền không? (Powa cần cam kết miễn trừ trách nhiệm 100% cho quán).
  - Sợ rườm rà - Ngại làm hợp đồng phức tạp, sợ ảnh hưởng đến luồng tính tiền của thu ngân.
- Hành động thực tế tạo kết quả (Actionable Strategy):
  - Chốt Sale bằng mô hình Zero-cost - Sales B2B mang thẳng máy đến Demo, nhấn mạnh thông điệp "Anh/chị không mất 1 đồng nào, chỉ được thêm tiện ích giữ chân khách".
  - Cam kết miễn trừ rủi ro - Ký văn bản cam kết Powa chịu trách nhiệm 100% mọi sự cố cháy nổ/mất pin, giải phóng hoàn toàn gánh nặng cho chủ quán.

## II. KHÁCH HÀNG B2C (NGƯỜI DÙNG CUỐI - END USER)
- Nỗi đau hiện tại (Pain Points):
  - Hội chứng "Low Battery Anxiety" - Điện thoại báo pin yếu khi đang ở giữa cuộc vui (đang quẩy bar, đang đi ăn Foodtour).
  - Hậu quả của việc hết pin - Chấm dứt việc chụp ảnh check-in sống ảo, không thể quét mã QR thanh toán hóa đơn, không thể gọi xe Grab/Xanh SM để đi về.
  - Sự bất tiện của sạc truyền thống - Nếu mượn sạc của quán, khách sẽ phải "ngồi chết" một chỗ cạnh ổ cắm, không thể mang điện thoại đi quanh quán hoặc mang sang quán khác.
- Nhu cầu thầm kín (Needs):
  - Sự tự do - Cầm cục pin sạc dự phòng nhỏ gọn, vừa sạc vừa di chuyển, vừa sạc vừa quay Tiktok.
  - Nhanh & Lập tức - Không muốn tải App lằng nhằng, chỉ muốn quét mã và lấy pin ra dùng trong vòng 10 giây.
- Động lực sử dụng (Motivations):
  - Giá thuê rẻ - Chỉ 10.000đ/giờ (bằng 1/5 cốc trà sữa) để đổi lấy sự an tâm.
  - Trải nghiệm thú vị - Các hệ thống vòng quay may mắn (Gamification) kích thích tâm lý tò mò, thích "đỏ đen" và nhận quà của khách hàng.
  - Miễn phí 5 phút đầu - Tâm lý được "dùng thử", nếu máy lỗi thì trả lại ngay khe sạc mà không mất một đồng nào.
- Rào cản thao tác (Barriers):
  - Cú sốc "Cọc 300k" - Cảm thấy ngần ngại và đề phòng khi bị yêu cầu nạp một số tiền lớn (300k) ngay lần đầu sử dụng. Sợ bị hệ thống trừ tiền oan.
  - Ám ảnh "Hoàn tiền chậm" - Đã từng nghe phốt (hoặc trải nghiệm) các hãng khác giam tiền cọc 3-5 ngày, sợ thủ tục lấy lại 300k khó khăn, phải gọi tổng đài cãi nhau.
- Hành động thực tế tạo kết quả (Actionable Strategy):
  - Vị trí vàng & Điểm chạm vật lý - Đặt trạm sạc Powa ở vị trí dễ thấy nhất (quầy thu ngân, cửa ra vào), dán Standee hướng dẫn thuê cực lớn để "educate" khách ngay tại điểm.
  - Đẩy lùi rào cản 300k bằng Gamification - Tích hợp Minigame (nhận mã giảm giá trà sữa, voucher ăn uống) ngay khi khách thanh toán cọc thành công để tạo niềm vui lấn át nỗi xót tiền.
  - Tuyên ngôn CSKH Thần tốc - Treo bảng cam kết "Hoàn cọc dưới 5 phút qua Zalo OA" ngay trên thân trạm sạc để đập tan sự đề phòng của khách.
`;

function createInsightReportSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawInsightMarkdown || rawInsightMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy dữ liệu Markdown hợp lệ!");
    return;
  }
  
  var briefData = parseBriefMarkdown(rawInsightMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "Insight Khách Hàng";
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
  titleCell.setValue("BẢNG PHÂN TÍCH INSIGHT KHÁCH HÀNG CHUYÊN SÂU - DỰ ÁN POWA");
  titleCell.setBackground("#0f172a"); // Xanh đen Slate 900
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Tệp Khách Hàng", "Góc độ Tâm lý", "Phân tích Chi tiết"];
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
  sheet.setColumnWidth(2, 250);
  sheet.setColumnWidth(3, 850);
  
  SpreadsheetApp.flush();
  Logger.log("Hoàn tất!");
}

function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  var brandName = "Insight Khách Hàng";
  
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
