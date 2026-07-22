/**
 * Google Apps Script - BẢNG CHIẾN LƯỢC CƠ BẢN
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createStrategyReportSheet`.
 */

var rawStrategyMarkdown = `
# CHIẾN LƯỢC CƠ BẢN - DỰ ÁN POWA SHARING

Bản tóm tắt chiến lược cốt lõi giúp Powa chiếm lĩnh thị trường Hải Phòng một cách thần tốc và hiệu quả.

---

## 1. ĐỊNH VỊ THƯƠNG HIỆU (BRAND POSITIONING)
- Thông điệp cốt lõi: Nhanh chóng, tiện lợi, luôn sát cánh mọi cuộc vui.
- Thị trường trọng điểm: Đánh thẳng vào thị trường Hải Phòng - nơi các ông lớn (Pinbus, Embera) đang bỏ ngỏ. Không dàn trải ngân sách sang các tỉnh thành khác.
- Lợi thế cạnh tranh (USP):
  - Trải nghiệm thuê mượt mà (Không bắt ép tải app, quét QR dùng ngay).
  - Khắc phục điểm nghẽn cọc 300k bằng hệ thống Gamification.

## 2. CHIẾN LƯỢC MỞ RỘNG ĐIỂM ĐẶT (B2B SALES STRATEGY)
- Mục tiêu: Phủ kín 1.000 điểm đặt (quán cafe, quán nhậu, nhà hàng, ga tàu, TTTM) trong vòng 1 tháng đầu tiên.
- Key Pitching (Đối tác 5 KHÔNG):
  - Không mất phí đầu tư.
  - Không mất phí lắp đặt.
  - Không tốn nhân sự.
  - Không cần quản lý, vận hành.
  - Không lo các vấn đề phát sinh (bảo hành, bảo trì, pin hỏng, chăm sóc khách hàng...).
- Key Pitching (Đối tác 5 ĐƯỢC):
  - Được chia sẻ doanh thu.
  - Có thêm tiện ích giữ chân khách hàng.
  - Có thêm khách mới thông qua nền tảng định vị của Powa.
  - Được truyền thông chéo miễn phí (hưởng lợi từ Ads, KOL/KOC của Powa).
  - Gián tiếp tăng doanh thu F&B (Khách giữ được kết nối để gọi bạn bè, chụp ảnh Check-in tạo UGC tại quán).
- Tuyến đường ưu tiên: Tập trung nguồn lực Sales B2B cày nát các trục đường "NightLife" và ẩm thực lớn như Văn Cao, Lạch Tray, Lê Chân.

## 3. CHIẾN LƯỢC THU HÚT NGƯỜI DÙNG CUỐI (B2C USER STRATEGY)
- Tệp khách hàng kép:
  - Dân nội địa Hải Phòng - Sẵn sàng chi trả cho sự tiện lợi, thích các trải nghiệm mới lạ.
  - Khách du lịch (Foodtour) - Đã được "educate" từ Hà Nội, nhìn thấy trạm sạc là biết cách dùng. Powa cần xuất hiện dày đặc tại Ga Hải Phòng và các tuyến xe khách.
- Gói sản phẩm linh hoạt:
  - Giá thuê tiêu chuẩn - 10.000 VNĐ / giờ.
  - Gói thuê ngày - Cung cấp gói 50.000 VNĐ / 24 giờ cho khách du lịch.
  - Miễn phí 5 phút đầu tiên - Đánh bay nỗi sợ "máy hỏng vẫn mất tiền" của người dùng mới.
- Chiến lược Gamification & Tạo Trend:
  - Gamification sản sinh Dopamine - Biến trải nghiệm sạc pin từ một thao tác khô khan trở nên đầy thú vị. Thông qua cơ chế vòng quay may mắn ngay khi nạp cọc, End User liên tục đạt được những "thành tựu nhỏ" (nhận Voucher F&B, mã giảm giá), giúp kích thích sản sinh Dopamine. Niềm vui này sẽ lấn át hoàn toàn rào cản tâm lý cọc 300k.
  - Tạo Trend MXH - Kết hợp KOL/KOC quay Video Viral các tình huống oái oăm khi sập nguồn, biến Powa thành một văn hóa "Must-try" của giới trẻ Hải Phòng.
- Tối ưu trải nghiệm người dùng (UX):
  - Trải nghiệm 10 giây - Thuê mượt mà chỉ bằng một thao tác quét QR, tuyệt đối không ép khách hàng phải tải App rườm rà.
  - Xóa bỏ nỗi sợ - Cam kết CSKH và hoàn cọc thần tốc dưới 5 phút qua Zalo OA, xây dựng niềm tin tuyệt đối cho First-time User.

## 4. CHIẾN LƯỢC TRUYỀN THÔNG & CSKH (MEDIA & CS STRATEGY)
- Lấp đầy "Khoảng Gap" Truyền Thông: Trong khi đối thủ chỉ tập trung vung tiền khuyến mãi mà quên xây dựng thói quen, Powa sẽ làm truyền thông "đều đặn" và "có chất". Xây dựng nội dung (Video, Bài PR) gắn chặt việc "Hết pin" với hình ảnh "Trạm Powa màu Cam/Đỏ".
- CSKH Thần Tốc: Rào cản lớn nhất của cọc 300k là sợ mất tiền. Powa thiết lập kênh Zalo OA cam kết phản hồi dưới 5 phút, xử lý hoàn tiền lập tức nếu có lỗi hệ thống, biến điểm yếu thành cơ hội xây dựng lòng tin tuyệt đối.
`;

function createStrategyReportSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawStrategyMarkdown || rawStrategyMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy dữ liệu Markdown hợp lệ!");
    return;
  }
  
  var briefData = parseBriefMarkdown(rawStrategyMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "Chiến Lược Powa";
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
  titleCell.setValue("BẢN TÓM TẮT CHIẾN LƯỢC CƠ BẢN - DỰ ÁN POWA SHARING");
  titleCell.setBackground("#0f172a"); // Xanh đen Slate 900
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Giai đoạn / Hạng mục", "Chiến lược cụ thể", "Diễn giải chi tiết"];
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
  sheet.setColumnWidth(2, 350);
  sheet.setColumnWidth(3, 750);
  
  SpreadsheetApp.flush();
  Logger.log("Hoàn tất!");
}

function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var currentSubSection = "";
  var items = [];
  var brandName = "Chiến Lược Cơ Bản";
  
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
