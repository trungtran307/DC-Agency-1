function createClientInsightReport() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Nghiên Cứu Insight Khách Hàng";
  
  // Xóa sheet cũ nếu có
  var oldSheet = ss.getSheetByName(sheetName);
  if (oldSheet) {
    ss.deleteSheet(oldSheet);
  }
  
  // Tạo sheet mới
  var sheet = ss.insertSheet(sheetName);
  
  // 1. Cấu hình màu sắc thương hiệu (Theme Obsidian & Amber Gold)
  var primaryColor = "#0f172a"; // Đen slate sang trọng
  var accentColor = "#f59e0b"; // Vàng Amber/Gold
  var secondaryColor = "#1e293b"; // Xám đậm
  var textColor = "#f8fafc"; // Trắng xám
  
  // 2. Dữ liệu bảng (4 tệp khách hàng lõi)
  var data = [
    ["BÁO CÁO NGHIÊN CỨU INSIGHT KHÁCH HÀNG (CUSTOMER INSIGHTS)", "", "", "", ""],
    ["Dự án: Lưu Gia Restaurant | Phân tích bởi: Đất Cảng Agency", "", "", "", ""],
    ["", "", "", "", ""],
    ["STT", "Tệp Khách Hàng", "Nỗi đau (Pain Point)", "Sự thật ngầm hiểu (Insight)", "Đề xuất Nội dung / Sales"],
    ["1", "Khách Đoàn & Công Ty\n(Corporate / B2B)", "• Khó tìm không gian sức chứa lớn ở trung tâm.\n• Chỗ đỗ xe chật hẹp, khách VIP không có chỗ để ô tô.\n• Lo sợ âm thanh, ánh sáng hội trường kém, sếp phát biểu mất uy tín.\n• Cần xuất hóa đơn (VAT) nhanh, chuẩn.", "Tôi là người tổ chức, tôi cần địa điểm hoành tráng để sếp & nhân viên tự hào, nhưng chi phí phải an toàn, vừa vặn với ngân sách công ty giao phó.", "• PR gói Combo trọn gói (tặng trang trí, MC).\n• Quay video thực tế toàn cảnh bãi đỗ xe và hội trường sức chứa 1000 khách."],
    ["2", "Khách Du Lịch\n(Inbound / Tourist)", "• Sợ nạn chặt chém ở các quán hải sản ven biển.\n• Lo ngại vệ sinh an toàn thực phẩm kém.\n• Cần lên món nhanh vì lịch trình tour bị giới hạn thời gian.", "Tôi đi du lịch để thưởng thức đặc sản địa phương đúng vị, nhưng tôi cần sự an tâm tuyệt đối về chất lượng, an toàn vệ sinh và giá cả minh bạch.", "• Video hải sản tươi sống bơi tại bể, bảng giá niêm yết công khai.\n• Menu đa ngôn ngữ.\n• Chính sách chiết khấu sâu cho cty lữ hành."],
    ["3", "Tiệc Cưới\n(Weddings)", "• Sợ không gian cũ, trần thấp, cột che khuất tầm nhìn.\n• Sợ cỗ cưới 'lèo tèo', nguội lạnh làm mất mặt gia đình.\n• Sợ các 'chi phí ẩn' (tiền điện, phí phục vụ, phí mang đồ uống).", "Đám cưới là chuyện trọng đại. Tôi muốn một không gian lộng lẫy để 'nở mày nở mặt', cỗ ngon để khách khen, và ngân sách chốt cứng không phát sinh.", "• Content Storytelling tình yêu lãng mạn.\n• Quay Macro (cận cảnh) mâm cỗ cưới đầy đặn, bốc khói.\n• Gói Cưới All-in-one không phát sinh phí."],
    ["4", "Khách Lẻ VIP\n(Gia đình, Đối tác)", "• Ghét ồn ào, xô bồ của quán nhậu thông thường.\n• Cần phòng VIP cách âm để bàn chuyện bảo mật.\n• Cần phục vụ tinh tế (rót rượu, bóc hải sản) nhưng không làm gián đoạn câu chuyện.", "Tôi không chỉ mua bữa ăn, tôi mua không gian riêng tư và sự phục vụ tận tậm để thể hiện đẳng cấp, sự tôn trọng với đối tác kinh doanh.", "• Chạy bài PR hệ thống phòng VIP sang trọng.\n• Nhấn mạnh dịch vụ chuẩn 5 sao (nhân viên bóc tôm/cua tại bàn, hầm rượu vang)."]
  ];
  
  // 3. Đổ dữ liệu
  sheet.getRange(1, 1, data.length, data[0].length).setValues(data);
  
  // 4. Format Tiêu đề chính
  sheet.getRange("A1:E1").merge();
  sheet.getRange("A2:E2").merge();
  sheet.getRange("A1:A2")
    .setBackground(primaryColor)
    .setFontColor(accentColor)
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setFontWeight("bold");
  sheet.getRange("A1").setFontSize(16);
  sheet.getRange("A2").setFontSize(11).setFontColor(textColor);
  
  // 5. Format Header Bảng
  var headerRange = sheet.getRange("A4:E4");
  headerRange.setBackground(accentColor)
    .setFontColor(primaryColor)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setWrap(true);
    
  // 6. Format Nội dung Bảng
  var bodyRange = sheet.getRange(5, 1, data.length - 4, data[0].length);
  bodyRange.setBackground(secondaryColor)
    .setFontColor(textColor)
    .setVerticalAlignment("top")
    .setWrap(true);
    
  // Căn giữa cột STT và Tệp Khách hàng
  sheet.getRange(5, 1, data.length - 4, 2).setHorizontalAlignment("center").setVerticalAlignment("middle");
  
  // Căn đều các cột nội dung (Pain point, Insight, Solution)
  sheet.getRange(5, 3, data.length - 4, 3).setHorizontalAlignment("left");
  
  // In đậm chữ Insight để nhấn mạnh
  sheet.getRange(5, 4, data.length - 4, 1).setFontStyle("italic").setFontColor(accentColor);
  
  // 7. Kẻ khung (Borders)
  sheet.getRange(4, 1, data.length - 3, data[0].length).setBorder(true, true, true, true, true, true, accentColor, SpreadsheetApp.BorderStyle.SOLID);
  
  // 8. Chỉnh chiều rộng cột cho đẹp
  sheet.setColumnWidth(1, 50);  // STT
  sheet.setColumnWidth(2, 180); // Tệp KH
  sheet.setColumnWidth(3, 350); // Pain point
  sheet.setColumnWidth(4, 350); // Insight
  sheet.setColumnWidth(5, 300); // Đề xuất
  
  // Đóng băng dòng header
  sheet.setFrozenRows(4);
}
