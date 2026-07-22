/**
 * Apps Script: Kế hoạch triển khai SEO, AIO & Entity cho Mettech
 * Phiên bản: Full Chi tiết (10 Pillar, 50 Cluster) kết hợp Tỷ lệ Tháng
 */

function createMettechSeoAeoPlanSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = "Kế Hoạch AEO Mettech";
  var sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear();
  }

  // 1. Tiêu đề
  sheet.getRange("A1:C1").merge().setValue("CHIẾN DỊCH SEO & AIO QUY MÔ LỚN (300 BÀI) - FULL CHI TIẾT")
       .setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center")
       .setBackground("#21618C").setFontColor("white");

  // 2. Data
  var reportData = [
    ["Hạng mục", "Thông số / Chỉ tiêu", "Diễn giải chi tiết"],
    
    // KPI & TỪ KHÓA
    ["1. KPI Tổng Sản lượng", "300 Bài (Trong 3 tháng)", "- 100 bài/tháng (~3-4 bài/ngày). Đảm bảo chuẩn SEO & AIO."],
    
    // 10 PILLAR
    ["2. Danh sách 10 Bài Pillar (Chủ đề Trụ cột > 2500 từ)", "Bài 1 đến Bài 5", "1. Nồi hơi công nghiệp toàn tập (Khái niệm, cấu tạo, nguyên lý)\n2. Lò hơi tầng sôi (Nguyên lý hoạt động, ưu nhược điểm)\n3. Lò hơi đốt sinh khối/Biomass (Giải pháp xanh, tiết kiệm)\n4. Lò dầu tải nhiệt (Đặc điểm kỹ thuật, ứng dụng)\n5. Lò hơi đốt than (Đánh giá công nghệ ghi xích, ghi tĩnh)"],
    ["2. Danh sách 10 Bài Pillar (Chủ đề Trụ cột > 2500 từ)", "Bài 6 đến Bài 10", "6. Hệ thống xử lý khí thải lò hơi (Tiêu chuẩn 2026)\n7. Hướng dẫn vận hành lò hơi an toàn (Quy trình, checklist)\n8. Xử lý sự cố nồi hơi (10 nguyên nhân nổ và cách khắc phục)\n9. Bảo trì, bảo dưỡng lò hơi định kỳ (Quy trình, tẩy cáu cặn)\n10. Giải pháp tiết kiệm năng lượng lò hơi (Tối ưu hóa hiệu suất)"],
    
    // 50 CLUSTER
    ["3. Danh sách 50 Bài Cluster (Hỗ trợ SGE/AIO)", "Cụm Nồi Hơi / Lò Tầng Sôi (Câu 1-10)", "1. Nồi hơi CN dùng làm gì?\n2. Cấu tạo nồi hơi CN gồm những gì?\n3. Báo giá nồi hơi CN mới nhất?\n4. Tuổi thọ trung bình của nồi hơi?\n5. Quy định kiểm định an toàn?\n6. Lò tầng sôi khác gì lò ghi xích?\n7. Hiệu suất lò tầng sôi đạt bao nhiêu?\n8. Tại sao đốt được nhiều nhiên liệu?\n9. Nhiệt độ buồng đốt duy trì mức nào?\n10. Chi phí lò 10 tấn/h?"],
    ["3. Danh sách 50 Bài Cluster (Hỗ trợ SGE/AIO)", "Cụm Biomass / Dầu Tải Nhiệt (Câu 11-20)", "11. Lò đốt biomass là gì?\n12. Nhiên liệu sinh khối gồm những gì?\n13. Đốt biomass có ô nhiễm không?\n14. Chi phí rẻ hơn than đá bao nhiêu?\n15. Có nên chuyển lò than sang biomass?\n16. Lò dầu tải nhiệt là gì?\n17. Khi nào nên dùng lò dầu tải nhiệt?\n18. Dầu tải nhiệt dùng bao lâu phải thay?\n19. Nhiệt độ tối đa của lò dầu tải nhiệt?\n20. Xử lý dầu tải nhiệt bị cặn, đóng keo?"],
    ["3. Danh sách 50 Bài Cluster (Hỗ trợ SGE/AIO)", "Cụm Lò Than / Khí Thải (Câu 21-30)", "21. Lò than ghi xích hoạt động ra sao?\n22. Tiêu hao bao nhiêu than mỗi giờ?\n23. Kinh nghiệm mua than đá đốt lò?\n24. Biện pháp giảm khói đen lò than?\n25. Có thể trộn than với củi trấu không?\n26. Khí thải lò hơi gồm chất độc nào?\n27. Xử lý khí thải hiệu quả nhất?\n28. Lọc bụi túi vải giá bao nhiêu?\n29. Tháp dập bụi ướt hoạt động ra sao?\n30. Tiêu chuẩn xả thải môi trường mới nhất?"],
    ["3. Danh sách 50 Bài Cluster (Hỗ trợ SGE/AIO)", "Cụm An Toàn / Sự Cố (Câu 31-40)", "31. Điều kiện cấp chứng chỉ vận hành?\n32. Quy trình khởi động lạnh gồm mấy bước?\n33. Tại sao bắt buộc xả đáy liên tục?\n34. Áp suất an toàn cho phép là bao nhiêu?\n35. Van an toàn hoạt động thế nào?\n36. Dấu hiệu lò hơi sắp nổ?\n37. Cạn nước nghiêm trọng xử lý thế nào?\n38. Nguyên nhân áp suất tăng đột ngột?\n39. Tại sao đốt mãi không lên hơi?\n40. Xử lý xỉ bám buồng đốt ra sao?"],
    ["3. Danh sách 50 Bài Cluster (Hỗ trợ SGE/AIO)", "Cụm Bảo Trì / Tiết Kiệm (Câu 41-50)", "41. Bao lâu phải bảo trì lò hơi?\n42. Hóa chất tẩy cáu cặn loại nào tốt?\n43. Vệ sinh ống lửa đúng kỹ thuật?\n44. Tẩy rửa lò hơi an toàn?\n45. Chi phí siêu âm, bảo dưỡng lò hơi?\n46. 5 Cách giảm chi phí nhiên liệu?\n47. Bộ hâm nước có tác dụng gì?\n48. Thu hồi nước ngưng tiết kiệm bao nhiêu?\n49. Lắp biến tần quạt hút tiết kiệm bao nhiêu?\n50. Có nên lắp bộ sấy không khí không?"],
    
    // PHÂN BỔ TỶ LỆ CONTENT
    ["4. Phân bổ Tỷ lệ Content", "Quy mô: 100 bài/tháng", "- 40% Giáo dục (Khái niệm, Pillar, Cluster).\n- 40% Giải quyết Nỗi đau (Xử lý sự cố, tiết kiệm).\n- 20% Chuyển đổi (Case study, Báo giá)."],
    ["4. Lộ trình Tháng 1", "Khởi tạo Tự điển Lò hơi", "- 40 bài Giáo dục (Nhồi 5 bài Pillar trước).\n- 40 bài Giải pháp (Xử lý lỗi cơ bản).\n- 20 bài Chuyển đổi (Show case study cũ)."],
    ["4. Lộ trình Tháng 2", "Đánh mạnh Nỗi đau nhà máy", "- 40 bài Giáo dục (5 bài Pillar còn lại).\n- 40 bài Giải pháp (Hút traffic từ Kỹ sư bảo trì).\n- 20 bài Chuyển đổi."],
    ["4. Lộ trình Tháng 3", "Tăng tốc Chốt Sale", "- 20 bài Giáo dục (Duy trì traffic).\n- 40 bài Giải pháp.\n- 40 bài Chuyển đổi (Tăng gấp đôi lượng bài chốt sale, báo giá)."],
    
    // XÂY DỰNG THỰC THỂ (ENTITY) & AIO
    ["5. Xây dựng Thực thể (Entity)", "Phủ sóng NAP & Author Profile", "- Tạo đồng nhất NAP trên 100+ trang B2B Directory.\n- 100% bài viết gắn tên Kỹ sư trưởng, trỏ link về LinkedIn chuyên gia để AI Trust."],
    ["6. Tối ưu AIO (AI Optimization)", "Mồi nhử Google SGE (Top 0)", "- Áp dụng quy tắc trả lời 45 chữ ngay dưới H2 của các bài Cluster.\n- Ép dùng Bảng biểu so sánh, Listicle.\n- Cài đặt FAQ Schema, Article Schema.\n- Nhúng Video YouTube có phụ đề CC vào bài viết."]
  ];

  var startRow = 2;
  var range = sheet.getRange(startRow, 1, reportData.length, 3);
  range.setValues(reportData);

  // 3. Format
  sheet.getRange(startRow, 1, 1, 3).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");
  sheet.getRange(startRow + 1, 1, reportData.length - 1, 3).setWrap(true).setVerticalAlignment("top");
  sheet.getRange(startRow + 1, 1, reportData.length - 1, 1).setFontWeight("bold");

  sheet.setColumnWidth(1, 200);
  sheet.setColumnWidth(2, 250);
  sheet.setColumnWidth(3, 500);

  sheet.getRange(1, 1, reportData.length + 1, 3).setBorder(true, true, true, true, true, true);
  Browser.msgBox("Đã tạo/cập nhật sheet Kế hoạch AIO Mettech (Bản Full Chi Tiết)!");
}
