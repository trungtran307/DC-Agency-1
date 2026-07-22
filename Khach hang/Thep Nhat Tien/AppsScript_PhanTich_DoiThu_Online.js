/**
 * HƯỚNG DẪN SỬ DỤNG SCRIPT NÀY TRONG GOOGLE SHEETS
 * 1. Mở file Google Sheets của bạn.
 * 2. Chọn Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Copy toàn bộ đoạn code này và dán đè lên nội dung cũ.
 * 4. Nhấn Lưu (Save) hoặc Ctrl + S.
 * 5. Chọn hàm `taoBangPhanTichDoiThuOnline` ở thanh công cụ phía trên.
 * 6. Nhấn Chạy (Run) để tự động tạo Sheet "Phân Tích Đối Thủ Online".
 */

function taoBangPhanTichDoiThuOnline() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân Tích Đối Thủ Online";
  var sheet = spreadsheet.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  } else {
    sheet.clear();
  }
  
  // Đổ khung dữ liệu text thô (không chứa link)
  var data = [
    ["Tên Đối Thủ", "Định Vị & Tổng Quan", "Kênh Website", "Kênh Facebook", "Sản Phẩm Chủ Lực", "Điểm Yếu (Cơ hội cho Nhật Tiến)"],
    
    [
      "Thép Miền Bắc (NOSCO)", 
      "Đại lý cấp 1 phân phối đa thương hiệu (Hòa Phát, Việt Úc, Việt Nhật, Việt Đức...)", 
      "", // Sẽ chèn bằng RichText
      "", // Sẽ chèn bằng RichText
      "Thép xây dựng, thép cuộn, thép tấm, thép hình, thép ống.", 
      "1. Bán dàn trải quá nhiều hãng, thiếu tập trung chuyên sâu.\n2. Bỏ ngỏ hoàn toàn kênh Facebook.\n👉 Cơ hội: Nhật Tiến có thể đánh mạnh vào ưu thế giá của 1-2 thương hiệu ngách (VD: VAS, Hòa Phát) và làm Social Media cực mạnh để hớt tay trên khách hàng."
    ],
    
    [
      "Ống Thép Việt Hàn", 
      "Nhà phân phối sắt thép, kim khí hàng đầu khu vực. Đối tác của Vinapipe, Hòa Phát, 190...", 
      "", // Sẽ chèn bằng RichText
      "", // Sẽ chèn bằng RichText
      "Cực mạnh về Thép ống, thép hộp, phụ kiện PCCC.", 
      "1. Định vị nghiêng về vật tư kim khí & thép ống.\n2. Facebook làm cho có lệ.\n👉 Cơ hội: Nhật Tiến nên đánh mạnh vào Thép Xây Dựng (dự án, nhà thầu) để né thế mạnh của họ. Chạy Ads bám đuổi Chủ đầu tư qua Facebook."
    ],
    
    [
      "Ống Thép 190", 
      "Nhà sản xuất kiêm nhà cung ứng trực tiếp. Slogan nhấn mạnh quy trình đồng bộ, nhân viên lành nghề.", 
      "", // Sẽ chèn bằng RichText
      "", // Sẽ chèn bằng RichText
      "Trực tiếp sản xuất ống thép đen, mạ kẽm, xà gồ.", 
      "1. Là nhà máy nên chính sách bán hàng và xuất hàng có thể cứng nhắc.\n2. Kênh FB không thân thiện với việc tư vấn cá nhân hóa.\n👉 Cơ hội: Nhật Tiến (là NPP) linh hoạt hơn về công nợ, tốc độ giao hàng nhanh và dùng Facebook CSKH 1-1."
    ],
    
    // Hàng chốt Insight
    [
      "🔥 TỔNG KẾT INSIGHT THỊ TRƯỜNG 🔥",
      "Thị trường là mỏ vàng đang bị bỏ ngỏ trên nền tảng MXH.",
      "",
      "",
      "",
      "Ngành thép là ngành đặc thù B2B truyền thống, hầu hết tất cả các đơn vị đều coi nhẹ Facebook (chỉ coi như kho ảnh). Tần suất đăng bài kém, gần như không có người chăm sóc. Điều này mở ra CƠ HỘI VÀNG cho Nhật Tiến dùng Facebook/TikTok để chạy Ads Performance, gom Lead nhà thầu và phủ sóng thương hiệu với tốc độ nhanh nhất!"
    ]
  ];
  
  // Đổ dữ liệu text vào Sheet
  var range = sheet.getRange(1, 1, data.length, data[0].length);
  range.setValues(data);
  range.setWrap(true);
  
  // ==========================================
  // XỬ LÝ LINK CLICKABLE (RICHTEXT) ĐỈNH CAO
  // ==========================================
  
  // 1. Thép Miền Bắc (Dòng 2)
  var cellWeb1 = sheet.getRange(2, 3);
  var textWeb1 = "Website\n\nĐịnh vị là nhà phân phối đa ngành uy tín nhất Miền Bắc. Nhấn mạnh vào đối tác chiến lược cấp 1.";
  var rtWeb1 = SpreadsheetApp.newRichTextValue()
    .setText(textWeb1)
    .setLinkUrl(0, 7, "https://thepmienbac.com.vn/")
    .build();
  cellWeb1.setRichTextValue(rtWeb1);
  
  var cellFb1 = sheet.getRange(2, 4);
  var textFb1 = "Fanpage\n\nYếu. Tần suất đăng bài kém, gần như không có người chăm sóc. Thường cập nhật vận tải, giao nhận, báo giá. Phủ sóng thương hiệu mang tính chất truyền thống B2B. Không tập trung chăm sóc khách hàng trên MXH.";
  var rtFb1 = SpreadsheetApp.newRichTextValue()
    .setText(textFb1)
    .setLinkUrl(0, 7, "https://www.facebook.com/thepmienbacNOSCO")
    .build();
  cellFb1.setRichTextValue(rtFb1);

  // 2. Việt Hàn (Dòng 3)
  var cellWeb2 = sheet.getRange(3, 3);
  var textWeb2 = "Website\n\nRất chỉn chu, có chatbox trực tiếp (Messenger, Webcall) tối ưu chuyển đổi. Phân chia danh mục cực rõ ràng chuẩn SEO.";
  var rtWeb2 = SpreadsheetApp.newRichTextValue()
    .setText(textWeb2)
    .setLinkUrl(0, 7, "https://ongthepviethan.vn/")
    .build();
  cellWeb2.setRichTextValue(rtWeb2);

  var cellFb2 = sheet.getRange(3, 4);
  var textFb2 = "Fanpage\n\nTần suất đăng bài kém, gần như không có người chăm sóc. Có hình ảnh chuyên nghiệp, bài bản nhưng mang nặng tính truyền thống (trưng bày kho bãi), không có chiến dịch tương tác, chạy Lead mồi.";
  var rtFb2 = SpreadsheetApp.newRichTextValue()
    .setText(textFb2)
    .setLinkUrl(0, 7, "https://www.facebook.com/ongthepviethan/")
    .build();
  cellFb2.setRichTextValue(rtFb2);

  // 3. Ống thép 190 (Dòng 4)
  var cellWeb3 = sheet.getRange(4, 3);
  var textWeb3 = "Website\n\nĐầu tư mạnh vào phô diễn năng lực sản xuất (dây chuyền, chứng chỉ, catalog). Tích hợp Livechat (Tawk.to) chốt sale.";
  var rtWeb3 = SpreadsheetApp.newRichTextValue()
    .setText(textWeb3)
    .setLinkUrl(0, 7, "https://ongthep190.vn/")
    .build();
  cellWeb3.setRichTextValue(rtWeb3);

  var cellFb3 = sheet.getRange(4, 4);
  var textFb3 = "Fanpage\n\nTần suất đăng bài cực kỳ kém, gần như không có người chăm sóc. Thường xuyên cập nhật quy mô sản xuất, chứng nhận chất lượng -> Tăng uy tín tối đa cho CĐT nhưng nội dung khô khan.";
  var rtFb3 = SpreadsheetApp.newRichTextValue()
    .setText(textFb3)
    .setLinkUrl(0, 7, "https://www.facebook.com/190steelpipes")
    .build();
  cellFb3.setRichTextValue(rtFb3);

  
  // ==========================================
  // ĐỊNH DẠNG BẢNG
  // ==========================================
  
  // Định dạng tiêu đề (Header)
  var headerRange = sheet.getRange(1, 1, 1, data[0].length);
  headerRange.setFontWeight("bold");
  headerRange.setBackground("#FF9800"); 
  headerRange.setFontColor("white");
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  
  // Định dạng dòng Tổng kết (Hàng cuối cùng)
  var lastRow = data.length;
  var footerRange = sheet.getRange(lastRow, 1, 1, data[0].length);
  footerRange.setBackground("#FFF3E0"); 
  footerRange.setFontColor("#E65100");
  footerRange.setFontWeight("bold");
  sheet.getRange(lastRow, 1, 1, 5).merge(); 
  sheet.getRange(lastRow, 1).setHorizontalAlignment("center");
  
  // Chỉnh chiều cao hàng tiêu đề
  sheet.setRowHeight(1, 40);
  
  // Tự động điều chỉnh độ rộng cột, sau đó set cứng một số cột để dễ đọc
  sheet.setColumnWidth(1, 150);
  sheet.setColumnWidth(2, 250);
  sheet.setColumnWidth(3, 300);
  sheet.setColumnWidth(4, 300);
  sheet.setColumnWidth(5, 200);
  sheet.setColumnWidth(6, 350);
  
  // Căn lề trên (top) cho toàn bộ bảng
  var fullRange = sheet.getRange(2, 1, data.length - 1, data[0].length);
  fullRange.setVerticalAlignment("top");
  
  // Định dạng viền bảng (Borders)
  range.setBorder(true, true, true, true, true, true, "#000000", SpreadsheetApp.BorderStyle.SOLID);
}
