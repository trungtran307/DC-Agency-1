/**
 * Google Apps Script - BẢNG KẾ HOẠCH MARKETING CHI TIẾT
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createMarketingReportSheet`.
 */

var rawMarketingMarkdown = `
# KẾ HOẠCH MARKETING CHI TIẾT - POWA SHARING (HẢI PHÒNG)

Bản đồ thực thi chiến lược truyền thông nhằm phủ sóng thương hiệu Powa tại thị trường Hải Phòng trong thời gian ngắn nhất (Mục tiêu ra mắt: Giữa tháng 7).

---

## 1. GIAI ĐOẠN 1 - PRE-LAUNCH: XÂY DỰNG NHẬN DIỆN & B2B PITCHING (1 Tuần Trước Ra Mắt)
- Chiến lược B2B (Điểm chạm vật lý):
  - Đội ngũ Sales rải quân khắp các tuyến phố (Văn Cao, Lạch Tray, Lê Chân) để đàm phán đặt máy với thông điệp "Zero-Cost".
  - Trang bị "Vũ khí" tại điểm - Ngay khi đặt máy thành công, cắm luôn Standee Mini, Wobbler, và Decal dán bàn với tone màu nhận diện nổi bật để đập vào mắt khách hàng.
- Chiến lược Digital (Gây tò mò):
  - Nhá hàng trên MXH - Lên các bài PR "thả thính" trên các Group cộng đồng lớn tại Hải Phòng (Hải Phòng, Ẩm thực Hải Phòng) về một "Vật thể lạ" sắp xuất hiện giúp cứu cánh khách du lịch Foodtour, dân sành ăn, giới trẻ đi cafe chạy deadline và cả dân quẩy đêm.
  - Xây dựng Base - Setup hoàn chỉnh hệ thống Zalo OA (để CSKH) và Fanpage chính thức của Powa.

## 2. GIAI ĐOẠN 2 - BÙNG NỔ (LAUNCHING): GIÁO DỤC THỊ TRƯỜNG & GAMIFICATION (Tháng Đầu Tiên)
- Chiến dịch "Foodtour Không Đứt Đoạn" - Phủ sóng nhận diện qua các video review ẩm thực ngắn:
  - Booking KOL/KOC TikToker - Thuê khoảng 5-10 Micro-Influencer mảng ẩm thực/đời sống. Nội dung: Đang quay Tóp Tóp review đồ ăn thì sập nguồn -> Thấy trạm Powa -> Thuê trong 10 giây -> Tiếp tục cuộc vui. Tác động dự kiến: Tăng độ nhận diện cực mạnh, tạo làn sóng viral, kết hợp với Gamification để tạo trend "dùng thử Powa".
  - Lan tỏa chính sách - Đẩy mạnh thông điệp "Miễn phí 5 phút đầu" trong tất cả các Video để triệt tiêu sự đề phòng của khách hàng.
- Kích hoạt Gamification "Quét Mã Nhận Quà":
  - Hiệu ứng Wow - Khi khách hàng nạp cọc 300k thành công, màn hình điện thoại (Web/App) sẽ ngay lập tức bật ra Vòng quay may mắn.
  - Quà tặng thiết thực - Tặng ngay 1 giờ sạc miễn phí, mã giảm giá Grab/Xanh SM, hoặc Voucher giảm giá trực tiếp tại quán nhậu/cafe mà khách đang ngồi (Kết hợp Cross-Marketing với chủ quán).
- Phủ sóng Mạng xã hội:
  - Targeted Ads - Chạy Ads Facebook nhắm mục tiêu bán kính 2km quanh các khu vực trọng điểm (tuyến phố ẩm thực, khu cafe check-in, ga tàu, tụ điểm giải trí ban đêm) tại Hải Phòng.

## 3. GIAI ĐOẠN 3 - DUY TRÌ & XÂY DỰNG THÓI QUEN (SUSTAIN) (Các Tháng Tiếp Theo)
- Hoạt động CSKH "Thần Tốc" làm cốt lõi:
  - Xử lý khủng hoảng - Xử lý các ca khiếu nại (hoàn tiền, lỗi máy) trên Zalo OA dưới 5 phút. Sau đó, biến chính những Feedback xử lý nhanh nhạy này thành bài đăng "Khoe sự uy tín" trên Fanpage.
  - Chăm sóc tự động - Nhắn tin Zalo ZNS khi khách kết thúc thuê pin: Gửi lời cảm ơn kèm mã giảm giá 10% và kích hoạt chiến dịch nối dài dạng Gamification (tích điểm đổi quà, săn huy hiệu) để End User liên tục có động lực tái sử dụng.
- Chiến dịch "Combo Ngày Dài":
  - Nhắm mục tiêu Du khách - Đẩy mạnh truyền thông gói Thuê ngày (50k/ngày) dành riêng cho tệp khách du lịch lưu trú dài ngày vào dịp cuối tuần. Đặt Standee giới thiệu gói này tại các Ga tàu, Bến xe, Sảnh Khách sạn.
- Đồng hành cùng Event/Lễ hội địa phương:
  - Tài trợ sự kiện - Cung cấp (Sponsor) các trạm sạc lưu động công suất lớn tại các sự kiện âm nhạc, hội chợ cuối tuần tại AEON Mall Hải Phòng hoặc Quảng trường Nhà hát Lớn.

## 4. NGÂN SÁCH VÀ ĐO LƯỜNG (KPIs)
- Chỉ số Vận hành (Operations KPI):
  - Tỷ lệ máy online (Active) - Đảm bảo máy luôn có điện và kết nối mạng.
  - Cân bằng kho pin - Số trạm sạc rỗng (Cần bổ sung pin) và Số trạm sạc đầy (Cần rút pin chuyển đi).
- Chỉ số Người dùng (User KPI):
  - Tăng trưởng - Số lượng người dùng mới (New Users) mỗi ngày.
  - Phễu chuyển đổi - Tỷ lệ Drop-off (Khách quét QR nhưng không nạp cọc 300k).
  - Tỷ lệ giữ chân - Tần suất thuê lại (Retention Rate).
- Phân bổ ngân sách dự kiến:
  - 40% cho Điểm chạm vật lý - Sản xuất vật phẩm tại điểm bán (POSM, Standee, Decal).
  - 35% cho Digital Marketing - Booking KOC TikTok, Chạy Ads Local.
  - 15% cho Gamification - Hệ thống quà tặng, Voucher, Mã giảm giá.
  - 10% cho Quỹ dự phòng - Xử lý rủi ro (Hoàn tiền lỗi, đền bù).
`;

function createMarketingReportSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawMarketingMarkdown || rawMarketingMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy dữ liệu Markdown hợp lệ!");
    return;
  }
  
  var briefData = parseBriefMarkdown(rawMarketingMarkdown);
  var items = briefData.items;
  
  if (items.length === 0) {
    SpreadsheetApp.getUi().alert("Lỗi: Không phân tích được thông tin nào hợp lệ!");
    return;
  }
  
  var baseName = "Kế Hoạch Marketing";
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
  titleCell.setValue("KẾ HOẠCH MARKETING CHI TIẾT - DỰ ÁN POWA SHARING");
  titleCell.setBackground("#0f172a"); // Xanh đen (Slate 900)
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Giai Đoạn / Hạng Mục", "Hành Động Cốt Lõi", "Diễn Giải Chi Tiết Kế Hoạch"];
  var headerRange = sheet.getRange("A3:C3");
  headerRange.setValues([headers]);
  headerRange.setBackground("#1e293b"); // Xanh Slate 800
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
      rowRange.setBackground("#334155"); // Xanh Slate 700
      rowRange.setFontColor("#f1f5f9");
      rowRange.setFontWeight("bold");
      rowRange.setFontSize(11);
      rowRange.setHorizontalAlignment("left");
      sheet.setRowHeight(r, 28);
    } 
    else if (style.type === "SUBSECTION") {
      rowRange.merge();
      rowRange.setBackground("#e2e8f0");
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
        rowRange.setBackground("#f8fafc"); // Xanh Slate 50 (rất nhạt)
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
  var brandName = "Kế Hoạch Marketing";
  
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
