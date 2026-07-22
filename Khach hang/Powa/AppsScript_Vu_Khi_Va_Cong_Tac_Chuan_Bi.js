/**
 * Google Apps Script - DANH SÁCH CÔNG TÁC & VŨ KHÍ CHUẨN BỊ CHIẾN DỊCH POWA
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createVuKhiSheet`.
 */

var rawContentMarkdown = `
# DANH SÁCH CÔNG TÁC & VŨ KHÍ CHUẨN BỊ CHIẾN DỊCH POWA

Để đảm bảo tốc độ đánh chiếm 1000 điểm trạm sạc trong 1 tháng, cả hai mặt trận Marketing (Không chiến) và Sale thị trường (Bộ binh) cần được trang bị đầy đủ các "Vũ khí" sau đây trước giờ G.

---

## 1. MARKETING & TRUYỀN THÔNG (VŨ KHÍ KHÔNG CHIẾN)

### 1.1 Nền tảng Digital & Chuyển đổi (Digital Assets)
- Zalo OA (CSKH Tự Động): Thiết lập Zalo OA tích hợp kịch bản Chatbot (Quy trình thuê pin, Báo lỗi, Xử lý hoàn cọc). Đảm bảo khách nhắn lúc 2h sáng vẫn có phản hồi ngay.
- Landing Page (B2B Pitching): Trang đích dành riêng cho Đối tác Chủ quán. Trình bày rõ mô hình "Zero-Cost", tỷ lệ chia sẻ doanh thu, kèm Form đăng ký lắp đặt tự động (Lead đổ thẳng về Sale).
- Fanpage & Tiktok Channel: Tối ưu chuẩn SEO. Đăng sẵn các bài viết/video nền tảng: Hướng dẫn sử dụng, Giới thiệu công nghệ an toàn, Chính sách CSKH.

### 1.2 Ấn phẩm Điểm bán (POSM & Creative)
- POSM Bắt Mắt: Bộ ấn phẩm tại điểm: Sticker dán mặt bàn (Có QR Code & Lời kêu gọi "Sập nguồn? Quét ngay!"), Standee mini để bàn thu ngân, Wobbler kẹp menu.
- Bộ Ảnh & Video Mẫu (Media Kit): Hình ảnh chụp studio cỗ máy Powa sang chảnh, Video "Hướng dẫn thuê pin 10 giây", Video "Giải phẫu công nghệ an toàn chống cháy nổ".
- Kịch bản Seeding/Teasing: Chuẩn bị sẵn 5-7 bài viết PR ẩn danh, nội dung thả thính/tò mò để đăng lên các Group Ẩm thực & Nightlife Hải Phòng.

### 1.3 Kho đạn Gamification & Khuyến mãi
- Setup Quà Tặng (Vòng quay Dopamine): Nhập lên hệ thống ít nhất 5000 Voucher (Giảm giá trà sữa F&B, mã giảm giá Grab/Be). Tỷ lệ trúng 100% trong tuần đầu ra mắt.
- Ngân sách Ads: Phân bổ ngân sách chạy quảng cáo định vị bán kính (Radius Targeting) quanh các tụ điểm đã được Sale chốt xong.

## 2. SALE THỊ TRƯỜNG B2B (VŨ KHÍ BỘ BINH)

### 2.1 Tài liệu & Kịch bản Chốt Sale (Sale Kit)
- Kịch bản Pitching "Thần Chú": Văn bản hóa và rèn luyện đội Sale nói trôi chảy kịch bản "5 Không - 5 Được" trong dưới 3 phút. Nhấn mạnh vào lợi ích (Tiền).
- Kịch bản Xử lý Từ chối (FAQ): Bộ câu trả lời mẫu cho các tình huống khó: "Quán chật không có chỗ để", "Khách lấy mất pin ai đền", "Dùng ít lắm không cần thiết đâu".
- Pháp lý & Bàn giao: Hợp đồng hợp tác (mẫu in sẵn, tinh gọn, ít rườm rà chữ nghĩa), Biên bản bàn giao thiết bị, Tài liệu cam kết tỷ lệ chia sẻ doanh thu và quy trình thanh toán minh bạch.
- Bộ Sale Kit Toàn Diện: Bộ tài liệu in ấn chất lượng cao trang bị cho Sale để giới thiệu sản phẩm, giới thiệu hệ sinh thái, và biểu đồ hóa lợi ích mang lại cho đối tác.

### 2.2 Công cụ Hỗ trợ Tác chiến (Sale Tools)
- Thiết Bị Demo Thực Tế: Mỗi Sale luôn mang theo 1 trạm sạc Powa thật (đã cắm sạc đầy pin). Tới quán là cắm điện, demo trực tiếp sự "mượt mà, nhạy bén" khi quét mã nhả pin cho chủ quán xem ngay tại chỗ.
- Định Vị Chuyên Nghiệp: Đồng phục nhận diện thương hiệu Powa (Tạo sự uy tín, tránh bị nhầm là lừa đảo), Thẻ nhân viên, Danh thiếp có in mã QR link đến trang Landing Page B2B.

## 3. KỸ THUẬT & VẬN HÀNH (HẬU PHƯƠNG VỮNG CHẮC)

### 3.1 Quản lý Thiết bị (Hardware QC)
- Quy trình Xuất Kho: Đội kỹ thuật phải test kỹ 100% các máy trước khi giao cho Sale: Sạc đầy pin, kiểm tra 3 đầu cáp (Lightning, Type-C, Micro), test độ nhạy lẫy nhả pin. Tuyệt đối không để máy lỗi ra thị trường làm mất uy tín.
- Đội Ngũ Phản Ứng Nhanh: Đội ngũ kỹ thuật túc trực, sẵn sàng tác chiến 24/7 để bảo trì, đổi trả máy lỗi, và giải quyết các sự cố phần cứng tức thời tại điểm bán nhằm đảm bảo trải nghiệm không đứt đoạn.

### 3.2 Hệ thống Phần mềm (Software)
- Bản đồ Real-time: Đảm bảo chức năng định vị hiển thị trạm sạc hoạt động mượt mà. Update trạng thái (còn máy/hết máy/còn khe trống) chính xác.
- Quy trình Hoàn Cọc (Hoàn tiền rủi ro): Đảm bảo hệ thống tự động hoàn tiền 100% (Refund) cực nhanh khi giao dịch bị lỗi để dập tắt nỗi sợ "bị lừa 300k" của người dùng.
`;

function createVuKhiSheet() {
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
  
  var baseName = "Danh Sách Chuẩn Bị Vũ Khí";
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
  titleCell.setValue("BẢNG LIỆT KÊ CÔNG TÁC & VŨ KHÍ CHUẨN BỊ - POWA SHARING");
  titleCell.setBackground("#0f172a"); // Xanh đen Slate 900
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Phân khu / Mặt trận", "Hạng mục Vũ khí", "Diễn giải Cụ thể & Ứng dụng"];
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
  var brandName = "Vu Khi Chuan Bi";
  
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
