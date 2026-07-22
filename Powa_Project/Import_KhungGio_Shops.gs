// ==========================================
// CODE APPS SCRIPT IMPORT THỐNG KÊ KHUNG GIỜ KHÁCH ĐÔNG
// ==========================================

function importPeakHoursShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  let sheetName = "Thống Kê Khung Giờ";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Thống Kê Khung Giờ " + count;
    count++;
  }
  const sheet = spreadsheet.insertSheet(sheetName);
  
  const summaryValues = [
  [
    "Khung Giờ Đỉnh Điểm",
    "Điển Hình",
    "Số lượng",
    "Tỷ lệ"
  ],
  [
    "Sáng & Đi làm (06h00 - 09h00)",
    "Ăn sáng nhanh, Bánh mì, Cháo...",
    "17",
    "10.8%"
  ],
  [
    "Trưa (11h00 - 13h30)",
    "Cơm, Ăn trưa văn phòng...",
    "3",
    "1.9%"
  ],
  [
    "Chiều & Tan tầm (16h00 - 18h30)",
    "Trà sữa, Ăn vặt, Tạp hóa, Tiện lợi...",
    "18",
    "11.5%"
  ],
  [
    "Tối & Mua sắm (19h00 - 22h00)",
    "Thời trang, Lẩu nướng, Cafe, Bia...",
    "60",
    "38.2%"
  ],
  [
    "Đêm Khuya (Sau 22h00)",
    "Nhậu đêm, Pub, 24/7...",
    "4",
    "2.5%"
  ],
  [
    "Giờ Hành Chính & Cả Ngày",
    "Y tế, Ngân hàng, Sửa chữa, Dịch vụ...",
    "55",
    "35.0%"
  ],
  [
    "Tổng Cộng",
    "",
    "157",
    "100%"
  ]
];
  const listValues = [
  [
    "Sáng & Đi làm (06h00 - 09h00)",
    ""
  ],
  [
    "",
    "16. Bánh Mỳ Sài Gòn Anh Tú"
  ],
  [
    "",
    "17. Bảo Long Vằn Thắn Mì"
  ],
  [
    "",
    "24. Ếch Cay - Súp Lươn (Cháo Ếch Singapore Lê Lợi - Cơ sở 2)"
  ],
  [
    "",
    "38. Cháo Dinh Dưỡng Viết Cường"
  ],
  [
    "",
    "42. Bún Bò Huế (Cơ sở 2)"
  ],
  [
    "",
    "49. Bún Mắm - Bún Bò Huế (Chay - CSR)"
  ],
  [
    "",
    "52. Bún Cù Kỳ - Bún Hải Sản Hạ Long"
  ],
  [
    "",
    "53. Bún Vịt - Tiết Canh Vịt"
  ],
  [
    "",
    "54. Bún Vịt - Tiết Canh Vịt"
  ],
  [
    "",
    "56. Bún chả Dũng Thuỷ (Cơ sở 2)"
  ],
  [
    "",
    "57. Dung Thủy Cơ Sở 2 (Bún Chả Quạt - Chả Nem)"
  ],
  [
    "",
    "64. Bún Cá Cay - Bánh Đa Cua - Miến Trộn Hải Sản"
  ],
  [
    "",
    "69. Bà Minh Bánh Đa - Bún Miến"
  ],
  [
    "",
    "76. Bún Cá Cay (Cô Thu - Bánh Mỳ Cay, Bánh Bao)"
  ],
  [
    "",
    "78. Tung Thủy (Bún Riêu Cua Sài Gòn)"
  ],
  [
    "",
    "104. Bún Đậu Chang"
  ],
  [
    "",
    "128. Nhiên Quán (Hủ tiếu Nam Vang - Bún Thái Sài Gòn - Mỳ Ếch Măng Cay)"
  ],
  [
    "Trưa (11h00 - 13h30)",
    ""
  ],
  [
    "",
    "65. Cơm Thố Anh Nguyễn"
  ],
  [
    "",
    "72. Quán Phương (Cơm Rang - Phở Bò)"
  ],
  [
    "",
    "90. Phở Bò - Cơm Rang - Bún Bò Huế (Hoàng Long)"
  ],
  [
    "Chiều & Tan tầm (16h00 - 18h30)",
    ""
  ],
  [
    "",
    "15. Báp Xiaolin (Tea & Fresh Fruit)"
  ],
  [
    "",
    "19. Bún Đậu Mơ - Bánh Tráng Cuốn Thịt Heo (Cuốn Ngon - CS2)"
  ],
  [
    "",
    "29. Chè Huế Đặc Sản"
  ],
  [
    "",
    "36. Thủy Chè Sầu Riêng"
  ],
  [
    "",
    "39. Tiệm Bánh Cuốn Xôi Tròn (Nguyễn Gia)"
  ],
  [
    "",
    "46. Thủy 39 (Bánh Mỳ Cay - Chè Đỗ Đen - Chè Thập Cẩm)"
  ],
  [
    "",
    "47. Cầm Chả Mực (Cẩm Chả Mực)"
  ],
  [
    "",
    "50. Mạnh Phố CS2 - Bánh Mỳ Ngon Doner Kebab"
  ],
  [
    "",
    "60. Kem Tươi Tuyết Hồng"
  ],
  [
    "",
    "61. An Liên Bánh Mỳ Cay"
  ],
  [
    "",
    "71. Châm Anh Fruits"
  ],
  [
    "",
    "107. Bánh Thành Đạt (No.195)"
  ],
  [
    "",
    "117. Cô Dung Bánh Đa Cua"
  ],
  [
    "",
    "126. Bánh Mì Chảo - Bò Bít Tết"
  ],
  [
    "",
    "148. Nhóp Nhép (Bánh Mỳ Muối Ớt)"
  ],
  [
    "",
    "155. Quán Chuột Hải Sản Tự Nướng Rất Sương (Ăn Vặt Sài Gòn - Nướng - Lẩu Cua Bể)"
  ],
  [
    "",
    "156. Circle K"
  ],
  [
    "",
    "157. Mixue (Ice Cream & Tea)"
  ],
  [
    "Tối & Mua sắm (19h00 - 22h00)",
    ""
  ],
  [
    "",
    "4. Bia Vũ Hương (Bia Hơi Hải Phòng)"
  ],
  [
    "",
    "5. Lẩu Nướng Đêm Việt Cường (Đồ Nhậu Đồng Quê Bình Dân)"
  ],
  [
    "",
    "8. Quán Minh Huy (Bia Hơi Hải Phòng - Lẩu Nướng Đêm)"
  ],
  [
    "",
    "10. Minh Ngọc (Made in Vietnam)"
  ],
  [
    "",
    "11. 9482 Coffee & Tea (Lựa chọn thế hệ mới / Classic Coffee House)"
  ],
  [
    "",
    "12. Kính Mắt Bảo Minh"
  ],
  [
    "",
    "13. Mỳ Cay 7 Cấp Độ (Mỳ cay Redsun)"
  ],
  [
    "",
    "14. Ngọc Yumi"
  ],
  [
    "",
    "22. Kính Mắt Long"
  ],
  [
    "",
    "30. Nhà Thuốc Pharmacity"
  ],
  [
    "",
    "31. Quán Café / BM Bánh Mì (Giải Khát - Trà Cúc)"
  ],
  [
    "",
    "32. Buffet Nem Nướng Nha Trang Em Út (Cơ sở 2)"
  ],
  [
    "",
    "33. Mali (Trà - Trà sữa - Café - Xôi xoài Thái Lan)"
  ],
  [
    "",
    "34. Năm Năm Juice (Nước ép - Trà trái cây - Sinh tố)"
  ],
  [
    "",
    "40. Công Ty TNHH Kinh Doanh Vàng Bạc Kim Hiền"
  ],
  [
    "",
    "43. For Lady Shop"
  ],
  [
    "",
    "45. Momby (Thời Trang Trẻ Em)"
  ],
  [
    "",
    "48. Chicken Plus 0515 (Gà Rán Hàn Quốc)"
  ],
  [
    "",
    "51. Bé Mập Since 2008"
  ],
  [
    "",
    "55. The Bingsu Coffee (Kem Tuyết Hàn Quốc - Cơ sở 2)"
  ],
  [
    "",
    "58. HanA (Accessories & More)"
  ],
  [
    "",
    "59. Vũ Hiền (Chuyên Thiết Kế Thời Trang)"
  ],
  [
    "",
    "66. Bít Tết - Bánh Mỳ Chảo - Lẩu Lòng Bò"
  ],
  [
    "",
    "67. Mint HOUSE"
  ],
  [
    "",
    "68. Biti's"
  ],
  [
    "",
    "74. Giầy Việt Xuất Âu"
  ],
  [
    "",
    "75. Cốm CAFE - TRÀ CÚC"
  ],
  [
    "",
    "82. Shop THỌ HẰNG (Đại lý dệt may Khatoco)"
  ],
  [
    "",
    "83. Bò Cuốn Cuộn (Bò cuốn lá lốt)"
  ],
  [
    "",
    "84. ELISE (Thời Trang)"
  ],
  [
    "",
    "85. SEOUL (Mì Cay 7 Cấp Độ Hàn Quốc / Lẩu Kim Chi - Lẩu Thái)"
  ],
  [
    "",
    "88. Lẩu 1 Người (Single Hotpot)"
  ],
  [
    "",
    "89. Ló Lô Quán (Lẩu - Nướng Chill Chill)"
  ],
  [
    "",
    "93. Trang Thor Boutique"
  ],
  [
    "",
    "94. Caro Coffee"
  ],
  [
    "",
    "95. L'Amour (L'amour Store HN)"
  ],
  [
    "",
    "99. Bò - Nầm Nướng Xèo Xèo (Lẩu Tom Yum Best Seller)"
  ],
  [
    "",
    "100. Vàng Hiệp Phương (Mua Bán - Trao Đổi Vàng 18K - 24K)"
  ],
  [
    "",
    "101. BADASS"
  ],
  [
    "",
    "106. Dũng Bò (Nướng Đường Phố)"
  ],
  [
    "",
    "108. 2Cafe (Coffee - Trà Cúc)"
  ],
  [
    "",
    "109. Café LE PHARE"
  ],
  [
    "",
    "110. Bò Nướng (Bò Sốt Me Nướng Lụi)"
  ],
  [
    "",
    "111. Cửa hàng CALLME.streetstyle (Biển ghi: \"CÁ... MÈ\" / \"CAFE ME\")"
  ],
  [
    "",
    "112. Nhà Thuốc Bảo Long"
  ],
  [
    "",
    "114. Huy Tuấn Veston (Tailor)"
  ],
  [
    "",
    "115. MOI Cà Phê"
  ],
  [
    "",
    "120. Café 214"
  ],
  [
    "",
    "121. Wang Dae Ji Premium (Nhà hàng nướng Hàn Quốc)"
  ],
  [
    "",
    "122. SHOCO (Hệ thống giày dép nam nữ)"
  ],
  [
    "",
    "129. Trà Cúc 245 (Cafe Nguyên Chất - Trà Trái Cây Ủ Lạnh)"
  ],
  [
    "",
    "136. Soulea andmore (Tiệm trà & coffee) / CAFE 280"
  ],
  [
    "",
    "138. Cafe Muối (Classic Coffee Art)"
  ],
  [
    "",
    "142. TUNG STORE"
  ],
  [
    "",
    "145. Cửa Hàng VEST (Vest - Đóng tiền là... Thợ Màu)"
  ],
  [
    "",
    "146. Công Ty Luật TNHH Niềm Tin Công Lý / BUNS"
  ],
  [
    "",
    "151. HMK Eyewear"
  ],
  [
    "",
    "152. CHILLA Hair & Matcha"
  ],
  [
    "",
    "153. Bệnh viện Mắt Quốc Tế Việt - Nga Hải Phòng"
  ],
  [
    "",
    "154. Bia Hà Nội - Hải Dương / Lẩu Nướng Suri Plus+"
  ],
  [
    "Đêm Khuya (Sau 22h00)",
    ""
  ],
  [
    "",
    "1. Quán Nhậu Mửng (Nướng - Lẩu - Nhậu Xuyên Đêm)"
  ],
  [
    "",
    "3. Đức Anh Quán (Bia Hơi Hải Phòng - Bia Chai - Lẩu Nướng)"
  ],
  [
    "",
    "113. Bò Nướng Đức Huy (Chuyên Đêm - Bò Sốt Me)"
  ],
  [
    "",
    "143. Coffee & More Chill Pub (Opium Chill Bar)"
  ],
  [
    "Giờ Hành Chính & Cả Ngày",
    ""
  ],
  [
    "",
    "2. TITI PHAM Patisserie"
  ],
  [
    "",
    "6. Nhà In Minh Nhật (In Màu - In Phun Khổ Lớn)"
  ],
  [
    "",
    "7. Bánh Canh Cá Lóc Thượng Hạng (Tinh hoa ẩm thực cố đô Huế)"
  ],
  [
    "",
    "9. Thu Mua Đồng Nhôm Sắt Vụn Đồ Điện Cũ"
  ],
  [
    "",
    "18. Alibaby (Baby & Luxury)"
  ],
  [
    "",
    "20. Cửa Hàng Trang Hậu"
  ],
  [
    "",
    "21. Minh Hiếu Mobile"
  ],
  [
    "",
    "23. Phòng Khám 18 Lê Lợi (Khám Và Điều Trị Các Bệnh Sản Phụ Khoa)"
  ],
  [
    "",
    "25. Dương Vũ (Mua bán trao đổi Ô tô, Xe máy)"
  ],
  [
    "",
    "26. Công Ty Cổ Phần Toa Xe Hải Phòng"
  ],
  [
    "",
    "27. Trung tâm Y tế Ngô Quyền (Bệnh viện Đa khoa Ngô Quyền)"
  ],
  [
    "",
    "28. Giặt Là Hoàn Cầu (Giặt Khô Là Hơi)"
  ],
  [
    "",
    "35. Tuấn Dũng - Trần Huy (Hỗ trợ tài chính, Mua bán - Cho thuê ô tô - xe máy)"
  ],
  [
    "",
    "37. Vịt Tỷ Bà Da Giòn Suri (Cơ sở 8)"
  ],
  [
    "",
    "41. Lam Sơn Mart"
  ],
  [
    "",
    "44. HACOM (Chuỗi sửa chữa điện thoại - Laptop - Gaming)"
  ],
  [
    "",
    "62. Beauty Spa Tú Anh"
  ],
  [
    "",
    "63. D.HOME LUXURY (Interior Design)"
  ],
  [
    "",
    "70. Thẩm Mỹ Công Nghệ Cao Thu Hoài"
  ],
  [
    "",
    "73. AINI PET (Since 2017)"
  ],
  [
    "",
    "77. Xưởng In Gia Công Quảng Cáo TRƯỜNG PHÚC"
  ],
  [
    "",
    "79. Hiệu May Tống Nguyễn (Chuyên Âu Phục Nam)"
  ],
  [
    "",
    "80. Mây Pet (Trạm Dịch Vụ Thú Cưng)"
  ],
  [
    "",
    "81. Công Ty Luật TNHH Lâm Giang Và Cộng Sự"
  ],
  [
    "",
    "86. LUUFIT (Private Training)"
  ],
  [
    "",
    "87. Ngân Hàng Chính Sách Xã Hội (VBSP) - Phòng Giao Dịch Quận Ngô Quyền"
  ],
  [
    "",
    "91. My Tuyen Salon & Academy"
  ],
  [
    "",
    "92. HEAD Chiến Thắng (Trung Tâm Bảo Hành Honda)"
  ],
  [
    "",
    "96. Hoa Lâm (Công ty TNHH Thương mại và Dịch vụ Hoa Lâm)"
  ],
  [
    "",
    "97. Sun Wine (Nhà Nhập Khẩu Phân Phối Độc Quyền)"
  ],
  [
    "",
    "98. Duy Nguyen (Chuyên Tóc Nữ)"
  ],
  [
    "",
    "102. 3A (3A Perfumerie)"
  ],
  [
    "",
    "103. Thiệp Cưới Loan Phương"
  ],
  [
    "",
    "105. 186 BIKES (Cửa hàng xe đạp chính hãng)"
  ],
  [
    "",
    "116. Công ty TNHH Thương mại Xây dựng Vạn Xuân"
  ],
  [
    "",
    "118. Anh Hoàn Music Box"
  ],
  [
    "",
    "119. Sinh Thành Nội Thất 213"
  ],
  [
    "",
    "123. COTI (Đồ chơi - Xe đạp trẻ em)"
  ],
  [
    "",
    "124. Minh Thu Hair Studio"
  ],
  [
    "",
    "125. Đại Phát In - Quảng Cáo"
  ],
  [
    "",
    "127. Joni (Nến Thơm - Tinh Dầu & Quà Tặng)"
  ],
  [
    "",
    "130. ECOVACS TINECO (Đại lý phân phối ủy quyền chính hãng)"
  ],
  [
    "",
    "131. DREAME / MI HOME.VN / XIAOMI"
  ],
  [
    "",
    "132. AURA (Gội Đầu - Chà Gót - Nối Mi - Massage Cổ Vai Gáy)"
  ],
  [
    "",
    "133. MI HOME.VN (Xiaomi Authorized Store)"
  ],
  [
    "",
    "134. In Đại Thắng (Thiệp Cưới Đại Thắng)"
  ],
  [
    "",
    "135. Xí Nghiệp Tập Thể Thương Binh Quang Minh"
  ],
  [
    "",
    "137. Đại Lý Siamgas Tâm Chinh"
  ],
  [
    "",
    "139. Cửa Hàng Hưng Việt (Mua Bán Trao Đổi Các Loại Xe Máy)"
  ],
  [
    "",
    "140. VẠN XUÂN HOTEL"
  ],
  [
    "",
    "141. Đại Lý Sữa VINAMILK"
  ],
  [
    "",
    "144. Nội Thất The One (Công ty TNHH Thương Mại Minh Tuấn)"
  ],
  [
    "",
    "147. ĐỨC LỘC APPLE (Mua Bán Sửa Chữa iPhone Chính Hãng)"
  ],
  [
    "",
    "149. Trung Tâm Bồi Dưỡng Kiến Thức Cát Khánh"
  ],
  [
    "",
    "150. Điểm Trạm Y Tế Gia Viên (Ủy Ban Nhân Dân Phường Gia Viên)"
  ]
];
  
  // Write Summary Table
  if (summaryValues.length > 0) {
    sheet.getRange(1, 1, 1, 1).setValue("BẢNG TÓM TẮT").setFontWeight("bold").setFontSize(14);
    const sumRange = sheet.getRange(2, 1, summaryValues.length, 4);
    sumRange.setValues(summaryValues);
    sheet.getRange(2, 1, 1, 4).setFontWeight("bold").setBackground("#e6f2ff").setHorizontalAlignment("center");
    sheet.getRange(summaryValues.length + 1, 1, 1, 4).setFontWeight("bold").setBackground("#fff2cc");
    sheet.getRange(3, 3, summaryValues.length - 1, 2).setHorizontalAlignment("center");
  }
  
  // Write Details List
  if (listValues.length > 0) {
    let startRow = summaryValues.length + 4;
    sheet.getRange(startRow, 1, 1, 1).setValue("DANH SÁCH CHI TIẾT THEO KHUNG GIỜ").setFontWeight("bold").setFontSize(14);
    
    const headerRow = startRow + 1;
    sheet.getRange(headerRow, 1, 1, 2).setValues([["Khung Giờ Đỉnh Điểm", "Cửa Hàng"]]);
    sheet.getRange(headerRow, 1, 1, 2).setFontWeight("bold").setBackground("#e2efda");
    
    const listRange = sheet.getRange(headerRow + 1, 1, listValues.length, 2);
    listRange.setValues(listValues);
    
    for (let i = 0; i < listValues.length; i++) {
      if (listValues[i][0] !== "") {
        sheet.getRange(headerRow + 1 + i, 1, 1, 2).setFontWeight("bold").setBackground("#f8cbad");
      }
    }
    
    sheet.getRange(headerRow + 1, 1, listValues.length, 2).setWrap(true);
  }
  
  sheet.setColumnWidth(1, 250);
  sheet.setColumnWidth(2, 350);
  sheet.setColumnWidth(3, 100);
  sheet.setColumnWidth(4, 100);
}
