function createNewLifeInsightSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Phân Tích Insight";
  var sheet = ss.getSheetByName(sheetName);

  if (sheet) {
    ss.deleteSheet(sheet);
  }
  
  sheet = ss.insertSheet(sheetName);

  sheet.setColumnWidth(1, 40);   // STT
  sheet.setColumnWidth(2, 200);  // Yếu tố phân tích
  sheet.setColumnWidth(3, 450);  // Tệp 1
  sheet.setColumnWidth(4, 450);  // Tệp 2

  var data = [
    ['BẢNG PHÂN TÍCH INSIGHT KHÁCH HÀNG: NewLife', '', '', ''],
    ['(Độ tuổi: 35+ | Khu vực: Hải Phòng | Thu nhập: > 15 triệu)', '', '', ''],
    ['', '', '', ''],
    ['I. PHÂN TÍCH CHUYÊN SÂU TẬP KHÁCH HÀNG B2C', '', '', ''],
    ['STT', 'Yếu tố phân tích', 'TỆP DÂN VĂN PHÒNG / DOANH NHÂN', 'TỆP CHƠI THỂ THAO / NGƯỜI LỚN TUỔI'],
    ['1', 'Mô tả chung', 'Ngồi máy tính nhiều, ít vận động, hay bị stress. Mắc các bệnh lý văn phòng: đau cổ vai gáy.', 'Người chơi thể thao, tập Gym bị chấn thương, hoặc người trung niên bắt đầu có dấu hiệu đau mỏi khớp mãn tính.'],
    ['2', 'Nỗi đau thầm kín (Pain Points)', '- Đi massage/spa nhiều nơi nhưng chỉ đỡ lúc đó, hôm sau lại đau mỏi rã rời.\n- Không có thời gian tập luyện dài, lười vận động.\n- Uống thuốc giảm đau sợ hại dạ dày.', '- Chữa nhiều nơi không khỏi dứt điểm, ảnh hưởng đến thành tích thể thao hoặc sinh hoạt hàng ngày.\n- Sợ bị chẩn đoán sai, massage bẻ khớp (chiropractic) không chuẩn gây nguy hiểm.'],
    ['3', 'Kỳ vọng/Mong muốn (Desires)', '- Tìm được phương pháp chữa dứt điểm, khoa học, tốn ít thời gian.\n- Không gian sang trọng, riêng tư, xứng tầm thu nhập.\n- Có lộ trình rõ ràng, bác sĩ/chuyên gia tư vấn uy tín.', '- Phục hồi 100% phong độ thể thao.\n- Muốn được hướng dẫn các bài tập bổ trợ tại nhà để tự duy trì sức khỏe.\n- Dịch vụ chuyên sâu, không chèo kéo bán thẻ liệu trình lặt vặt.'],
    ['4', 'Rào cản mua hàng (Barriers)', '- Giá dịch vụ cao (nghi ngờ "liệu có đắt xắt ra miếng không?").\n- Nhầm lẫn NewLife với các Spa Đông Y xoa bóp giá rẻ.\n- Sợ phương pháp tập luyện quá mệt mỏi.', '- Mất niềm tin vì từng tốn nhiều tiền cho các trung tâm trị liệu khác.\n- Yêu cầu chuyên môn cực cao (phải là dân chuyên ngành mới bắt đúng bệnh).'],
    ['5', 'Điểm chạm chốt Sale (Triggers)', '- Video giải thích cơ chế "Vì sao massage mãi không khỏi" (phải do cơ yếu).\n- Khám posture (tư thế) miễn phí, chỉ ra lỗi sai ngay lập tức.\n- Review của nhóm khách hàng giống như mình (dân văn phòng, ngồi nhiều, ít vận động, ...).', '- Phân tích case study chấn thương thể thao đã phục hồi.\n- Demo 1 buổi nắn chỉnh/trị liệu giãn cơ sâu.\n- Bảng cam kết hiệu quả bằng văn bản.'],
    ['', '', '', ''],
    ['II. ĐỊNH HƯỚNG CONTENT ỨNG DỤNG', '', '', ''],
    ['', 'Tuyến bài Giáo dục (Chuyên gia)', 'Content: "Vì sao bạn đi gội đầu dưỡng sinh mãi mà vẫn đau cổ vai gáy?" -> Giải thích tầm quan trọng của việc Tập luyện nhóm cơ cốt lõi.', ''],
    ['', 'Tuyến bài Chuyển đổi (Case Study)', 'Content: "Hành trình phục hồi chấn thương bả vai của anh X - Golfer Hải Phòng sau 3 tuần tại NewLife".', ''],
    ['', 'Tuyến bài Niềm tin (Quy trình)', 'Content: "Sự khác biệt giữa Trị liệu Thể thao và Spa thư giãn" -> Show quy trình khám, siêu âm hoặc máy móc chuyên sâu.', '']
  ];

  sheet.getRange(1, 1, data.length, 4).setValues(data);

  // Formatting
  sheet.getRange('A1:D1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#2980b9').setFontColor('#ffffff');
  sheet.getRange('A2:D2').merge().setFontStyle('italic').setHorizontalAlignment('center');

  sheet.getRange('A4:D4').merge().setFontWeight('bold').setFontSize(11).setBackground('#ecf0f1').setFontColor('#2c3e50');
  sheet.getRange('A12:D12').merge().setFontWeight('bold').setFontSize(11).setBackground('#ecf0f1').setFontColor('#2c3e50');

  sheet.getRange('A5:D5').setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle');

  sheet.getRange('B6:B10').setFontWeight('bold');
  sheet.getRange('B13:B15').setFontWeight('bold');

  sheet.getRange('C13:D13').merge();
  sheet.getRange('C14:D14').merge();
  sheet.getRange('C15:D15').merge();

  sheet.getRange('C6:D10').setBackground('#fdfbf7');
  sheet.getRange('C13:D15').setBackground('#fdfbf7');

  sheet.getRange('A5:D15').setVerticalAlignment('top').setWrap(true);
  sheet.getRange('A5:A10').setHorizontalAlignment('center');

  sheet.getRange('A5:D10').setBorder(true, true, true, true, true, true);
  sheet.getRange('A13:D15').setBorder(true, true, true, true, true, true);
  
  sheet.setRowHeight(7, 100); 
  sheet.setRowHeight(8, 100);  
  sheet.setRowHeight(9, 80);  
  sheet.setRowHeight(10, 80); 

  SpreadsheetApp.flush();
}
