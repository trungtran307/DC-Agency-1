/**
 * Google Apps Script - KẾ HOẠCH DỰ KIẾN NHÂN SỰ TRIỂN KHAI CHIẾN DỊCH POWA
 * DỰ ÁN: POWA SHARING
 * 
 * Hướng dẫn:
 * 1. Mở Google Sheets > Tiện ích mở rộng > Apps Script.
 * 2. Xóa sạch code cũ, dán toàn bộ code này vào.
 * 3. Lưu và Chạy hàm `createNhanSuSheet`.
 */

var rawContentMarkdown = `
# KẾ HOẠCH DỰ KIẾN NHÂN SỰ TRIỂN KHAI CHIẾN DỊCH POWA

Khối Kỹ thuật & Vận hành sẽ được tách riêng không tính vào bảng này. Khối Marketing được ấn định cố định. Riêng Khối Kinh doanh (Sale) được thiết kế thành 3 kịch bản: Đạt 1000 điểm trạm sạc sau 1 đến 1.5 tháng.

---

## 1. KHỐI MARKETING & CSKH (ĐỊNH BIÊN CỐ ĐỊNH)
- Bộ phận Truyền thông & Media: 1 Quản lý dự án (Project Manager), 2 Cameraman (Quay phim thực tế tại điểm bán), 2 Video Editor, 2 Content Creator (Viết kịch bản, PR, Seeding), 1 Chuyên viên Digital Marketing (Chạy Ads).
- Vai trò Truyền thông: Tối ưu hóa các chiến dịch truyền thông đa nền tảng (Tiktok/Facebook) nhằm gia tăng mức độ nhận diện thương hiệu, tạo nguồn khách hàng tiềm năng (Leads) hỗ trợ trực tiếp cho lực lượng Sale.
- Bộ phận CSKH: 2 - 3 Nhân sự trực Zalo OA và Fanpage.
- Vai trò CSKH: Túc trực hỗ trợ người dùng cuối thuê pin, giải quyết khiếu nại, hoàn cọc nhanh chóng.

## 2. KỊCH BẢN 1: 10 SALE (RỦI RO: CAO)
- Khối Sale (Kinh doanh): 10 Sale Thị trường + 1 Sale Manager (Kiêm Team Leader).
- Phân bổ Năng suất: Để đạt 1000 điểm/tháng, toàn đội phải đạt ~35-40 điểm/ngày. Tương đương MỖI NHÂN VIÊN phải chốt thành công 3-4 điểm/ngày liên tục không nghỉ.
- Đánh giá Rủi ro (Mức độ CAO): Áp lực KPI trên đầu người lớn. Sale rất dễ bị không hoàn thành chỉ tiêu. Để chạy theo số lượng, Sale có xu hướng cắm máy bừa vào các quán vắng khách (sinh ra điểm chết/điểm ảo), ảnh hưởng đến doanh thu dài hạn.
- Đánh giá Ngân sách (THẤP): Ngân sách lương cứng (Base salary) cho đội Sale thấp nhất. Tối ưu dòng tiền trong ngắn hạn.

## 3. KỊCH BẢN 2: 30 SALE (RỦI RO: TRUNG BÌNH - PHƯƠNG ÁN TỐI ƯU)
- Khối Sale (Kinh doanh): 30 Sale Thị trường + 1 Trưởng phòng Sale + 3 Team Leader (Chia 3 khu vực).
- Phân bổ Năng suất: Để đạt 1000 điểm/tháng, toàn đội phải đạt ~35-40 điểm/ngày. Tương đương MỖI NHÂN VIÊN chỉ cần chốt 1-1.5 điểm/ngày.
- Đánh giá Rủi ro (Mức độ TRUNG BÌNH): KPI nhẹ nhàng, nhân sự có thời gian khảo sát và chọn lọc các quán F&B đông khách (High-traffic). Đội ngũ 3 Leader bám sát thực địa để đôn đốc. Đây là kịch bản khả thi, cân bằng tốt giữa chất lượng điểm lắp và tiến độ chiến dịch.
- Đánh giá Ngân sách (TRUNG BÌNH): Quỹ lương nằm ở ngưỡng an toàn, tương xứng với tốc độ phủ thị trường. Hiệu suất chi phí trên mỗi điểm lắp đặt (CAC) là tối ưu nhất.

## 4. KỊCH BẢN 3: 50 SALE (RỦI RO: THẤP VỀ TIẾN ĐỘ - CAO VỀ QUẢN TRỊ)
- Khối Sale (Kinh doanh): 50 Sale Thị trường + 1 Giám đốc Kinh doanh + 5 Team Leader.
- Phân bổ Năng suất: Toàn đội có thể đẩy 40-50 điểm/ngày. MỖI NHÂN VIÊN cần chốt 0.8 điểm/ngày.
- Đánh giá Rủi ro (Mức độ THẤP/TRUNG BÌNH): Khả năng cao có thể bám sát tiến độ đề ra. Rủi ro trễ tiến độ THẤP. Tuy nhiên rủi ro Quản trị con người lại CAO. Cần bộ máy 5 Leader cực kỳ cứng tay để duy trì kỷ luật và lọc nhân sự liên tục.
- Đánh giá Ngân sách (CAO): Quỹ lương cứng khổng lồ phải chi trả mỗi tháng. Nếu Sale làm việc không hiệu quả hoặc cắm máy ảo, công ty sẽ chịu rủi ro gánh lỗ chi phí nhân sự rất lớn.
`;

function createNhanSuSheet() {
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
  
  var baseName = "Dự Kiến Nhân Sự";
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
  titleCell.setValue("KẾ HOẠCH NHÂN SỰ (3 KỊCH BẢN & ĐÁNH GIÁ NGÂN SÁCH) - POWA SHARING");
  titleCell.setBackground("#0f172a"); // Xanh đen Slate 900
  titleCell.setFontColor("#f8fafc"); 
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  sheet.setRowHeight(2, 15);
  
  var headers = ["Khối / Kịch bản", "Hạng mục Phân tích", "Chi tiết Định biên, Năng suất & Rủi ro"];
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
  var dataRowIdx = 4;
  
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    
    if (item.section !== currentSec) {
      currentSec = item.section;
      data.push([currentSec.toUpperCase(), "", ""]);
      rowStyles.push({ row: dataRowIdx, type: "SECTION" });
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
  sheet.setColumnWidth(2, 280);
  sheet.setColumnWidth(3, 820);
  
  SpreadsheetApp.flush();
  Logger.log("Hoàn tất!");
}

function parseBriefMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var currentSection = "";
  var items = [];
  var brandName = "Du Kien Nhan Su Final";
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    // SECTION
    if (line.startsWith("## ")) {
      currentSection = line.replace("## ", "").trim();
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
