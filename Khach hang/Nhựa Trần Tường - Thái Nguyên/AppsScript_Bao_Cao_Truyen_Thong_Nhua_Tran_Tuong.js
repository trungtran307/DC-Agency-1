function importBaoCaoNhuaTranTuong() {
  const sheetName = "Báo Cáo Nhựa Trần Tường";
  let ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear();
  }

  // Tiêu đề
  sheet.getRange("A1:B1").merge();
  sheet.getRange("A1").setValue("PHÂN TÍCH SWOT & GIẢI PHÁP TRUYỀN THÔNG MARKETING")
       .setFontWeight("bold")
       .setFontSize(16)
       .setHorizontalAlignment("center")
       .setBackground("#0C343D")
       .setFontColor("white");

  // Thông tin chung
  const infoData = [
    ["Khách hàng", "Anh Long - Nhựa Trần Tường ZCA (Thái Nguyên)"],
    ["Vấn đề", "Lượng khách tụt giảm 50-60% sau 2 ngày đăng bài và chạy quảng cáo."],
    ["Đơn vị tư vấn", "Đất Cảng Agency"]
  ];
  sheet.getRange(3, 1, infoData.length, 2).setValues(infoData);
  sheet.getRange(3, 1, infoData.length, 1).setFontWeight("bold").setBackground("#f3f3f3");

  // Dữ liệu Markdown tĩnh được parse (Mô phỏng nội dung)
  const markdownContent = `
## Danh sách các kênh của khách hàng
- [Fanpage Tổng Kho Nhựa ZCA - Thái Nguyên](https://www.facebook.com/trannhuathainguyen/?locale=vi_VN)
- [Fanpage Nhựa Trần Tường - Đại Từ](https://www.facebook.com/tuongnhuahaiphong)
- [Kênh TikTok @d.nha.nano](https://www.tiktok.com/@d.nha.nano)

## 1. Phân Tích SWOT
### 1.1. Strengths (Điểm mạnh)
- Quy mô lớn với 4 kho hàng (Phú Thọ & Thái Nguyên): Đây là lợi thế cạnh tranh tuyệt đối (USP) chứng minh tiềm lực cung ứng vật tư cực mạnh. [Google Maps Tổng Kho Nhựa ZCA](https://maps.app.goo.gl/LKBf4Zv69zdcaNpn7) đã có mặt trên bản đồ. Khách hàng sỉ/lẻ luôn yên tâm về nguồn hàng có sẵn và tốc độ vận chuyển.
- Đã có tệp người theo dõi tương đối tốt: Fanpage "Tổng Kho Nhựa ZCA" có hơn 4.2K Followers và Fanpage "Đại Từ" có 2.6K Followers. Đây là tệp khách hàng gốc rất quý giá để làm tệp Lookalike (tương tự) khi chạy Ads.
- Thông điệp bán hàng rõ ràng: Slogan "10 NĂM TRONG NGÀNH NHỰA", công khai giá ("giá từ 70k/m2"), và có đánh vào tâm lý địa phương ("Anh em Đại Từ khỏi phải đi xa nữa!") giúp tạo độ trust (uy tín) ngay từ ban đầu.
- Sản phẩm xu hướng: Nhựa ốp tường, trần nhựa nano đang là xu hướng thay thế sơn bả, thạch cao nhờ tính chống ẩm mốc, thi công nhanh, sạch sẽ.

### 1.2. Weaknesses (Điểm yếu)
- Google Maps bị báo "Đóng cửa vĩnh viễn": Đây là điểm yếu cực kỳ nghiêm trọng. Link [Google Maps Tổng Kho Nhựa ZCA](https://maps.app.goo.gl/LKBf4Zv69zdcaNpn7) hiện đang báo đóng cửa, khiến khách hàng tìm kiếm địa điểm sẽ cảm thấy mất uy tín và nghi ngờ doanh nghiệp đã ngừng hoạt động, gây thất thoát lượng lớn khách hàng tự nhiên.
- Nội dung thiếu tính kể chuyện (Storytelling) và thẩm mỹ: Hiện tại các Fanpage chủ yếu đăng ảnh nhà kho, xe chở hàng và sản phẩm theo hướng "công nghiệp". Thiếu vắng các câu chuyện cảm xúc, hình ảnh không gian sống cao cấp sau khi hoàn thiện.
- Lệ thuộc quảng cáo (Hết tiền là hết số): Dừng quảng cáo là tương tác giảm 50-60% ngay lập tức. Điều này chứng tỏ Fanpage chưa có "đề kháng" tự nhiên, tệp khách hàng chưa được nuôi dưỡng (Nurturing) đủ lâu để tự tìm đến.
- Nội dung mang tính chốt sale ngắn hạn: Các bài đăng đang thiên quá nhiều về chốt Sale (báo giá, kêu gọi mua hàng) thay vì trao giá trị chuyên sâu. Nội dung bán hàng có tuổi thọ rất ngắn (chỉ 1-2 ngày).
- Thiếu hệ thống phễu (Funnel): Chưa có quy trình chăm sóc lại những khách hàng đã tương tác ban đầu nhưng chưa ra quyết định (Retargeting).

### 1.3. Opportunities (Cơ hội)
- Nhu cầu cải tạo nhà cửa cao: Nhu cầu chống thấm mốc, làm mới không gian tại các tỉnh như Thái Nguyên/Hải Phòng luôn cao, đặc biệt vào các mùa mưa nồm.
- Sức mạnh của Short Video: Nền tảng TikTok và Facebook Reels đang cực kỳ ưu ái các video dạng "Biến hình" (Before/After) thi công nội thất.
- Thị trường ngách chưa ai làm thương hiệu: Rất ít đơn vị thi công nhựa ốp tường tại địa phương làm thương hiệu bài bản hay xây dựng thương hiệu cá nhân (Personal Branding).

### 1.4. Threats (Thách thức)
- Cạnh tranh giá: Khách hàng dễ bị lung lay bởi các đội thợ thi công tự do phá giá hoặc nguồn hàng trôi nổi giá rẻ.
- Chi phí quảng cáo tăng: CPM và tin nhắn rác trên Facebook ngày càng đắt đỏ và kém hiệu quả nếu chỉ chạy tệp rộng (Broad).

### 1.5. Phân Tích Đối Thủ Cạnh Tranh
- Đối thủ trực tiếp - Tổng kho tấm ốp nhựa Haroma: Là thương hiệu lớn có kênh phân phối bao phủ tại Thái Nguyên. Họ làm đa kênh cực mạnh với [Website](https://tamopnhua.vn/) và [Fanpage Facebook Haroma](https://www.facebook.com/haroma.vietnam/). Ưu điểm là làm nội dung rất chuyên nghiệp, tuy nhiên họ mang tính chất "tổng kho toàn quốc" nên tính "Local (Địa phương hóa)" không bằng Nhựa Trần Tường.
- Đối thủ trực tiếp - Nội thất Việt Ánh: Một cái tên lớn khác trong ngành vật tư nội thất nano có tệp khách rộng. [Website Việt Ánh](https://noithatvietanh.com.vn/). Khả năng cung ứng vật tư tốt nhưng độ phủ nhận diện thương hiệu cá nhân tại Thái Nguyên chưa phải là lợi thế tuyệt đối.
- Đối thủ gián tiếp (Đội thợ thi công tự do, thạch cao, sơn): Cạnh tranh về giá cực gắt. Đội thợ lẻ thường nhận giá rẻ hơn do không tốn chi phí mặt bằng, marketing. Thạch cao/Sơn vẫn là thói quen lâu đời của người dân.

## 2. Giải Pháp Truyền Thông Từ Đất Cảng Agency
### Vấn Đề Cốt Lõi:
Việc tụt 50-60% khách sau 2 ngày chạy Ads là biểu hiện của "Ad Fatigue" (Vắt kiệt nội dung quảng cáo) và đặc thù ngành nội thất: Khách không chốt ngay trong 1-2 ngày mà cần thời gian cân nhắc (1-3 tháng). Nếu chỉ tập trung hớt váng, bỏ qua khâu chăm sóc, anh Long sẽ luôn phải đốt tiền Ads để tìm người mới.

### 2.1. Giai Đoạn 1: Tái Cấu Trúc Nội Dung (Content Strategy)
- Công thức 70/30: Giảm tỷ lệ bài bán hàng trực tiếp xuống 30%. Tăng 70% nội dung trao giá trị: "So sánh nhựa nano và thạch cao", "Chi phí cải tạo phòng 20m2", "Cách nhận biết nhựa nguyên sinh".
- Series "Giải Cứu Nhà Ẩm Mốc" (Before/After): Tập trung vào định dạng Video Ngắn (Reels/TikTok). Quay lại cảnh nhà cũ nát được lột xác thành không gian sang trọng chỉ trong 1 ngày thi công. Định dạng này có khả năng Viral tự nhiên rất cao.

### 2.2. Giai Đoạn 2: Tối Ưu Quảng Cáo Phễu & Local SEO
- Quảng cáo theo vị trí (Location-based Ads): Tận dụng lợi thế 4 kho hàng, chạy quảng cáo phủ sóng toàn bộ bán kính xung quanh các kho ở Phú Thọ và Thái Nguyên với thông điệp "Kho hàng ngay gần nhà, miễn phí vận chuyển".
- Local SEO & Google Maps: Chuẩn hoá thông tin bản đồ (như link Google Maps hiện tại). Khi khách hàng tìm kiếm "nhựa ốp tường Phú Thọ" hay "trần nhựa Thái Nguyên", hệ thống 4 kho của anh Long sẽ hiển thị top 1 Google, kéo lượng khách tự nhiên đến tận nơi.
- Tầng 1 (Reach - Phễu trên): Chạy quảng cáo Lượt xem Video (Video Views) chi phí rẻ với các video chia sẻ kiến thức, Before/After để tiếp cận lượng lớn người ở địa phương.
- Tầng 2 (Retargeting - Phễu giữa): Chạy quảng cáo Tin Nhắn (Messages) chỉ nhắm mục tiêu lại những người đã xem trên 50% video ở Tầng 1. Tệp này đã có nhu cầu và biết đến Nhựa Trần Tường, tỷ lệ chốt sẽ cao hơn, chi phí rẻ hơn và không bị tụt nhanh.

### 2.3. Giai Đoạn 3: Xây Dựng Kênh TikTok Chuyên Nghiệp (Giải Pháp Từ Đất Cảng Agency)
- Đất Cảng Agency cung cấp giải pháp Quản trị kênh TikTok và Sản xuất Video Short trọn gói để giải quyết triệt để khâu "thiếu nội dung, thiếu thẩm mỹ" của Nhựa Trần Tường.
- Đội ngũ Media chuyên nghiệp sẽ lo từ A-Z: Lên kịch bản Before/After, quay dựng tại công trình Thái Nguyên, hậu kỳ bắt trend. Giúp kênh duy trì lượng video đều đặn mà anh Long không cần tự loay hoay.

### 2.4. Giai Đoạn 4: Xây Dựng Thương Hiệu Cá Nhân (Personal Branding)
- Đưa Anh Long lên sóng: Xây dựng hình ảnh Anh Long như một "Chuyên gia không gian sống". Trực tiếp Anh Long đứng trước ống kính tư vấn mộc mạc, đi khảo sát thực tế, bắt bệnh tường ẩm mốc.
- Hiệu quả: Khách hàng ở tỉnh rất thích "người thật việc thật". Mua hàng qua uy tín của ông chủ sẽ giúp chốt sale dễ dàng hơn nhiều so với một Fanpage vô hồn.

---

## 3. Bảng Giá Đầu Tư Dự Kiến (Giai Đoạn 1)

Dựa trên thực trạng và chiến lược khắc phục khẩn cấp các vấn đề (Mở lại Map, Xây kênh TikTok nội dung giá trị), Đất Cảng Agency đề xuất bảng giá triển khai Giai đoạn 1 như sau:

### 3.1. Hạng mục 1: Gói Sản xuất Nội dung Hàng tháng
Tập trung vào việc duy trì tần suất xuất hiện và xây dựng cộng đồng người theo dõi trên các nền tảng mạng xã hội.

| STT | Hạng mục (Sản phẩm/Dịch vụ) | Số lượng | Thành tiền | Ghi chú |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Quản trị kênh TikTok | 30 Ngày | 3.499.000 đ | Lên kịch bản, đăng bài, tối ưu hashtag chuẩn SEO (Chưa bao gồm quay dựng). |
| 2 | Quản trị Fanpage Facebook | 30 Ngày | 9.499.000 đ | Quản trị và phân phối 30 video/bài đăng lên nền tảng Facebook (Gói 2 - Nâng cao). |
| 3 | Sản xuất Video Short (Gói 2) | 30 Video | 20.099.000 đ | Đội Media Đất Cảng quay dựng trực tiếp tại công trình, hậu kỳ bắt trend Before/After. |
| Tổng Hạng mục 1 | | | 33.097.000 đ | |

### 3.2. Hạng mục 2: Gói Thương hiệu Đầu tư 1 Lần
Các hạng mục nền tảng, thiết lập tài sản số vững chắc cho doanh nghiệp.

| STT | Hạng mục (Sản phẩm/Dịch vụ) | Số lượng | Thành tiền | Ghi chú |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Khởi tạo & Đồng bộ Google Maps | 1 Điểm | 2.499.000 đ | Khởi tạo, xác minh, ghim vị trí kho chính, đồng bộ đa nền tảng (2.499.000đ/điểm). |
| 2 | Thiết kế Website (Gói cơ bản) | 1 Gói | 15.999.000 đ | Thiết kế Landing page/Website giới thiệu doanh nghiệp cơ bản, chuẩn SEO. |
| 3 | Từ khóa tối ưu AI cơ bản | 1 Gói | 10.000.000 đ | Ứng dụng AI phân tích và tối ưu bộ từ khóa tìm kiếm, tăng thứ hạng tự nhiên. |
| 4 | Chụp ảnh TMĐT (Gói cơ bản) | 50 ảnh | 3.199.000 đ | Kỹ thuật chụp nền trắng, tách nền chuẩn xác, hiển thị chi tiết vật liệu và tem mác (Tối ưu cho Website). |
| 5 | Thiết kế Logo & Nhận diện thương hiệu (Nâng cao) | 1 Gói | 8.499.000 đ | Thiết kế Logo (5 options), quy chuẩn đồ họa, hệ thống nhận diện văn phòng. |
| Tổng Hạng mục 2 | | | 40.196.000 đ | |

Ghi chú: Bảng giá ưu tiên giải quyết ngay điểm yếu tử huyệt (Google Maps bị đóng) và thiết lập mũi nhọn Marketing mới (TikTok Video Short) để không còn bị phụ thuộc vào Ads chốt đơn ngắn hạn.

### 3.3. Ngân sách Quảng cáo (Advertising)
Phần chi phí chạy quảng cáo được tách riêng, bao gồm ngân sách chi tiêu trực tiếp cho nền tảng và phí dịch vụ quản lý của Đất Cảng Agency (10% trên tổng ngân sách).

| STT | Hạng mục | Số lượng | Thành tiền | Ghi chú |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Ngân sách Quảng cáo (Đề xuất) | 30 Ngày | 20.000.000 đ | Ngân sách nạp trực tiếp cho nền tảng (thu hút tương tác, xây kênh thương hiệu). |
| 2 | Phí quản lý Quảng cáo (10%) | 1 Gói | 2.000.000 đ | Setup, A/B Testing, tối ưu hóa chiến dịch hàng ngày, báo cáo hiệu suất định kỳ. |
| Tổng ngân sách Quảng cáo | | | 22.000.000 đ | |

TỔNG CỘNG ĐẦU TƯ GIAI ĐOẠN 1: 95.293.000 VNĐ

---
*Tài liệu được biên soạn bởi Đất Cảng Agency - Giải pháp Marketing Thực Chiến.*
  `;

  const lines = markdownContent.trim().split('\n');
  let startRow = 8;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line === "") continue;

    // Rule 2: Markdown parser for Hyperlinks avoiding ':' split
    const linkRegex = /\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s\\)]+)\\)/gi;
    let hasLinks = linkRegex.test(line);
    linkRegex.lastIndex = 0;

    if (line.startsWith("## ")) {
      sheet.getRange(startRow, 1, 1, 2).merge();
      sheet.getRange(startRow, 1).setValue(line.replace("## ", ""))
           .setFontWeight("bold")
           .setFontSize(14)
           .setBackground("#e8e8e8");
      startRow++;
    } else if (line.startsWith("### ")) {
      sheet.getRange(startRow, 1, 1, 2).merge();
      sheet.getRange(startRow, 1).setValue(line.replace("### ", ""))
           .setFontWeight("bold")
           .setFontSize(12)
           .setFontColor("#0C343D");
      startRow++;
    } else if (line.startsWith("- ")) {
      // Implement parser rule to avoid splitting markdown links
      let colonIndex = -1;
      if (line.indexOf(":") !== -1 && !/\\[[^\\]]+\\]\\(https?:\\/\\//i.test(line)) {
         colonIndex = line.indexOf(":");
      } else if (line.indexOf(":") !== -1) {
         let tempColon = line.indexOf(":");
         let httpIndex = line.indexOf("http");
         if (tempColon < httpIndex) {
            colonIndex = tempColon;
         }
      }

      if (colonIndex !== -1 && colonIndex < 50) {
        let col1 = line.substring(2, colonIndex).trim();
        let col2 = line.substring(colonIndex + 1).trim();
        sheet.getRange(startRow, 1).setValue(col1).setFontWeight("bold");
        sheet.getRange(startRow, 2).setValue(col2); 
      } else {
        sheet.getRange(startRow, 1, 1, 2).merge();
        sheet.getRange(startRow, 1).setValue(line.replace("- ", "• "));
      }
      startRow++;
    } else {
      sheet.getRange(startRow, 1, 1, 2).merge();
      sheet.getRange(startRow, 1).setValue(line);
      startRow++;
    }
  }

  // Format cột
  sheet.setColumnWidth(1, 250);
  sheet.setColumnWidth(2, 600);
  
  // Rule 1: Use ; in formulas
  startRow++;
  sheet.getRange(startRow, 1).setValue("Website Link:");
  sheet.getRange(startRow, 2).setFormula('=HYPERLINK("https://www.facebook.com/trannhuathainguyen"; "Fanpage Nhựa Trần Tường")');
  
  // Wrap text
  sheet.getRange(1, 1, sheet.getMaxRows(), 2).setWrap(true).setVerticalAlignment("top");
}
