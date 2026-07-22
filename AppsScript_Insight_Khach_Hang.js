function xuatInsightKhachHangFujisync() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Insight khách hàng";
  var sheet = ss.getSheetByName(sheetName);
  
  // Nếu chưa có thì tạo mới, có rồi thì xóa trắng
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear(); 
  }

  // 1. Cấu hình tiêu đề lớn
  sheet.getRange("A1:C1").merge().setValue("BẢNG PHÂN TÍCH INSIGHT KHÁCH HÀNG MỤC TIÊU - FUJISYNC HẢI PHÒNG");
  sheet.getRange("A1").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center").setVerticalAlignment("middle").setBackground("#1C4587").setFontColor("#FFFFFF");
  sheet.setRowHeight(1, 40);

  // 2. Data Mảng (Bê y nguyên chi tiết từ bản Markdown sang, không tóm tắt)
  var rawData = [
    ["I. CHÂN DUNG KHÁCH HÀNG (CUSTOMER PERSONA)", "", ""],
    ["1", "Nhóm Người Mua (Buyer) - Chiếm 70%", "• Nhân khẩu học: Nam/Nữ từ 30 - 45 tuổi. Đã lập gia đình, có thu nhập ổn định (A-B class).\n• Hành vi: Bận rộn công việc, ít có thời gian ở cạnh chăm sóc bố mẹ mỗi ngày.\n• Tâm lý mua hàng:\n  - Mua ghế massage như một món quà báo hiếu để bù đắp sự thiếu hụt thời gian bên cạnh đấng sinh thành.\n  - Quan tâm đến tính năng hỗ trợ sức khỏe thực chất.\n  - Cực kỳ sợ: Mua phải hàng dởm khiến bố mẹ thêm bực mình, máy móc phức tạp bố mẹ không biết dùng, lúc hỏng hóc gọi bảo hành không được vì mình không ở nhà để xử lý.\n• Tính cách người Hải Phòng: Thích sự sòng phẳng, uy tín, \"nói lời phải giữ lấy lời\", đặc biệt dị ứng với kiểu mập mờ, làm giá ảo hay treo đầu dê bán thịt chó."],
    ["2", "Nhóm Người Dùng Cuối (End-User) - Chiếm 30%", "• Nhân khẩu học: Người lớn tuổi (50 - 75 tuổi), cán bộ hưu trí, doanh nhân trung niên.\n• Tình trạng sức khỏe: Gặp các vấn đề về thoái hóa cột sống, thoát vị đĩa đệm, đau mỏi vai gáy, tê bì chân tay, mất ngủ kinh niên.\n• Tâm lý sử dụng:\n  - Tiếc tiền cho con cái, nhưng khi trải nghiệm thấy đỡ đau mỏi thì rất thích và tự hào khoe với hàng xóm.\n  - Ngại máy móc công nghệ cao rườm rà.\n  - Muốn có người đến tận nhà hướng dẫn, sửa chữa, trò chuyện niềm nở (nhu cầu được quan tâm)."],
    
    ["II. NỖI ĐAU & RÀO CẢN MUA HÀNG (PAIN POINTS)", "", ""],
    ["1", "Ma trận giá ảo, mất niềm tin", "• Nỗi đau (Thực trạng đối thủ): Các hãng đẩy giá niêm yết lên 50-80 triệu rồi \"giảm sốc 35 triệu\". Khách hàng thấy giống trò lừa đảo, không biết giá trị thực ở đâu.\n• Giải pháp Fujisync: Bán đúng giá trị cốt lõi: Giá cả minh bạch, không giảm ảo. Truyền thông thông điệp: \"Chi tiền cho giá trị trị liệu thật, không chi tiền cho giá ảo\"."],
    ["2", "Sợ bị đem con bỏ chợ (Bảo hành xa)", "• Nỗi đau (Thực trạng đối thủ): Hãng chỉ có chi nhánh bán hàng, khi máy hỏng bắt chờ thợ từ Hà Nội xuống hoặc đóng thùng gửi lên xưởng. Máy \"ngâm\" hàng tuần.\n• Giải pháp Fujisync: 4 Giờ Tận Giường: Đội kỹ thuật túc trực tại Hải Phòng. Cam kết gọi là 2-4 tiếng sau có mặt bảo hành, sửa chữa ngay trong ngày."],
    ["3", "Máy móc phức tạp, khó dùng", "• Nỗi đau (Thực trạng đối thủ): Ghế nhiều phím bấm tiếng Anh, màn hình cảm ứng khó thao tác với mắt kém của người già.\n• Giải pháp Fujisync: Dịch vụ thấu hiểu: Dẹp bỏ rào cản công nghệ bằng cách nhân viên đến tận nhà hướng dẫn cầm tay chỉ việc. Nếu quên cách dùng, chỉ cần gọi hotline là có người hỗ trợ ngay lập tức."],

    ["III. INSIGHT CỐT LÕI (CORE INSIGHT)", "", ""],
    ["1", "Sự An Tâm (Peace of Mind)", "• Core Insight: \"Tôi bỏ ra vài chục triệu mua ghế massage không phải để rước về một đống sắt vụn bắt tôi phải lo lắng khi nó hỏng hóc. Cái tôi mua là Giải pháp sức khỏe cho người thân và Sự hầu hạ, an tâm tuyệt đối ngay tại nhà mình.\"\n• Kim chỉ nam truyền thông: Không bán \"Tính năng siêu phàm\", mà bán SỰ AN TÂM (PEACE OF MIND). Người Hải Phòng cần một thương hiệu sòng phẳng, bán đồ thật, và có dịch vụ hậu mãi siêu tốc tại địa phương."],

    ["IV. BẢN ĐỒ HÀNH TRÌNH KHÁCH HÀNG (CUSTOMER JOURNEY MAP)", "", ""],
    ["1", "1. Giai đoạn Nhận thức (Awareness)", "• Hành động: Khách hàng thấy bố mẹ đau lưng, hoặc bản thân bị mất ngủ. Lên mạng tìm kiếm \"ghế massage Hải Phòng\".\n• Điểm chạm (Touchpoints): Fanpage Fujisync xuất hiện qua Local Ads với thông điệp đánh trúng đích: \"Giải pháp xương khớp cho người Hải Phòng\". Khách hàng ấn tượng vì thấy 100% video thực tế tại địa phương (không phải ảnh ảo)."],
    ["2", "2. Giai đoạn Cân nhắc (Consideration)", "• Hành động: Khách hàng vào Fanpage xem kỹ, đọc review, so sánh với Kingsport, Toshiko.\n• Điểm chạm: Bị thuyết phục bởi các Video Testimonial mộc mạc của các cô chú lớn tuổi trong cùng quận/huyện. Thấy rõ thông điệp \"Bảo hành chính hãng tận nhà - Thợ xử lý trong 2-4 tiếng\". Sự an tâm tăng vọt."],
    ["3", "3. Giai đoạn Ra Quyết định (Decision)", "• Hành động: Khách hàng để lại SĐT hoặc rẽ qua showroom 59 Tôn Đức Thắng sau giờ làm.\n• Điểm chạm: Showroom thiết kế chuyên nghiệp, nhân viên đón tiếp nhiệt tình. Được trải nghiệm thử (Nằm thử ghế - nhận quà). Nhân viên (KOC) tư vấn chân chất, thật thà, không chèo kéo, cam kết dịch vụ hậu mãi tại nhà. Khách chốt cọc."],
    ["4", "4. Giai đoạn Ủng hộ & Hậu mãi (Advocacy & Retention)", "• Hành động: Ghế được giao đến nhà. 6 tháng sau máy cần xịt bảo dưỡng da.\n• Điểm chạm: Kỹ thuật viên giao hàng thân thiện, quay video feedback. Khi cần bảo dưỡng, gọi một cú điện thoại, chỉ 2 tiếng sau thợ Fujisync mặc áo xanh mồ hôi nhễ nhại có mặt tại nhà làm lúi húi nhiệt tình. Khách hàng sướng -> Lên Facebook khen ngợi, giới thiệu hàng xóm mua thêm. Vòng lặp khách hàng được tạo ra hoàn hảo."]
  ];

  // 3. Đổ dữ liệu và Format
  var startRow = 3;
  
  for (var i = 0; i < rawData.length; i++) {
    var row = rawData[i];
    // Kiểm tra nếu là hàng Title Lớn (Cột 2 và 3 trống)
    var isHeader = (row[1] === "" && row[2] === ""); 
    
    // Đổ Text vào 3 ô
    sheet.getRange(startRow + i, 1).setValue(row[0]);
    sheet.getRange(startRow + i, 2).setValue(row[1]);
    sheet.getRange(startRow + i, 3).setValue(row[2]);

    // Format chung (Chữ trên cùng, wrap text)
    var range = sheet.getRange(startRow + i, 1, 1, 3);
    range.setVerticalAlignment("top").setWrap(true);
    
    // Kẻ viền 
    range.setBorder(true, true, true, true, true, true);

    if (isHeader) {
      // Merge 3 cột nếu là Title Lớn
      sheet.getRange(startRow + i, 1, 1, 3).merge();
      sheet.getRange(startRow + i, 1).setFontWeight("bold").setBackground("#2B5C9D").setFontColor("#FFFFFF"); // Xanh biển sẫm (Navy blue tone lạnh)
    } else {
      // Format hàng nội dung bình thường
      sheet.getRange(startRow + i, 1).setHorizontalAlignment("center").setFontWeight("bold"); // Số thứ tự
      sheet.getRange(startRow + i, 2).setFontWeight("bold").setBackground("#f0f4f8"); // Xám xanh rất nhạt cho cột tiêu đề phụ
    }
  }

  // 4. Set độ rộng cột
  sheet.setColumnWidth(1, 50);  // STT
  sheet.setColumnWidth(2, 280); // Hạng mục
  sheet.setColumnWidth(3, 600); // Nội dung chi tiết (Mở rộng thêm để chứa lượng chữ dài)
}
