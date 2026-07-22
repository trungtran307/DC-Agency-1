// ==========================================
// CODE APPS SCRIPT IMPORT THỐNG KÊ ĐỘ ĐÔNG ĐÚC
// ==========================================

function importDoDongDucShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  let sheetName = "Thống Kê Độ Đông Đúc";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Thống Kê Độ Đông Đúc " + count;
    count++;
  }
  const sheet = spreadsheet.insertSheet(sheetName);
  
  const summaryValues = [
  [
    "Nhóm Mức Độ",
    "Điển Hình",
    "Số lượng",
    "Tỷ lệ"
  ],
  [
    "Rất Đông & Tấp Nập (Hot Spots)",
    "Mixue, Circle K, Quán Nhậu, Bệnh Viện Mắt...",
    "76",
    "48.4%"
  ],
  [
    "Khá Đông & Ổn Định (Lưu lượng tốt)",
    "Bún, Phở, Trà sữa, Thời trang, Cửa hàng tiện ích...",
    "54",
    "34.4%"
  ],
  [
    "Trung Bình & Khách Ngách (Chuyên biệt)",
    "Dịch vụ in ấn, Pháp lý, Sửa chữa, Nội thất, Khách sạn...",
    "11",
    "7.0%"
  ],
  [
    "Ít Dữ Liệu / Cần Khảo Sát Thêm",
    "Các quán nhỏ lẻ, chưa có thông tin rõ ràng...",
    "16",
    "10.2%"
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
    "Rất Đông & Tấp Nập (Hot Spots)",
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
    "7. Bánh Canh Cá Lóc Thượng Hạng (Tinh hoa ẩm thực cố đô Huế)"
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
    "16. Bánh Mỳ Sài Gòn Anh Tú"
  ],
  [
    "",
    "17. Bảo Long Vằn Thắn Mì"
  ],
  [
    "",
    "18. Alibaby (Baby & Luxury)"
  ],
  [
    "",
    "25. Dương Vũ (Mua bán trao đổi Ô tô, Xe máy)"
  ],
  [
    "",
    "27. Trung tâm Y tế Ngô Quyền (Bệnh viện Đa khoa Ngô Quyền)"
  ],
  [
    "",
    "30. Nhà Thuốc Pharmacity"
  ],
  [
    "",
    "33. Mali (Trà - Trà sữa - Café - Xôi xoài Thái Lan)"
  ],
  [
    "",
    "36. Thủy Chè Sầu Riêng"
  ],
  [
    "",
    "41. Lam Sơn Mart"
  ],
  [
    "",
    "42. Bún Bò Huế (Cơ sở 2)"
  ],
  [
    "",
    "43. For Lady Shop"
  ],
  [
    "",
    "47. Cầm Chả Mực (Cẩm Chả Mực)"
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
    "52. Bún Cù Kỳ - Bún Hải Sản Hạ Long"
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
    "60. Kem Tươi Tuyết Hồng"
  ],
  [
    "",
    "61. An Liên Bánh Mỳ Cay"
  ],
  [
    "",
    "63. D.HOME LUXURY (Interior Design)"
  ],
  [
    "",
    "65. Cơm Thố Anh Nguyễn"
  ],
  [
    "",
    "66. Bít Tết - Bánh Mỳ Chảo - Lẩu Lòng Bò"
  ],
  [
    "",
    "72. Quán Phương (Cơm Rang - Phở Bò)"
  ],
  [
    "",
    "73. AINI PET (Since 2017)"
  ],
  [
    "",
    "76. Bún Cá Cay (Cô Thu - Bánh Mỳ Cay, Bánh Bao)"
  ],
  [
    "",
    "77. Xưởng In Gia Công Quảng Cáo TRƯỜNG PHÚC"
  ],
  [
    "",
    "78. Tung Thủy (Bún Riêu Cua Sài Gòn)"
  ],
  [
    "",
    "80. Mây Pet (Trạm Dịch Vụ Thú Cưng)"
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
    "86. LUUFIT (Private Training)"
  ],
  [
    "",
    "87. Ngân Hàng Chính Sách Xã Hội (VBSP) - Phòng Giao Dịch Quận Ngô Quyền"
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
    "90. Phở Bò - Cơm Rang - Bún Bò Huế (Hoàng Long)"
  ],
  [
    "",
    "94. Caro Coffee"
  ],
  [
    "",
    "96. Hoa Lâm (Công ty TNHH Thương mại và Dịch vụ Hoa Lâm)"
  ],
  [
    "",
    "99. Bò - Nầm Nướng Xèo Xèo (Lẩu Tom Yum Best Seller)"
  ],
  [
    "",
    "101. BADASS"
  ],
  [
    "",
    "104. Bún Đậu Chang"
  ],
  [
    "",
    "105. 186 BIKES (Cửa hàng xe đạp chính hãng)"
  ],
  [
    "",
    "106. Dũng Bò (Nướng Đường Phố)"
  ],
  [
    "",
    "107. Bánh Thành Đạt (No.195)"
  ],
  [
    "",
    "111. Cửa hàng CALLME.streetstyle (Biển ghi: \"CÁ... MÈ\" / \"CAFE ME\")"
  ],
  [
    "",
    "113. Bò Nướng Đức Huy (Chuyên Đêm - Bò Sốt Me)"
  ],
  [
    "",
    "114. Huy Tuấn Veston (Tailor)"
  ],
  [
    "",
    "117. Cô Dung Bánh Đa Cua"
  ],
  [
    "",
    "118. Anh Hoàn Music Box"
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
    "126. Bánh Mì Chảo - Bò Bít Tết"
  ],
  [
    "",
    "128. Nhiên Quán (Hủ tiếu Nam Vang - Bún Thái Sài Gòn - Mỳ Ếch Măng Cay)"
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
    "136. Soulea andmore (Tiệm trà & coffee) / CAFE 280"
  ],
  [
    "",
    "143. Coffee & More Chill Pub (Opium Chill Bar)"
  ],
  [
    "",
    "146. Công Ty Luật TNHH Niềm Tin Công Lý / BUNS"
  ],
  [
    "",
    "149. Trung Tâm Bồi Dưỡng Kiến Thức Cát Khánh"
  ],
  [
    "",
    "150. Điểm Trạm Y Tế Gia Viên (Ủy Ban Nhân Dân Phường Gia Viên)"
  ],
  [
    "",
    "151. HMK Eyewear"
  ],
  [
    "",
    "153. Bệnh viện Mắt Quốc Tế Việt - Nga Hải Phòng"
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
    "Khá Đông & Ổn Định (Lưu lượng tốt)",
    ""
  ],
  [
    "",
    "2. TITI PHAM Patisserie"
  ],
  [
    "",
    "5. Lẩu Nướng Đêm Việt Cường (Đồ Nhậu Đồng Quê Bình Dân)"
  ],
  [
    "",
    "6. Nhà In Minh Nhật (In Màu - In Phun Khổ Lớn)"
  ],
  [
    "",
    "10. Minh Ngọc (Made in Vietnam)"
  ],
  [
    "",
    "14. Ngọc Yumi"
  ],
  [
    "",
    "19. Bún Đậu Mơ - Bánh Tráng Cuốn Thịt Heo (Cuốn Ngon - CS2)"
  ],
  [
    "",
    "24. Ếch Cay - Súp Lươn (Cháo Ếch Singapore Lê Lợi - Cơ sở 2)"
  ],
  [
    "",
    "28. Giặt Là Hoàn Cầu (Giặt Khô Là Hơi)"
  ],
  [
    "",
    "29. Chè Huế Đặc Sản"
  ],
  [
    "",
    "32. Buffet Nem Nướng Nha Trang Em Út (Cơ sở 2)"
  ],
  [
    "",
    "34. Năm Năm Juice (Nước ép - Trà trái cây - Sinh tố)"
  ],
  [
    "",
    "37. Vịt Tỷ Bà Da Giòn Suri (Cơ sở 8)"
  ],
  [
    "",
    "39. Tiệm Bánh Cuốn Xôi Tròn (Nguyễn Gia)"
  ],
  [
    "",
    "40. Công Ty TNHH Kinh Doanh Vàng Bạc Kim Hiền"
  ],
  [
    "",
    "44. HACOM (Chuỗi sửa chữa điện thoại - Laptop - Gaming)"
  ],
  [
    "",
    "45. Momby (Thời Trang Trẻ Em)"
  ],
  [
    "",
    "49. Bún Mắm - Bún Bò Huế (Chay - CSR)"
  ],
  [
    "",
    "53. Bún Vịt - Tiết Canh Vịt"
  ],
  [
    "",
    "55. The Bingsu Coffee (Kem Tuyết Hàn Quốc - Cơ sở 2)"
  ],
  [
    "",
    "62. Beauty Spa Tú Anh"
  ],
  [
    "",
    "64. Bún Cá Cay - Bánh Đa Cua - Miến Trộn Hải Sản"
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
    "69. Bà Minh Bánh Đa - Bún Miến"
  ],
  [
    "",
    "70. Thẩm Mỹ Công Nghệ Cao Thu Hoài"
  ],
  [
    "",
    "71. Châm Anh Fruits"
  ],
  [
    "",
    "81. Công Ty Luật TNHH Lâm Giang Và Cộng Sự"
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
    "93. Trang Thor Boutique"
  ],
  [
    "",
    "95. L'Amour (L'amour Store HN)"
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
    "100. Vàng Hiệp Phương (Mua Bán - Trao Đổi Vàng 18K - 24K)"
  ],
  [
    "",
    "102. 3A (3A Perfumerie)"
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
    "115. MOI Cà Phê"
  ],
  [
    "",
    "119. Sinh Thành Nội Thất 213"
  ],
  [
    "",
    "122. SHOCO (Hệ thống giày dép nam nữ)"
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
    "135. Xí Nghiệp Tập Thể Thương Binh Quang Minh"
  ],
  [
    "",
    "138. Cafe Muối (Classic Coffee Art)"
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
    "142. TUNG STORE"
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
    "148. Nhóp Nhép (Bánh Mỳ Muối Ớt)"
  ],
  [
    "",
    "152. CHILLA Hair & Matcha"
  ],
  [
    "",
    "154. Bia Hà Nội - Hải Dương / Lẩu Nướng Suri Plus+"
  ],
  [
    "",
    "155. Quán Chuột Hải Sản Tự Nướng Rất Sương (Ăn Vặt Sài Gòn - Nướng - Lẩu Cua Bể)"
  ],
  [
    "Trung Bình & Khách Ngách (Chuyên biệt)",
    ""
  ],
  [
    "",
    "8. Quán Minh Huy (Bia Hơi Hải Phòng - Lẩu Nướng Đêm)"
  ],
  [
    "",
    "23. Phòng Khám 18 Lê Lợi (Khám Và Điều Trị Các Bệnh Sản Phụ Khoa)"
  ],
  [
    "",
    "31. Quán Café / BM Bánh Mì (Giải Khát - Trà Cúc)"
  ],
  [
    "",
    "35. Tuấn Dũng - Trần Huy (Hỗ trợ tài chính, Mua bán - Cho thuê ô tô - xe máy)"
  ],
  [
    "",
    "50. Mạnh Phố CS2 - Bánh Mỳ Ngon Doner Kebab"
  ],
  [
    "",
    "75. Cốm CAFE - TRÀ CÚC"
  ],
  [
    "",
    "79. Hiệu May Tống Nguyễn (Chuyên Âu Phục Nam)"
  ],
  [
    "",
    "103. Thiệp Cưới Loan Phương"
  ],
  [
    "",
    "112. Nhà Thuốc Bảo Long"
  ],
  [
    "",
    "116. Công ty TNHH Thương mại Xây dựng Vạn Xuân"
  ],
  [
    "",
    "137. Đại Lý Siamgas Tâm Chinh"
  ],
  [
    "Ít Dữ Liệu / Cần Khảo Sát Thêm",
    ""
  ],
  [
    "",
    "4. Bia Vũ Hương (Bia Hơi Hải Phòng)"
  ],
  [
    "",
    "9. Thu Mua Đồng Nhôm Sắt Vụn Đồ Điện Cũ"
  ],
  [
    "",
    "15. Báp Xiaolin (Tea & Fresh Fruit)"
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
    "22. Kính Mắt Long"
  ],
  [
    "",
    "26. Công Ty Cổ Phần Toa Xe Hải Phòng"
  ],
  [
    "",
    "38. Cháo Dinh Dưỡng Viết Cường"
  ],
  [
    "",
    "46. Thủy 39 (Bánh Mỳ Cay - Chè Đỗ Đen - Chè Thập Cẩm)"
  ],
  [
    "",
    "54. Bún Vịt - Tiết Canh Vịt"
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
    "74. Giầy Việt Xuất Âu"
  ],
  [
    "",
    "129. Trà Cúc 245 (Cafe Nguyên Chất - Trà Trái Cây Ủ Lạnh)"
  ],
  [
    "",
    "139. Cửa Hàng Hưng Việt (Mua Bán Trao Đổi Các Loại Xe Máy)"
  ],
  [
    "",
    "145. Cửa Hàng VEST (Vest - Đóng tiền là... Thợ Màu)"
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
    sheet.getRange(startRow, 1, 1, 1).setValue("DANH SÁCH CHI TIẾT THEO MỨC ĐỘ ĐÔNG ĐÚC").setFontWeight("bold").setFontSize(14);
    
    const headerRow = startRow + 1;
    sheet.getRange(headerRow, 1, 1, 2).setValues([["Mức Độ Đông Đúc", "Cửa Hàng"]]);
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
