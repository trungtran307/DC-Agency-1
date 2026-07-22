/**
 * Google Apps Script - NHẬP VÀ ĐỊNH DẠNG BẢNG PHÂN TÍCH SWOT
 * Dành riêng cho Client: CÔNG TY CỔ PHẦN CHỐNG SÉT HP
 */

var rawSwotMarkdown = `
# 📊 PHÂN TÍCH SWOT & GIẢI PHÁP MARKETING
**Khách hàng:** Công ty Cổ phần Chống sét HP (Chị Dung)
**Fanpage:** [Thi công chống sét Hải Phòng](https://www.facebook.com/thicongchongsethaiphong)
**Website:** chongsethaiphong.com

---

## I. PHÂN TÍCH SWOT (ĐIỂM MẠNH - ĐIỂM YẾU - CƠ HỘI - THÁCH THỨC)

### 1. Phân tích Vị trí địa lý & Tiềm năng tại Hải Phòng
*   **S (Strengths - Điểm mạnh):**
    *   Sở hữu kho bãi lớn tại 185 Nguyễn Văn Hới, Thành Tô, Hải An, HP. Sẵn sàng cung cấp số lượng lớn vật tư ngay lập tức mà không phải chờ đợi vận chuyển từ Hà Nội hay TP.HCM.
    *   Là đại lý cấp 1 nhập khẩu trực tiếp => Giá cả cực kỳ cạnh tranh cho khách sỉ/thợ thầu.
    *   Anh Phái (chồng chị Dung) trực tiếp chỉ đạo thi công, có tư duy "người thật việc thật", đội ngũ thợ lành nghề, am hiểu địa bàn Hải Phòng.
*   **W (Weaknesses - Điểm yếu):**
    *   Chưa tận dụng triệt để lợi thế kho bãi để làm marketing. Khách hàng ở các quận huyện xa hoặc tỉnh lân cận chưa biết đến quy mô thực sự của công ty.
*   **O (Opportunities - Cơ hội):**
    *   Hải Phòng là thành phố công nghiệp trọng điểm (Đình Vũ, Tràng Duệ, VSIP...), nhu cầu lắp đặt hệ thống chống sét cho nhà xưởng, trạm biến áp, và các khu biệt thự cao cấp (Vinhomes) là cực kỳ lớn.
    *   Có thể mở rộng tệp khách hàng thầu phụ từ các tỉnh lân cận (Quảng Ninh, Thái Bình, Nam Định) sang lấy vật tư.
*   **T (Threats - Thách thức):**
    *   Các đội thợ "vườn", thợ cỏ làm chui với giá phá đáy, sử dụng vật tư kém chất lượng làm nhiễu loạn thị trường.

### 2. Phân tích Hiện trạng Fanpage & Website
*   **S (Strengths - Điểm mạnh):**
    *   **Website:** Đang có lợi thế cực lớn khi Top 1 tìm kiếm Google với từ khóa "chống sét Hải Phòng". Đây là mỏ vàng tạo Lead miễn phí chưa được khai thác hết.
*   **W (Weaknesses - Điểm yếu):**
    *   **Fanpage:** Đã ngừng hoạt động (chết tương tác) từ năm 2024. Bỏ lỡ hoàn toàn tệp khách hàng tiếp cận qua mạng xã hội và Reels/Video ngắn.
    *   **Website:** Giao diện đã cũ, chủ yếu giới thiệu thi công, thiếu hẳn module Cửa hàng số (E-commerce) để khách hàng tra cứu thông số vật tư và đặt mua lẻ/buôn.
*   **O (Opportunities - Cơ hội):**
    *   Tái sinh Fanpage bằng nguồn tài nguyên Video/Flycam thực tế khổng lồ từ các công trình mà anh Phái trực tiếp chỉ đạo (không mất thêm chi phí sản xuất video).
    *   Biến Website thành "Catalogue Online" khổng lồ mà đối thủ chưa làm được.
*   **T (Threats - Thách thức):**
    *   Thuật toán Facebook thay đổi liên tục, nếu lập Fanpage mới sẽ mất thời gian "nuôi" ban đầu.

---

## II. PHÂN TÍCH ĐỐI THỦ CẠNH TRANH TRỰC TIẾP
*Dựa trên dữ liệu thị trường Hải Phòng & Toàn quốc:*

1.  **Chống sét Toàn Cầu:**
    *   *Mạnh:* Làm Marketing cực tốt, phủ sóng TikTok, Reels, YouTube bằng các video review và bóc phốt vật tư giả.
    *   *Yếu:* Chủ yếu đánh mạnh vào cảm xúc khách B2C, giá thành thi công cao.
2.  **Chống sét Thành Đạt / Khánh Linh / PCCC ANO:**
    *   *Mạnh:* Hoạt động lâu năm, có tệp khách quen.
    *   *Yếu:* Marketing nghèo nàn, website chưa chuẩn SEO, Fanpage chủ yếu đăng ảnh tĩnh nhàm chán, thiếu tính tương tác chân thực.

**=> Kết luận:** Đối thủ chưa có ai tối ưu xuất sắc mô hình "Kho vật tư tại chỗ + Content thực chiến thi công + Bán sỉ E-commerce" tại Hải Phòng. Đây là khoảng trống thị trường tuyệt vời cho Chống Sét HP.

---

## III. GIẢI PHÁP MARKETING TỪ ĐẤT CẢNG AGENCY
*Cách chúng tôi biến điểm yếu thành điểm mạnh và giải quyết triệt để nỗi đau "Thu hồi dòng tiền chậm" của khách hàng.*

### Giải pháp 1: Khắc phục điểm yếu Fanpage bằng "Content Thực Chiến"
*   **Vấn đề:** Fanpage đóng băng, thiếu hình ảnh tin cậy.
*   **Giải pháp của Đất Cảng:** Không cần vẽ vời kịch bản diễn viên tốn kém. Tận dụng 100% hình ảnh/video thô (Flycam, quay điện thoại) từ công trường của anh Phái. Agency sẽ chịu trách nhiệm Edit kỹ xảo, lồng tiếng, viết Cap chuẩn SEO và điều phối lịch đăng 30 bài/tháng.
*   *Kết quả:* Tạo ra một Fanpage "Người thật việc thật" đầy uy tín, đánh bay sự nghi ngờ của khách hàng B2C trước những toán thợ lừa đảo.

### Giải pháp 2: Biến Website Top 1 thành Cỗ máy chốt Sale B2B
*   **Vấn đề:** Web top 1 nhưng không bán được vật tư, dòng tiền thi công chậm.
*   **Giải pháp của Đất Cảng:** 
    *   **Giữ nguyên SEO:** Tuyệt đối không đập đi xây lại.
    *   **Nâng cấp UI/UX:** Cấy thêm module "Cửa hàng Vật Tư" vào website. Trưng bày rõ ràng kim thu sét (Liva, Bakiral, Ingesco...), cọc đồng, hóa chất.
    *   **Mở kênh Shopee:** Tạo gian hàng bán các thiết bị cắt lọc sét nhỏ lẻ cho thợ điện dân dụng.
*   *Kết quả:* Thợ thầu B2B vào website xem là có thể bốc máy gọi nhập hàng ngay => Tạo ra Dòng tiền mặt (Cash flow) liên tục mỗi ngày.

### Giải pháp 3: Tối ưu chi phí Quảng cáo (Performance Ads)
*   **Vấn đề:** Khách hàng không muốn đốt tiền chạy quảng cáo thương hiệu sáo rỗng.
*   **Giải pháp của Đất Cảng:** Với ngân sách 20 triệu/tháng, Agency sẽ trích 5 triệu/tháng đầu tiên để chạy **Search Ads (Google)** đánh thẳng vào từ khóa mua bán vật tư, và **Message Ads (Facebook)** dùng chính video thi công để kéo Inbox thực. Đo lường tỷ lệ ra Lead chi tiết sau 3 tháng.
`;

function createSwotSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!rawSwotMarkdown || rawSwotMarkdown.trim().indexOf("# ") === -1) {
    SpreadsheetApp.getUi().alert("Lỗi: Không tìm thấy Markdown!");
    return;
  }
  
  var swotData = parseSwotMarkdown(rawSwotMarkdown);
  var sheetName = "PHÂN TÍCH SWOT - " + swotData.clientName;
  var counter = 1;
  var baseName = sheetName;
  
  var sheet = ss.getSheetByName(sheetName);
  while (sheet) {
    sheetName = baseName + " (" + counter + ")";
    sheet = ss.getSheetByName(sheetName);
    counter++;
  }
  sheet = ss.insertSheet(sheetName);
  
  var wholeSheet = sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
  wholeSheet.setFontFamily("Arial");
  
  // Tiêu đề
  sheet.getRange("A1:C1").merge();
  var titleCell = sheet.getRange("A1");
  titleCell.setValue("PHÂN TÍCH SWOT & GIẢI PHÁP - " + swotData.clientName.toUpperCase());
  titleCell.setBackground("#b45309"); // Amber Tone
  titleCell.setFontColor("#fffbeb");
  titleCell.setFontSize(14);
  titleCell.setFontWeight("bold");
  titleCell.setHorizontalAlignment("center");
  titleCell.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 60);
  
  // Thông tin cơ bản
  sheet.getRange("A3:C3").merge().setValue("THÔNG TIN CƠ BẢN").setBackground("#d97706").setFontColor("#ffffff").setFontWeight("bold");
  sheet.getRange("A4").setValue("Website:").setFontWeight("bold");
  sheet.getRange("B4:C4").merge().setValue(swotData.website);
  sheet.getRange("A5").setValue("Fanpage:").setFontWeight("bold");
  
  var fbCell = sheet.getRange("B5:C5").merge();
  if (swotData.fanpageUrl) {
    var rtv = SpreadsheetApp.newRichTextValue()
      .setText(swotData.fanpageName)
      .setLinkUrl(swotData.fanpageUrl)
      .build();
    fbCell.setRichTextValue(rtv);
  } else {
    fbCell.setValue(swotData.fanpageName);
  }
  
  var dataRowIdx = 7;
  
  // Phần Nội dung
  for (var i = 0; i < swotData.sections.length; i++) {
    var sec = swotData.sections[i];
    
    // In Tên Section
    sheet.getRange(dataRowIdx, 1, 1, 3).merge().setValue(sec.title).setBackground("#f59e0b").setFontColor("#ffffff").setFontWeight("bold").setFontSize(11);
    dataRowIdx++;
    
    for (var j = 0; j < sec.items.length; j++) {
      var item = sec.items[j];
      
      if (item.subTitle) {
          sheet.getRange(dataRowIdx, 1, 1, 3).merge().setValue("  " + item.subTitle).setBackground("#fef3c7").setFontColor("#92400e").setFontWeight("bold");
          dataRowIdx++;
      }
      
      sheet.getRange(dataRowIdx, 1).setValue(item.title).setFontWeight("bold").setFontColor("#92400e").setWrap(true);
      var contentCell = sheet.getRange(dataRowIdx, 2, 1, 2).merge();
      contentCell.setValue(item.content).setWrap(true).setVerticalAlignment("top");
      dataRowIdx++;
    }
    dataRowIdx++;
  }
  
  sheet.setColumnWidth(1, 300);
  sheet.setColumnWidth(2, 300);
  sheet.setColumnWidth(3, 400);
  
  var dataRange = sheet.getRange(3, 1, dataRowIdx - 3, 3);
  dataRange.setBorder(true, true, true, true, true, true, "#fde68a", SpreadsheetApp.BorderStyle.SOLID);
  
  SpreadsheetApp.flush();
}

function parseSwotMarkdown(mdText) {
  var lines = mdText.split(/\r?\n/);
  var clientName = "KHÁCH HÀNG";
  var website = "";
  var fanpageName = "";
  var fanpageUrl = "";
  var sections = [];
  var currentSection = null;
  var currentSubTitle = "";
  var currentItem = null;
  
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    
    if (line.indexOf("**Khách hàng:**") !== -1) clientName = line.replace(/.*?\*\*/, "").trim();
    else if (line.indexOf("**Website:**") !== -1) website = line.replace(/.*?\*\*/, "").trim();
    else if (line.indexOf("**Fanpage:**") !== -1) {
       var fbStr = line.replace(/.*?\*\*/, "").trim();
       var match = fbStr.match(/\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/i);
       if (match) {
          fanpageName = match[1];
          fanpageUrl = match[2];
       } else {
          fanpageName = fbStr;
       }
    }
    
    else if (line.startsWith("## ")) {
      if (currentItem && currentSection) currentSection.items.push(currentItem);
      if (currentSection) sections.push(currentSection);
      
      currentSection = {
        title: line.replace("## ", "").trim(),
        items: []
      };
      currentItem = null;
      currentSubTitle = "";
    }
    
    else if (line.startsWith("### ")) {
      if (currentItem && currentSection) currentSection.items.push(currentItem);
      currentSubTitle = line.replace("### ", "").trim();
      currentItem = null;
    }
    
    else if (/^\*\s+\*\*(.*?)\*\*(.*)/.test(line)) {
      if (currentItem && currentSection) currentSection.items.push(currentItem);
      var match = line.match(/^\*\s+\*\*(.*?)\*\*(.*)/);
      currentItem = {
         subTitle: currentSubTitle,
         title: match[1].replace(/:$/, "").trim(),
         content: match[2].trim()
      };
      currentSubTitle = ""; // Clear so it only shows once
    }
    else if (/^\d+\.\s+\*\*(.*?)\*\*(.*)/.test(line)) {
      if (currentItem && currentSection) currentSection.items.push(currentItem);
      var match = line.match(/^\d+\.\s+\*\*(.*?)\*\*(.*)/);
      currentItem = {
         subTitle: currentSubTitle,
         title: match[1].replace(/:$/, "").trim(),
         content: match[2].trim()
      };
      currentSubTitle = "";
    }
    else if (line.startsWith("*   *") || line.startsWith("* ")) {
        if (currentItem) {
            currentItem.content += (currentItem.content ? "\n" : "") + "- " + line.replace(/^[\*\s]+/, "").trim();
        }
    }
    else if (currentItem) {
        currentItem.content += (currentItem.content ? "\n" : "") + line.replace(/^[\*\-\s]+/, "").trim();
    }
    else if (currentSection && !line.startsWith("---")) {
         currentSection.items.push({
           subTitle: currentSubTitle,
           title: "Chi tiết",
           content: line.replace(/\*\*/g, "")
         });
         currentSubTitle = "";
    }
  }
  
  if (currentItem && currentSection) {
      currentSection.items.push(currentItem);
  }
  if (currentSection) sections.push(currentSection);
  
  return {
    clientName: clientName,
    website: website,
    fanpageName: fanpageName,
    fanpageUrl: fanpageUrl,
    sections: sections
  };
}
