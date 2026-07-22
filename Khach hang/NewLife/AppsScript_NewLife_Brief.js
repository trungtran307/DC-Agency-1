function createNewLifeBriefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = 'Brief Khách Hàng';
  var sheet = ss.getSheetByName(sheetName);
  
  if (sheet) {
    ss.deleteSheet(sheet);
  }
  sheet = ss.insertSheet(sheetName);

  sheet.setColumnWidth(1, 400); // Cột A: Hạng mục khảo sát
  sheet.setColumnWidth(2, 400); // Cột B: Yêu cầu chi tiết
  sheet.setColumnWidth(3, 400); // Cột C: Nội dung phản hồi từ Client

  var data = [
    ['CLIENT BRIEFING - THƯƠNG HIỆU: NewLife', '', ''],
    ['', '', ''],
    ['Hạng mục khảo sát', 'Yêu cầu chi tiết', 'Nội dung phản hồi từ Client'],
    ['I. THÔNG TIN CHUNG THƯƠNG HIỆU (GENERAL BRAND INFORMATION)', '', ''],
    ['', 'Tên doanh nghiệp/Thương hiệu', 'NewLife'],
    ['', 'Sản phẩm/Ngành hàng kinh doanh', 'Phòng tập, phòng trị liệu đau cơ'],
    ['', 'Website/Fanpage hiện tại (nếu có)', ''],
    ['', 'Thông tin người đại diện làm việc', ''],
    ['', 'Họ và tên', 'Anh Toản'],
    ['', 'Chức vụ', ''],
    ['', 'Số điện thoại & Email', '0961006166'],
    ['II. 5 TRỤ CỘT NỘI DUNG BRIEF CỐT LÕI (THE 5 PILLARS)', '', ''],
    ['1. Mục tiêu Chiến dịch (Business & Campaign Objectives)', '', ''],
    ['', 'Chỉ số đo lường (KPI) mong muốn cụ thể', 'Lead'],
    ['2. Sản phẩm & Lợi thế Cạnh tranh Độc nhất (Product & USP)', '', ''],
    ['', 'Mô tả ngắn về sản phẩm/dịch vụ cốt lõi', 'Sản phẩm trị liệu kết hợp với tập luyện để cải thiện các vấn đề về đau cơ, đau mỏi vai gáy, đau khớp, đau do tập luyện, ...'],
    ['', 'Lợi thế bán hàng độc nhất (USP - Unique Selling Proposition)', 'Cam kết chữa lành tận gốc nhờ Lộ trình 3 trong 1 (Trị liệu bị động + Tập chủ động + Dinh dưỡng). Không gian chuẩn Clinic thể thao/y khoa.'],
    ['', 'Bảng giá bán/Phân khúc giá', 'Lộ trình kết hợp giữa tập, trị liệu, dinh dưỡng. Cam kết hiệu quả'],
    ['', 'Điểm yếu/Rào cản của sản phẩm (nếu có)', 'Giá thành cao do tính chất dịch vụ đặc thù, kén khách'],
    ['3. Chân dung Khách hàng Mục tiêu (Target Audience)', '', ''],
    ['', 'Nhóm đối tượng chính (B2C / B2B)', 'Những người muốn cải thiện các vấn đề về đau cơ, đau mỏi vai gáy, đau khớp, đau do tập luyện, ...'],
    ['', 'Đặc điểm nhân khẩu học', 'Dân văn phòng/Doanh nhân ngồi nhiều & Người chơi thể thao/trung niên bị chấn thương, đau khớp mãn tính.'],
    ['', 'Độ tuổi', '35+'],
    ['', 'Khu vực địa lý', 'Hải Phòng'],
    ['', 'Thu nhập', '> 15 triệu'],
    ['', 'Nỗi đau thầm kín (Pain Points) khi mua sản phẩm cùng loại trên thị trường', 'Chữa/massage nhiều nơi chỉ đỡ tạm thời, không khỏi dứt điểm. Sợ bị bẻ khớp sai lệch nguy hiểm. Lười vận động/thiếu thời gian.'],
    ['', 'Mong muốn/Kỳ vọng lớn nhất (Desires)', 'Phục hồi 100% phong độ, phương pháp chữa khoa học dứt điểm. Không gian sang trọng xứng tầm, lộ trình rõ ràng, không bị chèo kéo.'],
    ['4. Bối cảnh Thị trường & Đối thủ Cạnh tranh (Competitors & Market Context)', '', ''],
    ['', 'Top 3 đối thủ cạnh tranh trực tiếp', ''],
    ['', '1. **[Đối thủ 1]', 'Hồi Spa Đông Y Hải Phòng'],
    ['', 'Điểm mạnh', 'Chạy quảng cáo mạnh, nội dung phong phú, truyền thông khá đồng bộ'],
    ['', 'Website', ''],
    ['', 'Fanpage', '=HYPERLINK("https://www.facebook.com/hoispadongyhaiphong"; "https://www.facebook.com/hoispadongyhaiphong")'],
    ['', '2. **[Đối thủ 2]', 'Dưỡng Sinh Trị Liệu Hải Phòng - QueenPearl Luxury Spa'],
    ['', 'Điểm mạnh', 'Quảng cáo rất mạnh, Content làm có chủ đích, có website chuyên nghiệp, là cơ sở của một chuỗi thương hiệu spa, có cả kênh tiktok, youtube'],
    ['', 'Website', '=HYPERLINK("https://queenvietnam.com"; "https://queenvietnam.com")'],
    ['', 'Fanpage', ''],
    ['', '3. **[Đối thủ 3]', 'Trị Liệu Dưỡng Sinh Hải Phòng'],
    ['', 'Điểm mạnh', ''],
    ['', 'Website', ''],
    ['', 'Fanpage', '=HYPERLINK("https://www.facebook.com/profile.php?id=61566958903334"; "https://www.facebook.com/profile.php?id=61566958903334")'],
    ['', 'Sự khác biệt lớn nhất doanh nghiệp muốn định vị trước đối thủ', 'Định vị là Trung tâm Phục hồi Cơ bắp & Trị liệu Thể thao (Chuyên gia phục hồi) thay vì Spa xoa bóp thư giãn.'],
    ['5. Ngân sách & Ràng buộc Chiến dịch (Budget & Constraints)', '', ''],
    ['', 'Tổng ngân sách dự kiến (cho quảng cáo và sản xuất)', ''],
    ['', 'Thời gian mong muốn triển khai', ''],
    ['', 'Ràng buộc đặc thù khác (nếu có)', ''],
    ['III. YÊU CẦU VỀ SÁNG TẠO & PHONG CÁCH (CREATIVE DIRECTION & TONE OF VOICE)', '', ''],
    ['', 'Quy chuẩn nhận diện thương hiệu số (nếu có)', ''],
    ['', 'Màu sắc chủ đạo', ''],
    ['', 'Yêu cầu logo', ''],
    ['', 'Cấm kỵ của thương hiệu (Brand Don\'ts)', ''],
    ['', 'Nội dung/Từ ngữ không được dùng', 'Không dùng từ ngữ định vị kiểu "Cô thợ massage", "Spa Đông Y xoa bóp giá rẻ"'],
    ['', 'Quy định hình ảnh', 'Show case study thực tế, khám tư thế posture, tập luyện 1-1']
  ];

  sheet.getRange(1, 1, data.length, 3).setValues(data);

  // Định dạng
  sheet.getRange('A1:C1').merge().setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setBackground('#2980b9').setFontColor('#ffffff');
  
  sheet.getRange('A3:C3').setFontWeight('bold').setBackground('#34495e').setFontColor('#ffffff').setHorizontalAlignment('center');

  var headers = ['A4:C4', 'A12:C12', 'A48:C48'];
  for (var i = 0; i < headers.length; i++) {
    sheet.getRange(headers[i]).merge().setFontWeight('bold').setFontSize(12).setBackground('#ecf0f1').setFontColor('#2c3e50');
  }

  var subHeaders = ['A13:C13', 'A15:C15', 'A20:C20', 'A28:C28', 'A43:C43'];
  for (var j = 0; j < subHeaders.length; j++) {
    sheet.getRange(subHeaders[j]).merge().setFontWeight('bold').setFontStyle('italic').setBackground('#fdfbf7');
  }

  sheet.getRange('B5:B53').setFontWeight('bold');

  sheet.getRange('C5:C11').setBackground('#fffdeb');
  sheet.getRange('C14:C14').setBackground('#fffdeb');
  sheet.getRange('C16:C19').setBackground('#fffdeb');
  sheet.getRange('C21:C27').setBackground('#fffdeb');
  sheet.getRange('C29:C42').setBackground('#fffdeb');
  sheet.getRange('C44:C46').setBackground('#fffdeb');
  sheet.getRange('C49:C53').setBackground('#fffdeb');

  sheet.getRange('A3:C53').setBorder(true, true, true, true, true, true);
  sheet.getRange('A3:C53').setVerticalAlignment('middle').setWrap(true);
  
  SpreadsheetApp.flush();
}
