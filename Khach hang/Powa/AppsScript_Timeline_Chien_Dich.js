/**
 * Google Apps Script - TIMELINE TRIỂN KHAI CHIẾN DỊCH POWA (TỐC ĐỘ CAO)
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createTimelineSheet`.
 */

var rawContentMarkdown = `
# TIMELINE TRIỂN KHAI CHIẾN DỊCH POWA (TỐC ĐỘ CAO)

Kế hoạch thực thi mang tính chiến đấu "Thần tốc", ép nén khâu chuẩn bị chỉ trong 2 tuần, sau đó bung sức Launching ngay lập tức để đạt mục tiêu phủ sóng 1000 điểm trạm sạc trong tháng đầu tiên.

---

## 1. GIAI ĐOẠN 1: CHUẨN BỊ THẦN TỐC (TUẦN 1 - TUẦN 2)
- Tuần 1: Setup Nền tảng & Vũ khí (Foundation):
  - Vận hành & Kỹ thuật - Test tốc độ lô máy Powa, kiểm tra 3 đầu sạc, test quy trình nhả pin và hoàn cọc tự động dưới 5 phút.
  - Nhân sự Sale - Tuyển dụng gấp và Training thực chiến đội Sale thị trường ngấm sâu kịch bản "5 Không - 5 Được" và cách xử lý từ chối.
  - Công cụ Truyền thông - Chốt thiết kế POSM (Standee mini, Sticker dán bàn). Thiết lập thần tốc Fanpage và Zalo OA tích hợp kịch bản CSKH tự động.
- Tuần 2: Đánh Chiếm Tiên Phong & Teasing (Seeding 200 điểm):
  - Đổ bộ Offline - Team Sale chia khu vực, càn quét các tụ điểm F&B, Pub, Club sầm uất nhất (Lê Chân, Ngô Quyền). Mục tiêu chốt nóng và cắm điện ngay 200 điểm đầu tiên.
  - Truyền thông Nhá Hàng - Đăng bài PR "thả thính" trên các Group cộng đồng Hải Phòng (Hải Phòng, Ẩm thực Hải Phòng) về một "Vật thể lạ" sắp xuất hiện.
  - Setup Điểm Bán - Dán POSM hướng dẫn thuê pin ngay tại bàn để khách hàng tò mò quét thử.

## 2. GIAI ĐOẠN 2: BÙNG NỔ THỊ TRƯỜNG (TUẦN 3 - TUẦN 4)
- Tuần 3: Chính Thức Ra Mắt & Kích Hoạt Trải Nghiệm:
  - Gamification - Mở khóa tính năng "Vòng quay Dopamine" ngay khi nạp cọc. Tung 1000 Voucher trà sữa/ăn uống để dập tắt rào cản cọc 300k, tạo trend "Thuê pin có lời".
  - KOC Campaign - Lên sóng đồng loạt các clip Tiktoker Local cầm sạc Powa đi Foodtour ngõ ngách và quay review ở các Pub nightlife.
  - Khai trương Số - Chính thức hiển thị 200 trạm sạc lên bản đồ hệ thống để khách tìm kiếm.
- Tuần 4: Tăng Tốc Phủ Điểm & Social Proof:
  - Phủ sóng Ads - Bơm ngân sách chạy Ads Video định dạng ngắn (Reels/Tiktok) nhắm mục tiêu dân quẩy đêm và du khách Foodtour Hải Phòng.
  - B2B Expansion - Sale mượn sức nóng từ độ phủ truyền thông, mang hình ảnh các quán đông đúc đã lắp đi Pitching. Ép số chốt thêm 300 - 400 điểm.
  - Bảo chứng Thương hiệu - Đăng bài vinh danh các thương hiệu F&B lớn đã gia nhập hệ sinh thái Powa (Tạo FOMO cho chủ quán).

## 3. GIAI ĐOẠN 3: CÁN MỐC & TỐI ƯU HÓA (TUẦN 5 - TUẦN 6)
- Tuần 5: Cán Mốc 1000 Điểm Trạm Sạc:
  - Chốt hạ KPI - Toàn lực đội Sale càn quét nốt các tuyến phố nhánh, phủ kín các quán cafe, nhà hàng quy mô vừa, chính thức đạt mốc 1000 điểm trong vỏn vẹn 1 tháng.
  - Khai thác Case Study - Đẩy mạnh các Video Phỏng vấn Chủ quán (Testimonial) khoe doanh thu tăng, nhân viên rảnh tay để tự động thu hút inbound lead (Chủ quán tự liên hệ xin lắp).
- Tuần 6: Khai Thác Upsell & Tối Ưu Vận Hành:
  - Chăm sóc Khách hàng - Đổi mới phần thưởng Vòng quay may mắn (Thêm mã giảm giá Grab/Be) để kích thích khách hàng thuê lại lần 2, lần 3.
  - Tối ưu Vòng quay vốn - Theo dõi Dashboard, mạnh tay rút máy ở các điểm "chết" (Low-traffic) để điều phối sang các tụ điểm cháy máy (High-traffic) nhằm tối đa hóa doanh thu trên mỗi thiết bị.
`;

function createTimelineSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawContentMarkdown || rawContentMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy dữ liệu Markdown hợp lệ!");
    return;
  }
  
  var briefData = parseBriefMarkdown(rawContentMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "Timeline Chiến Dịch";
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
  
  // Header - Tone màu Slate/Navy
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("TIMELINE THỰC THI THẦN TỐC CHIẾN DỊCH - POWA SHARING");
  titleCell.setBackground("#0f172a"); // Xanh đen Slate 900
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Giai đoạn Triển khai", "Hạng mục / Tuần", "Chi tiết Kế hoạch Hành động"];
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
      rowRange.setFontSize(12);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 32);
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#e2e8f0"); // Slate 200
      rowRange.setFontColor("#0f172a");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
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
      if (typeof valStr === 'string' && /\[.+\]\(https?:\/\/[^\s\)]+\)/i.test(valStr)) {
        cellValue.setRichTextValue(createRichTextWithLinks(valStr));
      }
      cellValue.setFontColor("#1e293b");
      cellValue.setWrap(true);
      cellValue.setHorizontalAlignment("left");
      
      if (style.idx % 2 === 0) {
        rowRange.setBackground("#ffffff");
      } else {
        rowRange.setBackground("#f8fafc"); // Slate 50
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
  var brandName = "Timeline";
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    // SECTION
    if (line.startsWith("## ")) {
      currentSection = line.replace("## ", "").trim();
      currentSubSection = "";
      continue;
    }
    
    // SUBSECTION
    if (line.startsWith("### ")) {
      currentSubSection = line.replace("### ", "").trim();
      continue;
    }
    
    var cleanLine = line.replace(/^[\*\-\s]+/, "").trim();
    if (cleanLine.startsWith("---") || cleanLine === "") continue;
    
    var colonIdx = cleanLine.indexOf("- ");
    if (colonIdx === -1) colonIdx = cleanLine.indexOf(":");
    
    if (colonIdx !== -1) {
      var realColon = cleanLine.indexOf(":");
      var splitIdx = -1;
      
      if (realColon !== -1) {
         splitIdx = realColon;
      } else {
         splitIdx = cleanLine.indexOf("- ");
      }

      var bracketIdx = cleanLine.indexOf("):");
      if (bracketIdx !== -1) {
          splitIdx = bracketIdx + 1;
      }
      
      if (splitIdx !== -1) {
          var rawKey = cleanLine.substring(0, splitIdx).trim();
          var rawVal = cleanLine.substring(splitIdx + 1).trim();
          
          var key = rawKey.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
          var val = rawVal.replace(/^[\*\-_]+/, "").replace(/[\*\-_]+$/, "").trim();
          
          if (val === "") {
            var bulletPoints = [];
            var nextIdx = i + 1;
            while (nextIdx < lines.length) {
              var rawNextLine = lines[nextIdx];
              var nextLine = rawNextLine.trim();
              
              if (nextLine === "") {
                nextIdx++;
                continue;
              }
              
              if (rawNextLine.startsWith("- ")) {
                 break;
              }
              
              if (nextLine.startsWith("- ") || nextLine.startsWith("* ")) {
                  var pointText = nextLine.replace(/^[\*\-\s]+/, "").trim();
                  bulletPoints.push("• " + pointText);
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
