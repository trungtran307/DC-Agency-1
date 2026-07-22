/**
 * Google Apps Script - CHIẾN LƯỢC CONTENT PILLAR & ANGLE
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createContentPillarSheet`.
 */

var rawContentMarkdown = `
# CHIẾN LƯỢC CONTENT PILLAR & ANGLE

Chiến lược nội dung được phân tách rõ ràng thành 2 nhóm đối tượng mục tiêu: Nhóm End User (Người dùng cuối) và Nhóm B2B (Đối tác chủ quán F&B).

---

## NHÓM 1: END USER (NGƯỜI DÙNG CUỐI & KHÁCH DU LỊCH)

### 1. PILLAR 1: EDUCATE - GIÁO DỤC NHẬN DIỆN & GIẢI QUYẾT NỖI ĐAU
- Angle 1 - Nỗi Đau Sập Nguồn (Drama/Hài Hước):
  - Khai thác các tình huống dở khóc dở cười - Đang quay video review ẩm thực thì sập nguồn; Đến lúc quét mã QR thanh toán thì đen màn hình; Đang cãi nhau với người yêu thì tắt ngúm.
  - Thông điệp - Powa: Vị cứu tinh xuất hiện đúng lúc bạn tuyệt vọng nhất.
- Angle 2 - Trải Nghiệm "Thần Tốc 10 Giây" (How-to/Hướng dẫn):
  - Nhấn mạnh sự tiện lợi - Hướng dẫn thuê pin mượt mà chỉ với 1 thao tác quét mã Camera/Zalo, KHÔNG bắt ép tải App rườm rà.
  - Thông điệp - Nhanh gọn nhẹ. Lấy pin ra dễ như lấy một viên kẹo.
- Angle 3 - Giải Phẫu Cỗ Máy Powa (Tech/Unbox):
  - Phô diễn công nghệ - Review cận cảnh viên pin: Sạc siêu nhanh, tích hợp sẵn 3 đầu cáp (Lightning, Type-C, Micro), chống cháy nổ tuyệt đối, không gây chai pin.
  - Thông điệp - Nhỏ nhưng có võ, sạc bao phê bao an toàn.

### 2. PILLAR 2: TRUST - XÂY DỰNG NIỀM TIN
- Angle 1 - Zero-Risk "Trải Nghiệm Không Rủi Ro" (Cam kết/Bảo chứng):
  - Đánh thẳng vào nỗi sợ mất cọc 300k - Khoe quy trình hoàn tiền tự động siêu tốc dưới 5 phút, show hình ảnh chụp màn hình tin nhắn CSKH Zalo OA hỗ trợ khách hàng lúc 2h sáng.
  - Thông điệp - Cọc 300k chỉ là thủ tục, tiền của bạn luôn an toàn với Powa.
- Angle 2 - Social Proof "Bảo Chứng Thương Hiệu" (Review/Check-in):
  - Khoe danh sách Đối tác Khủng - "Điểm danh" hàng loạt chuỗi F&B lớn, nhà hàng, quán nhậu sầm uất tại Hải Phòng đã tin tưởng lắp đặt Powa.
  - Thông điệp - Nơi nào tụ tập đông người, nơi đó có Powa.
- Angle 3 - Tiếng Nói Khách Hàng (Street Interview/Testimonial):
  - Người thật việc thật - Quay các đoạn phỏng vấn ngắn người dùng trên phố (hoặc trước quán Pub) về cảm giác "thoát nạn" nhờ có Powa cứu cánh.
  - Thông điệp - Hàng ngàn dân chơi Hải Phòng đã kiểm chứng.

### 3. PILLAR 3: LIFESTYLE & GAMIFICATION - LỐI SỐNG & TRẢI NGHIỆM
- Angle 1 - Sạc Pin Sinh Dopamine (Mini-game/Phần thưởng):
  - Khai thác cơ chế Vòng quay may mắn - Truyền thông việc nạp cọc thuê pin xong được trúng ngay Voucher F&B, giảm giá Grab. Trúng 1 ly trà sữa lấn át hoàn toàn rào cản cọc 300k.
  - Thông điệp - Sạc đầy năng lượng, nhận đầy lộc lá.
- Angle 2 - Powa x Foodtour (Lối sống/Du lịch):
  - Gắn liền Powa với văn hóa Foodtour Hải Phòng - Hình ảnh giới trẻ cầm sạc Powa la cà ăn sập các ngõ ngách, check-in từ sáng đến chiều mà không lo gián đoạn.
  - Thông điệp - Foodtour không đứt đoạn, lưu giữ mọi khoảnh khắc.
- Angle 3 - Nightlife "Never Sleep" (Tiệc tùng/Giải trí):
  - Biểu tượng của dân quẩy đêm - Định vị Powa như một "phụ kiện" không thể thiếu khi đi Bar, Pub, Club. Không bao giờ phải về giữa chừng chỉ vì mất liên lạc.
  - Thông điệp - Sạc đầy pin, quẩy tung đêm nay.

## NHÓM 2: B2B (ĐỐI TÁC CHỦ QUÁN F&B)

### 4. PILLAR 4: BUSINESS VALUE - GIÁ TRỊ KINH TẾ & VẬN HÀNH
- Angle 1 - Thần Chú "5 Không - 5 Được" (Lợi ích kinh tế):
  - Phân tích bài toán kinh doanh - Nhấn mạnh mô hình Zero-Cost, chủ quán KHÔNG mất một đồng chi phí đầu tư nào nhưng lại ĐƯỢC chia sẻ doanh thu tự động.
  - Thông điệp - Lắp Powa: Quán hút khách hơn, chủ có thêm thu nhập thụ động.
- Angle 2 - Xóa Bỏ Nỗi Đau Vận Hành (SOP F&B):
  - Đánh vào sự phiền toái - Video đóng vai nhân viên than vãn việc sạc hộ khách: sợ cắm nhầm máy, sợ rơi vỡ, sợ cháy nổ đền tiền oan. Đưa Powa vào làm giải pháp cứu rỗi.
  - Thông điệp - Rảnh tay phục vụ, triệt tiêu hoàn toàn rủi ro đền bù cho chủ quán.
- Angle 3 - Thỏi Nam Châm Hút Khách (Up-sell/Traffic):
  - Khai thác tính năng kéo khách - Phân tích việc khách hàng sẵn sàng ngồi lại quán lâu hơn để sạc pin (kéo theo gọi thêm đồ uống/thức ăn), đồng thời thu hút tệp khách mới tìm đến quán thông qua bản đồ trạm sạc Powa.
  - Thông điệp - Thêm một tiện ích nhỏ, mở ra nguồn khách to.

### 5. PILLAR 5: CASE STUDY & PROOF - BẢO CHỨNG THÀNH CÔNG
- Angle 1 - Phỏng Vấn Chủ Quán (Testimonial):
  - Câu chuyện người thật việc thật - Chủ quán nhậu/cafe chia sẻ sự hài lòng: Nhân viên nhàn hơn hẳn, khách hàng khen quán có dịch vụ chu đáo, cuối tháng nhận thêm tiền chia sẻ doanh thu đều đặn.
  - Thông điệp - Sự lựa chọn thông minh của các ông chủ F&B.
- Angle 2 - Before & After (Trước và Sau khi có Powa):
  - Đập tan sự lộn xộn - Hình ảnh so sánh cảnh quán xá TRƯỚC (ổ cắm chằng chịt, dây dợ lộn xộn nguy hiểm) và SAU (trạm Powa nhỏ gọn, phát sáng sang trọng trên quầy thu ngân).
  - Thông điệp - Nâng tầm đẳng cấp và sự chuyên nghiệp cho không gian quán.
- Angle 3 - Cập Nhật Điểm Lắp Mới (FOMO Deployment):
  - Tạo hiệu ứng sợ bỏ lỡ (FOMO) - Liên tục cập nhật hình ảnh/video các mẻ máy Powa được "xuất chuồng" và lắp đặt thành công tại các quán hot ở Hải Phòng.
  - Thông điệp - Đối thủ của bạn đã lắp, bạn còn chần chừ gì?
`;

function createContentPillarSheet() {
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
  
  var baseName = "Content Pillar & Angle";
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
  titleCell.setValue("CHIẾN LƯỢC CONTENT PILLAR & ANGLE - POWA SHARING");
  titleCell.setBackground("#0f172a"); // Xanh đen Slate 900
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Nhóm & Pillar", "Angle (Góc độ Tiếp cận)", "Diễn Giải Chi Tiết & Thông Điệp"];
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
      rowRange.setBackground("#1e293b"); // Slate 800 cho Section to (Nhóm 1, Nhóm 2)
      rowRange.setFontColor("#f1f5f9");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(12);
      rowRange.setHorizontalAlignment("center");
      sheet.setRowHeight(r, 32);
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#334155"); // Slate 700 cho Pillar
      rowRange.setFontColor("#f8fafc");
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
  var brandName = "Content Pillar";
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    // NHÓM 1, NHÓM 2...
    if (line.startsWith("## ")) {
      currentSection = line.replace("## ", "").trim();
      currentSubSection = "";
      continue;
    }
    
    // PILLAR 1, 2...
    if (line.startsWith("### ")) {
      currentSubSection = line.replace("### ", "").trim();
      continue;
    }
    
    var cleanLine = line.replace(/^[\*\-\s]+/, "").trim();
    if (cleanLine.startsWith("---") || cleanLine === "") continue;
    
    var colonIdx = cleanLine.indexOf("- ");
    if (colonIdx === -1) colonIdx = cleanLine.indexOf(":");
    
    if (colonIdx !== -1) {
      // Vì cú pháp là "- Angle 1 - Tiêu đề:", ta cần chia cẩn thận
      // Tốt nhất nếu có dấu "-" ngăn cách giữa key và value
      var realColon = cleanLine.indexOf(":");
      var splitIdx = -1;
      
      if (realColon !== -1) {
         splitIdx = realColon;
      } else {
         splitIdx = cleanLine.indexOf("- ");
      }

      // Hack cho file này: cắt chuỗi tại dấu ngoặc đơn ")" hoặc dấu hai chấm ":"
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
              
              // Nếu là một gạch đầu dòng mới ở level 0 (không có khoảng trắng đầu dòng), nó là Key tiếp theo -> DỪNG LẠI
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
