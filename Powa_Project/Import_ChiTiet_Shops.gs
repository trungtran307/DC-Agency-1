// ==========================================
// CODE APPS SCRIPT IMPORT DỮ LIỆU CHI TIẾT
// ==========================================

const MARKDOWN_DATA = `# Danh sách cửa hàng chi tiết (Khách hàng Powa)

**1. Quán Nhậu Mửng (Nướng - Lẩu - Nhậu Xuyên Đêm)**
- **Địa chỉ:** Số 1 Lê Lợi, Quận Ngô Quyền, TP. Hải Phòng
- **SĐT:** 0933 052 468
- **Ảnh tham chiếu:** [20260701_144154.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144154.jpg)
- **Lĩnh vực:** Quán nhậu bình dân, ẩm thực về đêm, chuyên hải sản, đồ nướng, lẩu.
- **Lưu lượng khách:** Rất đông đúc, nhộn nhịp về đêm, đặc biệt thu hút giới trẻ. Nổi tiếng và viral trên Tiktok/Facebook.
- **Google Maps:** Chưa có
- **Facebook:** [Fanpage Mửng](https://www.facebook.com/p/Qu%C3%A1n-nh%E1%BA%ADu-M%E1%BB%ACNG-s%E1%BB%91-1-L%C3%AA-L%E1%BB%A3i-61584914962154/)
- **Tiktok:** Chưa có

**2. TITI PHAM Patisserie**
- **Địa chỉ:** 02 Lê Lợi, Q. Ngô Quyền, Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161057.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161057.jpg)
- **Lĩnh vực:** Tiệm bánh ngọt (Patisserie / Bakery)
- **Lưu lượng khách:** Khá đông và ổn định. Cao điểm từ 13h - 21h. Đánh giá cực cao (4.7 sao/150 review).
- **Google Maps:** [TiTi Pham Patisserie](https://www.google.com/maps/place/TITI+PHAM+Patisserie+02+L%C3%AA+L%E1%BB%A3i+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x314a7b005c63d8a1:0xf55f525c31e24966)
- **Facebook:** [TITI PHAM - PATISSERIE](https://www.facebook.com/p/TITI-PHAM-PATISSERIE-61572779733435/)
- **Tiktok:** [TITI PHAM CAKE](https://www.tiktok.com/@titiphamcakehp)

**3. Đức Anh Quán (Bia Hơi Hải Phòng - Bia Chai - Lẩu Nướng)**
- **Địa chỉ:** Đối diện số 04 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 0766 321 641 - 0766 101 287
- **Ảnh tham chiếu:** [20260701_144154.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144154.jpg)
- **Lĩnh vực:** Quán nhậu đêm bình dân, bia hơi, lẩu nướng (hơn 150 món).
- **Lưu lượng khách:** Khách quen ổn định, đông khách nhậu đêm (đến 3h sáng). Nổi tiếng qua truyền miệng trong các hội nhóm ẩm thực Hải Phòng.
- **Google Maps:** [Quán Nhậu Đức Anh](https://www.google.com/maps/place/Qu%C3%A1n+Nh%E1%BA%ADu+%C4%90%E1%BB%A9c+Anh/data=!4m2!3m1!1s0x0:0xdaa745ef50efb568)
- **Facebook:** [FB Lã Tuyết Mai](https://www.facebook.com/mai.la.5205)
- **Tiktok:** Chưa có

**4. Bia Vũ Hương (Bia Hơi Hải Phòng)**
- **Địa chỉ:** Số 4 Lê Lợi, Gia Viên, TP. Hải Phòng
- **SĐT:** 0334 055 775
- **Ảnh tham chiếu:** [20260701_144154.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144154.jpg)
- **Lĩnh vực:** Quán Nhậu / Quán Bia Hơi bình dân.
- **Lưu lượng khách:** Chưa có thông tin trên mạng (Quán kinh doanh kiểu truyền thống địa phương, không có dấu vết trên internet).
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**5. Lẩu Nướng Đêm Việt Cường (Đồ Nhậu Đồng Quê Bình Dân)**
- **Địa chỉ:** Số 4 Lê Lợi, Gia Viên, TP. Hải Phòng
- **SĐT:** 0944 534 135
- **Ảnh tham chiếu:** [20260701_144239.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144239.jpg)
- **Lĩnh vực:** Quán lẩu nướng vỉa hè bình dân (chuyên món đồng quê).
- **Lưu lượng khách:** Khá ổn định, thu hút khách trẻ và khách nhậu đêm. Tương tác trên Facebook nhỏ (khoảng 300 người theo dõi).
- **Google Maps:** Chưa có
- **Facebook:** [Lẩu nướng Việt Cường](https://www.facebook.com/Laudemvietcuong/)
- **Tiktok:** Chưa có

**6. Nhà In Minh Nhật (In Màu - In Phun Khổ Lớn)**
- **Địa chỉ:** 4 Lê Lợi, Ngô Quyền, Hải Phòng
- **SĐT:** 0762.050.697
- **Ảnh tham chiếu:** [20260703_161057.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161057.jpg)
- **Lĩnh vực:** In ấn, Thiết kế & Quảng cáo (in phun khổ lớn, decal, thiệp cưới).
- **Lưu lượng khách:** Khá đông và ổn định. Fanpage uy tín với hơn 6.000 người theo dõi, Google Maps 4.5/5 sao.
- **Google Maps:** [In Minh Nhật Hải Phòng](https://www.google.com/maps/place/In+Minh+Nh%E1%BA%ADt+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x0:0x3e18b7116494adc7)
- **Facebook:** [Fanpage In Minh Nhật](https://www.facebook.com/inminhnhathp/)
- **Tiktok:** Chưa có

**7. Bánh Canh Cá Lóc Thượng Hạng (Tinh hoa ẩm thực cố đô Huế)**
- **Địa chỉ:** Số 4 Lê Lợi, Gia Viên, HP
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161057.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161057.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bánh canh cá lóc đặc sản).
- **Lưu lượng khách:** Rất đông khách nhờ vị trí đắc địa (ngã 6 Lê Lợi) và truyền thông mạnh trên Tiktok qua các Food Reviewer.
- **Google Maps:** [Link Bản Đồ](https://www.google.com/maps/place/B%C3%A1nh+Canh+C%C3%A1+L%C3%B3c+Th%C6%B0%E1%BB%A3ng+H%E1%BA%A1ng+4+L%C3%AA+L%E1%BB%A3i+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x314a7b0008b87725:0xa80f0fd6a0bce674)
- **Facebook:** [Fanpage Bánh Canh Cá Lóc](https://www.facebook.com/p/Bánh-Canh-Cá-Lóc-Thượng-Hạng-04-Lê-Lợi-100091053464066/)
- **Tiktok:** Chưa có

**8. Quán Minh Huy (Bia Hơi Hải Phòng - Lẩu Nướng Đêm)**
- **Địa chỉ:** Số 6 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 0368.044.569
- **Ảnh tham chiếu:** [20260703_161057.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161057.jpg)
- **Lĩnh vực:** Quán bia hơi bình dân, lẩu nướng đêm.
- **Lưu lượng khách:** Chưa có thông tin trên mạng (Không có dấu vết online, khả năng là quán nhậu vỉa hè truyền thống).
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**9. Thu Mua Đồng Nhôm Sắt Vụn Đồ Điện Cũ**
- **Địa chỉ:** 6 Lê Lợi (Có vẻ nằm xen kẽ hoặc sai số vì xung quanh là 14 Lê Lợi)
- **SĐT:** 0948.232.452 - 0812.665.689 - 0225.383.6418
- **Ảnh tham chiếu:** [20260703_161022.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161022.jpg)
- **Lĩnh vực:** Thu mua phế liệu, đồ điện tử/điện lạnh cũ.
- **Lưu lượng khách:** Chưa có thông tin trên mạng (Cơ sở thu mua nhỏ lẻ địa phương).
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**10. Minh Ngọc (Made in Vietnam)**
- **Địa chỉ:** Số 6 Lê Lợi - HP
- **SĐT:** 0934.229.331
- **Ảnh tham chiếu:** [20260703_161055.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161055.jpg)
- **Lĩnh vực:** Cửa hàng thời trang / Hàng tiêu dùng (Thời Trang Minh Ngọc / Made in Vietnam).
- **Lưu lượng khách:** Mức độ quan tâm ổn định. Fanpage có 2.3K lượt theo dõi, hoạt động đều.
- **Google Maps:** Chưa có
- **Facebook:** [Thời Trang Minh Ngọc](https://www.facebook.com/shopminhngoc.6leloi)
- **Tiktok:** Chưa có

**11. 9482 Coffee & Tea (Lựa chọn thế hệ mới / Classic Coffee House)**
- **Địa chỉ:** 8B Lê Lợi
- **SĐT:** 0934.615.065
- **Ảnh tham chiếu:** [20260703_161055.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161055.jpg)
- **Lĩnh vực:** Quán Cà phê / F&B.
- **Lưu lượng khách:** Đông đúc và thu hút giới trẻ. Lưu lượng ổn định, thường đông khách vào buổi tối và cuối tuần.
- **Google Maps:** [Quán Coffee 9482](https://www.google.com/maps/place/Qu%C3%A1n+Coffee+9482/data=!4m2!3m1!1s0x0:0x49d5c93c62fbc02b)
- **Facebook:** [Fanpage 9482 Coffee & Tea](https://www.facebook.com/100054427542998)
- **Tiktok:** Chưa có

**12. Kính Mắt Bảo Minh**
- **Địa chỉ:** (Khu vực gần 10 Lê Lợi)
- **SĐT:** 0936.739.336
- **Ảnh tham chiếu:** [20260703_161042.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161042.jpg)
- **Lĩnh vực:** Cửa hàng Kính mắt.
- **Lưu lượng khách:** Khá ổn định, thường đông đúc vào tầm 19:00 các ngày cuối tuần (Thứ Bảy).
- **Google Maps:** [Kính Mắt Bảo Minh](https://www.google.com/maps/place/C%E1%BB%ADa+H%C3%A0ng+K%C3%ADnh+M%E1%BA%AFt+B%E1%BA%A3o+Minh/data=!4m2!3m1!1s0x0:0xc1c57b6ff8a7b02a?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** [Fanpage Kính Mắt Bảo Minh](https://www.facebook.com/100063618096307/?locale=vi_VN)
- **Tiktok:** Chưa có

**13. Mỳ Cay 7 Cấp Độ (Mỳ cay Redsun)**
- **Địa chỉ:** 10 Lê Lợi - Hải Phòng
- **SĐT:** 0962.894.981
- **Ảnh tham chiếu:** [20260703_161042.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161042.jpg)
- **Lĩnh vực:** Nhà hàng / Quán ăn (chuyên Mỳ cay Hàn Quốc).
- **Lưu lượng khách:** Cực kỳ đông khách. Nổi bật với 1.845 lượt đánh giá trên Google Maps, giờ cao điểm thường vào 19:00 tối mỗi ngày.
- **Google Maps:** [Mỳ cay Redsun](https://www.google.com/maps/place/M%E1%BB%B3+cay+Redsun+7+c%E1%BA%A5p+%C4%91%E1%BB%99+L%C3%AA+l%E1%BB%A3i/data=!4m2!3m1!1s0x0:0x5a3757170cc08eda?sa=X&ved=1t:2428&ictx=111&cshid=1783167570713784)
- **Facebook:** [Mỳ cay redsun 10 Lê Lợi](https://www.facebook.com/p/M%E1%BB%B3-cay-redsun-s%E1%BB%91-10-L%C3%AA-L%E1%BB%A3i-61555830077719/)
- **Tiktok:** Chưa có

**14. Ngọc Yumi**
- **Địa chỉ:** 10A Lê Lợi - Gia Viên - Hải Phòng
- **SĐT:** 0583.422.999
- **Ảnh tham chiếu:** [20260703_161042.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161042.jpg)
- **Lĩnh vực:** Shop thời trang nữ (Hàng Quảng Châu).
- **Lưu lượng khách:** Bán hàng chủ yếu qua mạng xã hội (Facebook/Tiktok) với lượng khách quen ổn định. Các video giới thiệu trên Facebook có độ tương tác khá tốt (>2.100 view).
- **Google Maps:** Chưa có
- **Facebook:** [Ngọc Yumi (Ngọc Mí)](https://www.facebook.com/Yumi240695)
- **Tiktok:** [Ngọc Yumi Tiktok](https://www.tiktok.com/@ngoc.yumi)

**15. Báp Xiaolin (Tea & Fresh Fruit)**
- **Địa chỉ:** (Khu vực 10A Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161055.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161055.jpg)
- **Lĩnh vực:** Quán trà sữa / Nước ép trái cây tươi (Tea & Fresh Fruit).
- **Lưu lượng khách:** Chưa có thông tin trên mạng (Không tìm thấy dấu vết online, có thể là quán nhỏ mới mở hoặc tên thương hiệu chưa phổ biến trên internet).
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**16. Bánh Mỳ Sài Gòn Anh Tú**
- **Địa chỉ:** 14D Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161022.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161022.jpg)
- **Lĩnh vực:** Tiệm bánh mì / Đồ ăn nhanh.
- **Lưu lượng khách:** Rất đông khách và nổi tiếng. Có lượng đơn ổn định trên ShopeeFood/Foody với đánh giá 4.6/5 sao ("Quán Yêu Thích"). Có nhiều video review trên Tiktok.
- **Google Maps:** Chưa có
- **Facebook:** [Bánh Mì Sài Gòn "Anh Tú" Chính Hiệu](https://www.facebook.com/p/B%C3%A1nh-M%C3%AC-S%C3%A0i-G%C3%B2n-Anh-T%C3%BA-Ch%C3%ADnh-Hi%E1%BB%87u-61576752897971/)
- **Tiktok:** Chưa có

**17. Bảo Long Vằn Thắn Mì**
- **Địa chỉ:** 14B Lê Lợi - HP
- **SĐT:** 0313.550.449
- **Ảnh tham chiếu:** [20260703_161022.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161022.jpg)
- **Lĩnh vực:** Quán ăn gia đình / Quán Mỳ Vằn Thắn.
- **Lưu lượng khách:** Rất đông khách. Thường xuyên được review trên các hội nhóm ẩm thực. Giờ cao điểm buổi tối (khoảng 19h) luôn đông đúc nhộn nhịp.
- **Google Maps:** [Mỳ Vằn Thắn Bảo Long](https://www.google.com/maps/place/Qu%C3%A1n+M%E1%BB%B3+V%E1%BA%B1n+Th%E1%BA%AFn+B%E1%BA%A3o+Long/data=!4m2!3m1!1s0x0:0xecb2fbbc2ba7bd97)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**18. Alibaby (Baby & Luxury)**
- **Địa chỉ:** 14A Lê Lợi (Cập nhật từ bản đồ)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161022.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161022.jpg)
- **Lĩnh vực:** Cửa hàng Mẹ và Bé (Chuyên đồ sơ sinh cao cấp).
- **Lưu lượng khách:** Rất phổ biến và nổi tiếng (Fanpage >59.8K followers, Tiktok >5.3K). Lượng khách tại cửa hàng duy trì đều đặn và đông nhất vào lúc 19:00 hàng ngày.
- **Google Maps:** [Alibaby 14A Lê Lợi](https://www.google.com/maps/place/Alibaby+-+%C4%90%E1%BB%93+S%C6%A1+Sinh+Cao+C%E1%BA%A5p/@20.8606802,106.694761,15z/data=!4m6!3m5!1s0x314a7b3b19c649e1:0x1054dee30c8b7ece!8m2!3d20.8606802!4d106.694761!16s%2Fg%2F11pzm9jh4b)
- **Facebook:** [Fanpage Alibaby](https://www.facebook.com/dososinhcaocap)
- **Tiktok:** [Tiktok Alibaby](https://www.tiktok.com/@alibaby.dososinhcaocap)

**19. Bún Đậu Mơ - Bánh Tráng Cuốn Thịt Heo (Cuốn Ngon - CS2)**
- **Địa chỉ:** 16 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 0338.310.979
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bún đậu mắm tôm & Bánh tráng cuốn thịt heo).
- **Lưu lượng khách:** Khá đông và ổn định. Không gian quán nhỏ nhưng lượng bill/đơn hàng xuất ra rất nhiều, khách quen ủng hộ nhiệt tình.
- **Google Maps:** Chưa có
- **Facebook:** [Fanpage Cuốn Ngon](https://www.facebook.com/61585168640504)
- **Tiktok:** [Tiktok Chủ Quán (Nguyễn Hạnh)](https://www.tiktok.com/@nguyn.hnh.0979)

**20. Cửa Hàng Trang Hậu**
- **Địa chỉ:** (Khu vực 16 Lê Lợi)
- **SĐT:** 0913.082.078
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)
- **Lĩnh vực:** Cửa hàng tư nhân (Chưa rõ lĩnh vực).
- **Lưu lượng khách:** Chưa có thông tin trên mạng (Không tìm thấy điểm bán mang tên này trên internet ở khu vực này, có thể là quán đã đổi chủ hoặc shop nhỏ địa phương).
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**21. Minh Hiếu Mobile**
- **Địa chỉ:** 16 Lê Lợi, Hải Phòng
- **SĐT:** 0967.404.529
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)
- **Lĩnh vực:** Cửa hàng Điện thoại di động (Mobile).
- **Lưu lượng khách:** Chưa có thông tin trên mạng (Không tìm thấy địa điểm kinh doanh mang tên này ở khu vực 16 Lê Lợi trên internet, có thể đã chuyển đi hoặc đổi chủ).
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**22. Kính Mắt Long**
- **Địa chỉ:** (Khu vực 16-18 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)
- **Lĩnh vực:** Cửa hàng Kính mắt.
- **Lưu lượng khách:** Chưa có thông tin trên mạng (Dường như không có footprint online cho quán kính mắt này tại đường Lê Lợi).
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**23. Phòng Khám 18 Lê Lợi (Khám Và Điều Trị Các Bệnh Sản Phụ Khoa)**
- **Địa chỉ:** 18 Lê Lợi (Lưu ý: Theo thông tin mới nhất trên Fanpage, phòng khám hiện đã chuyển cơ sở về BH 0621 Vinhomes Imperia, Hải Phòng).
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160940.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160940.jpg)
- **Lĩnh vực:** Phòng khám chuyên khoa (Sản phụ khoa).
- **Lưu lượng khách:** Phòng khám không tập trung nhiều vào marketing online (tương tác mạng xã hội rất thấp). Lượng khách chủ yếu duy trì nhờ khách quen địa phương hoặc truyền miệng.
- **Google Maps:** Chưa có
- **Facebook:** [Phòng khám sản phụ khoa 18 Lê Lợi](https://www.facebook.com/p/Ph%C3%B2ng-kh%C3%A1m-s%E1%BA%A3n-ph%E1%BB%A5-khoa-18-L%C3%AA-L%E1%BB%A3i-H%E1%BA%A3i-ph%C3%B2ng-100063983414111/)
- **Tiktok:** Chưa có

**24. Ếch Cay - Súp Lươn (Cháo Ếch Singapore Lê Lợi - Cơ sở 2)**
- **Địa chỉ:** 18 Lê Lợi - Hải Phòng
- **SĐT:** 035.601.5904 - 0934.347.607
- **Ảnh tham chiếu:** [20260703_160940.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160940.jpg)
- **Lĩnh vực:** Quán ăn / Nhà hàng (Cháo ếch Singapore, súp lươn).
- **Lưu lượng khách:** Khách vừa phải và ổn định. Hoạt động chủ yếu từ 15h chiều đến 23h30 đêm, quen thuộc cho nhu cầu ăn tối và ăn đêm, ít khi bị quá tải.
- **Google Maps:** [Cháo Ếch Singapore 18 Lê Lợi](https://www.google.com/maps/place/Ch%C3%A1o+%E1%BA%BFch+Singapore/data=!4m2!3m1!1s0x314a7b5852b27f87:0xa27456ebc6105659)
- **Facebook:** [Fanpage Cháo ếch (CS2)](https://www.facebook.com/p/Ch%C3%A1o-%E1%BA%BFch-ng%C3%A3-4-c%C3%A1t-c%E1%BB%A5t-100054519547066/)
- **Tiktok:** Chưa có

**25. Dương Vũ (Mua bán trao đổi Ô tô, Xe máy)**
- **Địa chỉ:** 18 Lê Lợi - Hải Phòng
- **SĐT:** 0888.32.6789
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)
- **Lĩnh vực:** Mua bán trao đổi Ô tô, Xe máy (Chuyên xe máy biển số đẹp, xe tay ga).
- **Lưu lượng khách:** Khá tốt và tấp nập. Tài khoản Facebook cá nhân có hơn 2.5K bạn bè, thường xuyên đăng bài trao đổi mua bán xe và tag khách hàng, cho thấy độ uy tín nhất định.
- **Google Maps:** Chưa có
- **Facebook:** [Profile Dương Vũ](https://www.facebook.com/profile.php?id=61578237217999)
- **Tiktok:** Chưa có

**26. Công Ty Cổ Phần Toa Xe Hải Phòng**
- **Địa chỉ:** Số 20 Lê Lợi, Phường Gia Viên, Quận Ngô Quyền, Thành phố Hải Phòng
- **SĐT:** 0225.3921.408
- **Ảnh tham chiếu:** 
- **Lĩnh vực:** Cơ khí (sửa chữa toa xe đường sắt) / Bất động sản.
- **Lưu lượng khách:** Chưa có thông tin. Theo dữ liệu bản đồ, địa chỉ 20 Lê Lợi hiện chỉ là "Công trình xây dựng", và trụ sở chính của công ty đã được báo cáo là đóng cửa vĩnh viễn trên Maps.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có


**27. Trung tâm Y tế Ngô Quyền (Bệnh viện Đa khoa Ngô Quyền)**
- **Địa chỉ:** Số 21 Lê Lợi - P. Gia Viên - TP. Hải Phòng
- **SĐT:** 0225.3855.381
- **Ảnh tham chiếu:** [20260701_144450.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144450.jpg)
- **Lĩnh vực:** Cơ sở y tế / Bệnh viện Đa khoa.
- **Lưu lượng khách:** Khá đông đúc, đây là khu vực hoạt động chính của Bệnh viện Đa khoa Ngô Quyền, phục vụ lượng lớn bệnh nhân đến khám chữa bệnh hàng ngày.
- **Google Maps:** Chưa có (Chỉ có định vị tại cơ sở Phạm Minh Đức)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**28. Giặt Là Hoàn Cầu (Giặt Khô Là Hơi)**
- **Địa chỉ:** 22 Lê Lợi
- **SĐT:** 0313.286.167
- **Ảnh tham chiếu:** [20260703_160940.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160940.jpg)
- **Lĩnh vực:** Dịch vụ giặt ủi (Giặt khô là hơi).
- **Lưu lượng khách:** Khá đông khách. Theo dữ liệu Google Maps, lưu lượng khách đông nhất vào khoảng 7h-8h sáng và 16h-17h chiều.
- **Google Maps:** [Giặt Khô Là Hơi Hoàn Cầu](https://www.google.com/maps/place/Gi%E1%BA%B7t+kh%C3%B4+l%C3%A0+h%C6%A1i+Ho%C3%A0n+C%E1%BA%A7u/data=!4m2!3m1!1s0x0:0x2340721c95e47de6)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**29. Chè Huế Đặc Sản**
- **Địa chỉ:** 24 Lê Lợi
- **SĐT:** 0905.909.709 - 0934.747.419
- **Ảnh tham chiếu:** [20260703_160906.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160906.jpg)
- **Lĩnh vực:** Nhà hàng / Quán chè (Ẩm thực Huế).
- **Lưu lượng khách:** Quán đông khách, được đánh giá 4.1 sao trên Google Maps. Lượng tương tác trên Facebook và Tiktok (qua các video review) rất ổn định.
- **Google Maps:** [Chè Huế Đặc Sản 24 Lê Lợi](https://www.google.com/maps/place/Ch%C3%A8+Hu%E1%BA%BF+%C4%90%E1%BA%B7c+S%E1%BA%A3n+24+L%C3%AA+L%E1%BB%A3i,+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x314a7aec55555555:0x86b6a548bad8ef5c?sa=X&ved=1t:242&ictx=111)
- **Facebook:** [Fanpage Chè Huế 24 Lê Lợi](https://www.facebook.com/100054675990072/)
- **Tiktok:** [Tiktok Review Chè Huế](https://www.tiktok.com/@tungbaland/video/7305338857346583810)

**30. Nhà Thuốc Pharmacity**
- **Địa chỉ:** (Khu vực 24 Lê Lợi)
- **SĐT:** 1800.6821
- **Ảnh tham chiếu:** [20260703_160906.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160906.jpg)
- **Lĩnh vực:** Nhà thuốc (Pharmacy).
- **Lưu lượng khách:** Khá tốt, cao điểm thường hơi đông đúc vào khoảng 20:00 tối cuối tuần. Các khung giờ khác lượng khách duy trì ở mức bình thường.
- **Google Maps:** [Nhà Thuốc Pharmacity 24 Lê Lợi](https://www.google.com/maps/place/Nh%C3%A0+thu%E1%BB%91c+Pharmacity/data=!4m2!3m1!1s0x0:0x5dc207caed9d9b2a)
- **Facebook:** [Pharmacity VN](https://www.facebook.com/PharmacityVN)
- **Tiktok:** [Tiktok Pharmacity](https://www.tiktok.com/@pharmacityvn)

**31. Quán Café / BM Bánh Mì (Giải Khát - Trà Cúc)**
- **Địa chỉ:** 27B Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)
- **Lĩnh vực:** F&B (Quán Cafe, Bánh Mì, Giải khát, Trà Cúc).
- **Lưu lượng khách:** Chưa có thông tin. Có khả năng đây là quán nhỏ vỉa hè, vì trên Google Maps tại 27B hiện chủ yếu nổi bật các ghim của quán ăn vặt khác (Xôi thịt Cô Tuyên, Điện nước Thịnh Tú).
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**32. Buffet Nem Nướng Nha Trang Em Út (Cơ sở 2)**
- **Địa chỉ:** 27E Lê Lợi
- **SĐT:** 0392.633.940
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)
- **Lĩnh vực:** Nhà hàng / Quán ăn (Buffet nem nướng).
- **Lưu lượng khách:** Khá đông khách. Quán sở hữu mức giá rất rẻ (buffet 49k/người) nên thu hút mạnh học sinh sinh viên. Các bài review trên hội nhóm FB và video Tiktok (hơn 225.000 lượt xem) cho thấy sự phổ biến lớn của cơ sở này.
- **Google Maps:** Chưa có (Chưa có ghim chính thức)
- **Facebook:** Chưa có (Chỉ có các bài review trong hội nhóm)
- **Tiktok:** Chưa có (Chỉ có video review từ các kênh Food Reviewer)

**33. Mali (Trà - Trà sữa - Café - Xôi xoài Thái Lan)**
- **Địa chỉ:** 27D Lê Lợi
- **SĐT:** 0396.420.616
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)
- **Lĩnh vực:** Quán cà phê / Trà sữa / Tráng miệng (nổi bật Xôi xoài Thái Lan).
- **Lưu lượng khách:** Hoạt động rất tốt và nổi trên mạng xã hội. Fanpage hơn 1.400 người theo dõi, Google Maps 4.3 sao, có tài khoản TikTok riêng và nhiều video review đạt mốc 60.000 lượt xem. Lượng khách (nhất là giới trẻ) đến quán rất đông đúc và ổn định.
- **Google Maps:** [Mali - Tea, Coffee and Dessert](https://www.google.com/maps/place/Mali+-+Tea,+Coffee+and+Dessert/data=!4m2!3m1!1s0x0:0x7ca78c709988028b)
- **Facebook:** [Mali - Tea, Coffee & Dessert](https://www.facebook.com/p/Mali-Tea-Coffee-Dessert-61557647764314)
- **Tiktok:** [Tiktok @mali_haiphong](https://www.tiktok.com/@mali_haiphong)

**34. Năm Năm Juice (Nước ép - Trà trái cây - Sinh tố)**
- **Địa chỉ:** 27 Lê Lợi - Q. Ngô Quyền - Hải Phòng
- **SĐT:** 0934.34.3986
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)
- **Lĩnh vực:** Quán nước ép, trà trái cây tươi, sinh tố và cà phê.
- **Lưu lượng khách:** Khá ổn định, đạt 5.0/5 sao trên Google Maps. Quán chủ yếu bán mang đi (take-away) do diện tích nhỏ. Khách thường đông nhất vào buổi tối (khoảng 20h). Tên chính xác trên các nền tảng mạng xã hội và bản đồ là "Nước ép Nấm Nấm".
- **Google Maps:** [Nước ép Nấm Nấm](https://www.google.com/maps/place/N%C6%B0%E1%BB%9Bc+%C3%A9p+N%E1%BA%A5m+N%E1%BA%A5m/data=!4m2!3m1!1s0x0:0x4060e72e9c6992a8)
- **Facebook:** [Nấm Nấm](https://www.facebook.com/nam.nam.531933/)
- **Tiktok:** Chưa có

**35. Tuấn Dũng - Trần Huy (Hỗ trợ tài chính, Mua bán - Cho thuê ô tô - xe máy)**
- **Địa chỉ:** 27 Lê Lợi
- **SĐT:** 0903 04 9999 - 0707 46 9999 - 0769 07 6789
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)
- **Lĩnh vực:** Hỗ trợ tài chính / Cầm đồ / Cho thuê xe máy.
- **Lưu lượng khách:** Rất thấp hoặc không có dấu ấn online (0 đánh giá trên bản đồ). Địa chỉ 27 Lê Lợi chủ yếu được biết đến nhiều hơn bởi các quán Chè. Cơ sở tài chính này có khả năng chỉ là điểm giao dịch nhỏ lẻ.
- **Google Maps:** [Tuấn Dũng Hỗ Trợ Tài Chính](https://www.google.com/maps/search/Tu%E1%BA%A5n+D%C5%A9ng+H%E1%BB%97+Tr%E1%BB%A3+T%C3%A0i+Ch%C3%ADnh+H%E1%BA%A3i+Ph%C3%B2ng)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**36. Thủy Chè Sầu Riêng**
- **Địa chỉ:** (Cạnh số 27 Lê Lợi)
- **SĐT:** 0979.611.737
- **Ảnh tham chiếu:** [20260701_144736.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144736.jpg)
- **Lĩnh vực:** Quán chè / Tráng miệng / Quán ăn vặt.
- **Lưu lượng khách:** Khá đông khách. Theo dữ liệu Google Maps, thời gian cao điểm nhất là buổi tối từ 19:00 đến 21:00 (mức độ đông đúc đạt từ 90% đến 100% công suất).
- **Google Maps:** [Thủy Chè Sầu Riêng](https://www.google.com/maps/search/Th%E1%BB%A7y+Ch%C3%A8+S%E1%BA%A7u+Ri%C3%AAng+27+L%C3%AA+L%E1%BB%A3i,+H%E1%BA%A3i+Ph%C3%B2ng)
- **Facebook:** [Chè Sầu Riêng 27 Lê Lợi](https://www.facebook.com/Chesaurienghaiphong/)
- **Tiktok:** Chưa có

**37. Vịt Tỷ Bà Da Giòn Suri (Cơ sở 8)**
- **Địa chỉ:** 27B Lê Lợi
- **SĐT:** 0916.69.2345
- **Ảnh tham chiếu:** [20260701_144829.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144829.jpg)
- **Lĩnh vực:** Quán ăn (Vịt quay / Vịt tỳ bà da giòn).
- **Lưu lượng khách:** Khá ổn định. Tuy cơ sở này trên Google Maps chưa có bài đánh giá nào (có thể do mới mở), nhưng đây là cơ sở thứ 8 của một chuỗi Vịt quay đang rất hot ở Hải Phòng nên có lượng tương tác tốt trên mạng xã hội.
- **Google Maps:** [Vịt Tỳ Bà da giòn](https://maps.app.goo.gl/9RzE746NTh79G4iG7)
- **Facebook:** [Tiệm Vịt Tỳ Bà SuRi](https://www.facebook.com/MlemPub)
- **Tiktok:** Chưa có kênh riêng (Chỉ có kênh chung @suri_vitquay)

**38. Cháo Dinh Dưỡng Viết Cường**
- **Địa chỉ:** 29A Lê Lợi, Ngô Quyền, HP
- **SĐT:** 0981.314.288 - 0975.431.430
- **Ảnh tham chiếu:** (Không có ảnh)
- **Lĩnh vực:** Cửa hàng cháo dinh dưỡng.
- **Lưu lượng khách:** Chưa có bài đánh giá trên mạng. Cơ sở này đã có điểm ghim trên bản đồ (với tên "Cháo dinh dưỡng Việt Cường") nhưng có vẻ là quán quy mô nhỏ phục vụ khu vực lân cận, chưa có nhiều sự hiện diện online.
- **Google Maps:** [Cháo dinh dưỡng Việt Cường](https://www.google.com/maps/place/Ch%C3%A1o+dinh+d%C6%B0%E1%BB%A1ng+vi%E1%BB%87t+c%C6%B0%E1%BB%9Dng/@20.8596174,106.6940569,760m/data=!3m2!1e3!4b1!4m6!3m5!1s0x314a7b0032531c47:0x1f9680e8223b207b!8m2!3d20.8596174!4d106.6940569!16s%2Fg%2F11n9xdyfjf)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**39. Tiệm Bánh Cuốn Xôi Tròn (Nguyễn Gia)**
- **Địa chỉ:** 29C Lê Lợi - Gia Viên - Hải Phòng
- **SĐT:** 0983.336.631
- **Ảnh tham chiếu:** [20260701_144839.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144839.jpg)
- **Lĩnh vực:** Tiệm ăn / Ăn vặt (Bánh cuốn, xôi trộn).
- **Lưu lượng khách:** Khá đông và ổn định, đặc biệt là lượng khách đặt qua ứng dụng. Dù không có Fanpage hay Maps chính thức, quán vẫn đạt danh hiệu "Yêu thích" trên ShopeeFood với hơn 50 lượt đánh giá, đồng thời được quan tâm nhiều trong các hội nhóm review ẩm thực Hải Phòng.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có (Chỉ có bài đăng trong hội nhóm)
- **Tiktok:** Chưa có

**40. Công Ty TNHH Kinh Doanh Vàng Bạc Kim Hiền**
- **Địa chỉ:** 32 Lê Lợi - Máy Tơ - Ngô Quyền - HP
- **SĐT:** 0225.3650.598 - 0948.397.086
- **Ảnh tham chiếu:** [20260701_144839.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144839.jpg)
- **Lĩnh vực:** Kinh doanh vàng bạc, trang sức.
- **Lưu lượng khách:** Không có số liệu thống kê. Cơ sở này không có ghim bản đồ chính thức (tại 32 Lê Lợi hiện Maps chỉ ghim Công ty Vàng Việt) và không có Fanpage. Tuy nhiên, cửa hàng được dân địa phương biết đến và thường xuyên thảo luận về độ uy tín trên các hội nhóm trao đổi vàng 9999 ở Hải Phòng.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có (Chỉ có bài đăng hỏi đáp trong hội nhóm)
- **Tiktok:** Chưa có

**41. Lam Sơn Mart**
- **Địa chỉ:** (Khu vực cạnh 32 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160835.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160835.jpg)
- **Lĩnh vực:** Cửa hàng đồ gia dụng / Siêu thị tiện ích đồng giá.
- **Lưu lượng khách:** Kinh doanh khá ổn định, có đầy đủ các kênh truyền thông chính thức từ Fanpage, Tiktok đến bản đồ Maps. Dữ liệu của Google cho thấy lượng khách vãng lai trực tiếp vào buổi tối thường "không quá đông đúc", khả năng kinh doanh phụ thuộc vào lượng khách đều đặn ban ngày.
- **Google Maps:** [LAMSON Mart 10K](https://www.google.com/maps/place/LAMSON+Mart+10K/data=!4m2!3m1!1s0x0:0x2ef9da85c794ed64)
- **Facebook:** [Lam Sơn Mart](https://www.facebook.com/lamsonmart)
- **Tiktok:** [Tiktok @lamsonmart10k32leloi](https://www.tiktok.com/@lamsonmart10k32leloi)

**42. Bún Bò Huế (Cơ sở 2)**
- **Địa chỉ:** 34 Lê Lợi
- **SĐT:** 0974.757.598
- **Ảnh tham chiếu:** [20260703_160835.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160835.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bún Bò Huế).
- **Lưu lượng khách:** Hoạt động ổn định, mức giá bình dân (35k - 69k). Dù chưa có ghim trên Maps nhưng quán có Fanpage chính thức, lượng tương tác trên ShopeeFood/Foody rất cao và thường xuyên xuất hiện trên các hội nhóm ẩm thực Hải Phòng.
- **Google Maps:** Chưa có (Chỉ có ghim địa chỉ 34 Lê Lợi chung)
- **Facebook:** [Bún Bò Huế 34 Lê Lợi](https://www.facebook.com/p/B%C3%BAn-B%C3%B2-Hu%E1%BA%BF-34-L%C3%AA-L%E1%BB%A3i-61577085305369/)
- **Tiktok:** Chưa có

**43. For Lady Shop**
- **Địa chỉ:** 38 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160754.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160754.jpg)
- **Lĩnh vực:** Thiết kế & Thời trang nữ.
- **Lưu lượng khách:** Cực kỳ vắng vẻ, hầu như không có tương tác mạng xã hội. Fanpage Facebook chỉ có vỏn vẹn 176 người theo dõi, không có đánh giá/review nào trên mạng hay trên Google Maps. Tên chính xác trên biển hiệu là "For LADY".
- **Google Maps:** Chưa có (Trên Maps tại 38 Lê Lợi chỉ hiển thị "Công trình xây dựng")
- **Facebook:** [For LADY](https://www.facebook.com/profile.php?id=100065629863038)
- **Tiktok:** Chưa có

**44. HACOM (Chuỗi sửa chữa điện thoại - Laptop - Gaming)**
- **Địa chỉ:** (Cạnh khu vực 36 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160754.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160754.jpg)
- **Lĩnh vực:** Cửa hàng máy tính, PC Gaming, linh kiện công nghệ.
- **Lưu lượng khách:** Rất tốt và ổn định. Cửa hàng có sự hiện diện truyền thông rất mạnh (Tiktok, Fanpage) và sở hữu gần 300 đánh giá trên Google Maps (4.2/5 sao). Lưu lượng khách đều đặn, cao điểm thường rơi vào 18h chiều.
- **Google Maps:** [HACOM HẢI PHÒNG](https://www.google.com/maps/place/HACOM+H%E1%BA%A2I+PH%C3%92NG/data=!4m2!3m1!1s0x0:0x67aa66d57ba2ba77)
- **Facebook:** [HACOM Hải Phòng](https://www.facebook.com/HACOMHaiPhong/)
- **Tiktok:** [Tiktok @hacom.vn](https://www.tiktok.com/@hacom.vn)

**45. Momby (Thời Trang Trẻ Em)**
- **Địa chỉ:** 38 Lê Lợi
- **SĐT:** 0795.022.112
- **Ảnh tham chiếu:** [20260703_160754.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160754.jpg)
- **Lĩnh vực:** Thời trang trẻ em, đồ dùng mẹ và bé.
- **Lưu lượng khách:** Hoạt động khá ổn định. Dù chưa có ghim trên Maps nhưng Fanpage có hơn 4.100 người theo dõi với lượng tương tác bài viết tốt, cho thấy nguồn khách hàng online và trực tiếp thông qua tiếp thị Facebook là tương đối khả quan.
- **Google Maps:** Chưa có
- **Facebook:** [Momby Shop](https://www.facebook.com/mombyshop1122/)
- **Tiktok:** Chưa có

**46. Thủy 39 (Bánh Mỳ Cay - Chè Đỗ Đen - Chè Thập Cẩm)**
- **Địa chỉ:** 39 Lê Lợi
- **SĐT:** 0936.192.851
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)
- **Lĩnh vực:** Tiệm ăn vặt (bánh mì cay, chè các loại).
- **Lưu lượng khách:** Hoạt động theo mô hình quán gia đình nhỏ, lượng khách chủ yếu là khách quen khu vực xung quanh. Quán có hiện diện trên các ứng dụng giao đồ ăn (ShopeeFood, Foody) và có ghim trên bản đồ nhưng chưa có bài đánh giá nào. Tương tác trực tuyến chưa cao.
- **Google Maps:** [Bánh mì cay Thủy 39](https://www.google.com/maps/place/B%C3%A1nh+m%C3%AC+cay+Th%E1%BB%A7y+39/@20.859467,106.693948,760m/data=!3m2!1e3!4b1!4m6!3m5!1s0x314a7b000a25cccf:0x73173c64904883b8!8m2!3d20.859467!4d106.693948!16s%2Fg%2F11yhlm1vsh)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**47. Cầm Chả Mực (Cẩm Chả Mực)**
- **Địa chỉ:** 40 Lê Lợi
- **SĐT:** 0829.826.282 - 0974.281.212 - 0944.862.988
- **Ảnh tham chiếu:** [20260703_160754.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160754.jpg)
- **Lĩnh vực:** Nhà hàng hải sản / Tiệm chả mực (chuyên bún, xôi, bánh cuốn chả mực).
- **Lưu lượng khách:** Quán rất nổi tiếng và cực kỳ đông khách. Mặc dù chưa có ghim trên Google Maps, nhưng Fanpage Facebook sở hữu hơn 10K lượt theo dõi, kênh TikTok có hàng chục ngàn lượt thích với nhiều video hoạt động "hết công suất trả đơn", cho thấy lưu lượng khách tấp nập, đặc biệt vào cuối tuần. (Tên chuẩn trên mạng là Cầm Chả Mực).
- **Google Maps:** Chưa có
- **Facebook:** [Cầm Chả Mực](https://www.facebook.com/p/C%E1%BA%A7m-Ch%E1%BA%A3-M%E1%BB%B1c-61586067454491/)
- **Tiktok:** [Tiktok @cam.chamuc](https://www.tiktok.com/@cam.chamuc)

**48. Chicken Plus 0515 (Gà Rán Hàn Quốc)**
- **Địa chỉ:** 41 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 0794.166.366
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)
- **Lĩnh vực:** Quán ăn / Tiệm gà rán Hàn Quốc.
- **Lưu lượng khách:** Hoạt động ổn định, lượng khách tương đối đông. Cửa hàng có hiện diện tốt trên Google Maps (4.6/5 sao với gần 50 đánh giá) và có Fanpage riêng cho chi nhánh Lê Lợi. Biểu đồ lưu lượng trên Maps báo cáo giờ cao điểm cuối tuần (21:00 Thứ Bảy) thường "hơi đông đúc".
- **Google Maps:** [Chicken Plus 0515](https://www.google.com/maps/place/Chicken+Plus+0515+G%C3%A0+R%C3%A1n+H%C3%A0n+Qu%E1%BB%91c+41+L%C3%AA+L%E1%BB%A3i,+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x314a7b926a97520b:0x9b70b7eeb42ed5bc)
- **Facebook:** [Chicken Plus Lê Lợi](https://www.facebook.com/Chickenplusleloi/)
- **Tiktok:** Chưa có (Chỉ có kênh chung của hệ thống)

**49. Bún Mắm - Bún Bò Huế (Chay - CSR)**
- **Địa chỉ:** 42 Lê Lợi - HP
- **SĐT:** 0978.811.757
- **Ảnh tham chiếu:** [20260703_160724.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160724.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (chuyên Bún mắm, Bún bò Huế).
- **Lưu lượng khách:** Khá ổn định và bận rộn hơn vào các tối cuối tuần. Quán có ghim trên Maps với tên "Bún mắm - bún bò Huế cô Thuỷ" nhưng có vẻ nhận nhiều đánh giá trái chiều (chỉ 2.8/5 sao). Fanpage không có, chủ yếu được quảng bá qua truyền miệng, các trang địa điểm check-in tự động trên Facebook và review trên hội nhóm, Foody.
- **Google Maps:** [Bún mắm cô Thuỷ](https://www.google.com/maps/place/B%C3%BAn+m%E1%BA%AFm+-+b%C3%BAn+b%C3%B2+Hu%E1%BA%BF+c%C3%B4+Thu%E1%BB%B7/data=!4m2!3m1!1s0x0:0xaaf45ce8a1cb1bd7)
- **Facebook:** Chưa có (Chỉ có trang địa điểm check-in)
- **Tiktok:** Chưa có

**50. Mạnh Phố CS2 - Bánh Mỳ Ngon Doner Kebab**
- **Địa chỉ:** 43A Lê Lợi
- **SĐT:** 0392.157.627
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)
- **Lĩnh vực:** Tiệm ăn vặt (Bánh mì Doner Kebab).
- **Lưu lượng khách:** Rất khó xác định. Cửa hàng hoàn toàn vắng bóng trên mạng (không Fanpage, không Tiktok, không ghim Maps). Trên các ứng dụng giao hàng như ShopeeFood hay Foody cũng có rất ít hoặc chưa có đánh giá. Có thể là điểm bán quy mô nhỏ lẻ phục vụ nhu cầu vãng lai qua đường.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**51. Bé Mập Since 2008**
- **Địa chỉ:** 43 Lê Lợi
- **SĐT:** 0934.275.766
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)
- **Lĩnh vực:** Thời trang / Cửa hàng quần áo trẻ em.
- **Lưu lượng khách:** Theo đánh giá chung là quán thường không quá đông đúc. Dù có ghim trên Maps nhưng chỉ lác đác 1 đánh giá 5 sao, và lượng tương tác trên mạng xã hội Facebook cũng không cao. Chủ yếu phục vụ tệp khách quen và khách khu vực xung quanh.
- **Google Maps:** [Shop Bé Mập](https://www.google.com/maps/place/Shop+B%C3%A9+M%E1%BA%ADp/data=!4m2!3m1!1s0x0:0x6065de6e7e09c093)
- **Facebook:** [Shop Bé Mập](https://www.facebook.com/share/19ugP2NsDH/)
- **Tiktok:** Chưa có

**52. Bún Cù Kỳ - Bún Hải Sản Hạ Long**
- **Địa chỉ:** 44 Lê Lợi - HP
- **SĐT:** 0938.250.688 - 0931.511.979
- **Ảnh tham chiếu:** [20260703_160724.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160724.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bún Cù Kỳ, hải sản).
- **Lưu lượng khách:** Khá ổn định và đông đúc. Dù quán chưa có Fanpage chính thức nhưng lại cực kỳ nổi tiếng thông qua các bài Review nghìn like trên hội nhóm ăn uống Hải Phòng và các video review của Tiktoker. Quán đã có ghim trên Maps với tên "Bún Cù Kỳ" nhưng số lượng đánh giá trực tiếp trên Maps chưa nhiều.
- **Google Maps:** [Bún Cù Kỳ](https://www.google.com/maps/place/B%C3%BAn+C%C3%B9+K%E1%BB%B3/@20.8549295,106.6901774,760m/data=!3m2!1e3!4b1!4m6!3m5!1s0x314a7b0016932e7f:0x1be8777124673f79!8m2!3d20.8549295!4d106.6901774!16s%2Fg%2F11z605lvv6)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**53. Bún Vịt - Tiết Canh Vịt**
- **Địa chỉ:** 46 Lê Lợi
- **SĐT:** 0936.311.666
- **Ảnh tham chiếu:** [20260703_160705.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160705.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bún vịt).
- **Lưu lượng khách:** Hoàn toàn không có thông tin trên Internet. Quán không có ghim trên Maps, không có Fanpage hay kênh Tiktok, có thể là mô hình kinh doanh nhỏ lẻ tự phát của hộ gia đình. Rất khó đo lường lưu lượng khách online.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**54. Bún Vịt - Tiết Canh Vịt**
- **Địa chỉ:** 46 Lê Lợi
- **SĐT:** 0934.365.386
- **Ảnh tham chiếu:** [20260703_160724.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160724.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bún vịt).
- **Lưu lượng khách:** (Trùng lặp với cơ sở số 53 cùng địa chỉ 46 Lê Lợi). Hoàn toàn không có thông tin trên Internet. Quán không có ghim trên Maps, không có Fanpage hay kênh Tiktok.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**55. The Bingsu Coffee (Kem Tuyết Hàn Quốc - Cơ sở 2)**
- **Địa chỉ:** 47 Lê Lợi
- **SĐT:** 0904 944 456 - 0336 316 994
- **Ảnh tham chiếu:** [20260701_145010.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145010.jpg)
- **Lĩnh vực:** Quán cà phê / Tráng miệng (Chuyên Bingsu - kem tuyết Hàn Quốc).
- **Lưu lượng khách:** Khá đông đảo và phổ biến tại Hải Phòng. Quán sở hữu Fanpage với hơn 8.500 lượt theo dõi, nhận điểm số 4.6/5 trên Google Maps (từ 82 đánh giá) và 4.8/5 trên ShopeeFood. Lưu lượng khách đến trải nghiệm tại quán và đặt qua ứng dụng đều rất ổn định, phần lớn là tệp khách hàng trẻ.
- **Google Maps:** [The Bingsu Coffee](https://www.google.com/maps/place/The+Bingsu+Coffee/@20.8590385,106.6933596,15z/data=!4m6!3m5!1s0x314a7be35d783333:0x2c58a70de38341af!8m2!3d20.8590385!4d106.6933596!16s%2Fg%2F11lkvjn9fc)
- **Facebook:** [The Bingsu Coffee](https://www.facebook.com/thebingsucoffee/)
- **Tiktok:** Chưa có

**56. Bún chả Dũng Thuỷ (Cơ sở 2)**
- **Địa chỉ:** 48 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160705.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160705.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bún chả quạt).
- **Lưu lượng khách:** Quán rất đông khách và phổ biến. Trên Fanpage Facebook của quán thường xuyên cập nhật tình trạng tấp nập, đặc biệt vào các dịp cuối tuần. (Lưu ý: Do người thu thập nhầm lẫn nên nhập nhầm thành "Dung Thủy Salon", thực chất đây là quán Bún chả Dũng Thuỷ CS2).
- **Google Maps:** Chưa có (Chỉ có ghim cho cơ sở 1)
- **Facebook:** [Bún chả Dũng Thuỷ](https://www.facebook.com/p/B%C3%BAn-ch%E1%BA%A3-d%C5%A9ng-th%E1%BB%A7y-100063832578032/)
- **Tiktok:** Chưa có

**57. Dung Thủy Cơ Sở 2 (Bún Chả Quạt - Chả Nem)**
- **Địa chỉ:** 48 Lê Lợi
- **SĐT:** 0976.123.486
- **Ảnh tham chiếu:** [20260703_160724.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160724.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bún chả quạt).
- **Lưu lượng khách:** (Trùng lặp với cơ sở số 56 cùng địa chỉ 48 Lê Lợi). Thực chất đây cùng là một quán Bún Chả Dũng Thủy. Quán hoạt động rất đông đúc, tấp nập.
- **Google Maps:** Chưa có
- **Facebook:** [Bún chả Dũng Thuỷ](https://www.facebook.com/p/B%C3%BAn-ch%E1%BA%A3-d%C5%A9ng-th%E1%BB%A7y-100063832578032/)
- **Tiktok:** Chưa có

**58. HanA (Accessories & More)**
- **Địa chỉ:** 49 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145010.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145010.jpg)
- **Lĩnh vực:** Thời trang / Phụ kiện trang sức.
- **Lưu lượng khách:** Không có dữ liệu. Không tìm thấy doanh nghiệp này trên bản đồ số hoặc mạng xã hội tại địa chỉ 49 Lê Lợi (Tại địa chỉ này trên Maps hiện đang hiển thị các quán khác). Các trang Facebook có tên tương tự đều nằm ở địa chỉ khác. Rất có thể đây là một shop nhỏ phục vụ khách qua đường và không phát triển kênh online.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**59. Vũ Hiền (Chuyên Thiết Kế Thời Trang)**
- **Địa chỉ:** 49 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145010.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145010.jpg)
- **Lĩnh vực:** Cửa hàng quần áo / Chuyên Thiết Kế Thời Trang (may đo bán sẵn hàng thời trang nữ).
- **Lưu lượng khách:** Không có dữ liệu đánh giá trên mạng. Quán có ghim trên bản đồ nhưng "Không có đánh giá nào", đồng thời cũng vắng bóng trên Facebook và Tiktok. Có thể đây là một tiệm may đo quy mô nhỏ phục vụ khách địa phương.
- **Google Maps:** [Vũ Hiền Thời Trang](https://maps.google.com/maps?vet=10CAAQoqAOahcKEwj44KDNormVAxUAAAAAHQAAAAAQBg..i&pvq=Cg0vZy8xMXExd2gya2x0IiAKGiJWxakgSGnhu4FuIiAiVGjhu51pIFRyYW5nEAIYAw&lqi=CigiVsWpIEhp4buBbiIgIlRo4budaSBUcmFuZyIgSOG6o2kgUGjDsm5nWiYiJHbFqSBoaeG7gW4gdGjhu51pIHRyYW5nIGjhuqNpIHBow7JuZ5IBDmNsb3RoaW5nX3N0b3Jl&fvr=1&cs=1&um=1&ie=UTF-8&fb=1&gl=vn&sa=X&ftid=0x314a7aec7cc332b1:0x6843337f7576be65)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**60. Kem Tươi Tuyết Hồng**
- **Địa chỉ:** 50 Lê Lợi - HP
- **SĐT:** 0765.882.888 - 0888.666.111
- **Ảnh tham chiếu:** [20260701_145025.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145025.jpg)
- **Lĩnh vực:** Cửa hàng kem / Ăn vặt.
- **Lưu lượng khách:** Khá đông khách và được nhiều người yêu thích (có nhiều bài đăng review trong các hội nhóm ăn uống Hải Phòng). Tuy nhiên theo biểu đồ dữ liệu của Google Maps thì khoảng thời gian 21h tối thường không quá đông đúc, có thể vì đây là món giải khát thường ăn vào ban ngày hoặc đầu buổi tối.
- **Google Maps:** [Kem Tươi Tuyết Hồng](https://www.google.com/maps/place/KEM+T%C6%AF%C6%A0I+TUY%E1%BA%BET+H%E1%BB%92NG/data=!4m2!3m1!1s0x0:0xd52e2748bcd7308c)
- **Facebook:** [Tuyết Hồng](https://www.facebook.com/thiensau.sau.7)
- **Tiktok:** Chưa có

**61. An Liên Bánh Mỳ Cay**
- **Địa chỉ:** 52 Lê Lợi
- **SĐT:** 0788.444.837
- **Ảnh tham chiếu:** [20260703_160701.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160701.jpg)
- **Lĩnh vực:** Tiệm ăn vặt (bánh mì cay).
- **Lưu lượng khách:** Hoàn toàn không có dữ liệu. Không tìm thấy doanh nghiệp mang tên "An Liên Bánh Mỳ Cay" trên bản đồ hay mạng xã hội tại địa chỉ 52 Lê Lợi (Tại địa chỉ này trên Maps hiện đang hiển thị quán Cafeholic). Quán bánh mỳ cay nổi tiếng gần đó nằm ở số 57 Lê Lợi. Rất có thể đây là một điểm bán hàng bằng xe đẩy/vỉa hè quy mô nhỏ không có nhận diện thương hiệu online.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**62. Beauty Spa Tú Anh**
- **Địa chỉ:** 54B Lê Lợi (Địa chỉ thực tế trên Fanpage là 56B Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160609.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160609.jpg)
- **Lĩnh vực:** Spa / Chăm sóc sắc đẹp (Chăm sóc da khoa học, Triệt lông, Filler Botox).
- **Lưu lượng khách:** Tương đối ổn định và sở hữu tệp khách hàng quen khá tốt. Mặc dù quán chưa đăng ký ghim trên Google Maps, nhưng Fanpage Facebook lại hoạt động rất tốt với 4,9K người theo dõi.
- **Google Maps:** Chưa có
- **Facebook:** [Tú Anh Beauty Spa](https://www.facebook.com/61575714064294/)
- **Tiktok:** Chưa có

**63. D.HOME LUXURY (Interior Design)**
- **Địa chỉ:** (Tầng trên khu vực 54B Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160609.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160609.jpg)
- **Lĩnh vực:** Nhà thiết kế kiến trúc, xây dựng cải tạo và hoàn thiện nội thất.
- **Lưu lượng khách:** Không có dữ liệu online để đánh giá lưu lượng. Đây là doanh nghiệp nội thất có ghim trên Maps nhưng hiện tại chưa có đánh giá nào (0 reviews). Đặc thù lĩnh vực này khách hàng thường đến theo dự án và có lịch hẹn trước chứ không phải khách vãng lai tấp nập như quán ăn/cà phê.
- **Google Maps:** [D.Home luxury interior design](https://www.google.com/maps/place/D.Home+luxury+interior+design+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x0:0xff9a687c40e30646)
- **Facebook:** [D.Home luxury interior design](https://www.facebook.com/61559745712938)
- **Tiktok:** Chưa có

**64. Bún Cá Cay - Bánh Đa Cua - Miến Trộn Hải Sản**
- **Địa chỉ:** (Khu vực 54 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160701.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160701.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực.
- **Lưu lượng khách:** Lưu lượng khách ở mức vừa phải. Quán thu hút được 15 đánh giá trên Google Maps với điểm số khá cao (4.5/5 sao). Mặc dù không quảng bá rầm rộ qua Facebook hay Tiktok, nhưng quán có vẻ giữ được lượng khách quen ổn định nhờ chất lượng đồ ăn tốt.
- **Google Maps:** [Bánh Đa Cua - Bún Cá Cay Hải Sản](https://www.google.com/maps/place/B%C3%A1nh+%C4%90a+Cua-B%C3%BAn+C%C3%A1+Cay-B%C3%BAn,Mi%E1%BA%BFn,B%C3%A1nh+%C4%90a+H%E1%BA%A3i+s%E1%BA%A3n/data=!4m2!3m1!1s0x0:0xcbd3ee9dfaa54420)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**65. Cơm Thố Anh Nguyễn**
- **Địa chỉ:** 55A Lê Lợi - Hải Phòng
- **SĐT:** 0979 61 9933
- **Ảnh tham chiếu:** [20260701_145045.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145045.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Cơm thố).
- **Lưu lượng khách:** Quán khá nổi tiếng và là một cơ sở thuộc chuỗi Cơm Thố Anh Nguyễn. Lượng khách rất ổn định. Trên Google Maps quán có 32 lượt đánh giá đạt điểm 3.9/5 sao. Fanpage Facebook tương tác tốt và có nhiều đánh giá tích cực từ các food reviewer trên nền tảng TikTok. (Lưu ý: Tên gốc trong danh sách ghi nhầm là "Con Thỏ Anh Nguyên", thực tế là Cơm Thố Anh Nguyễn).
- **Google Maps:** [Cơm Thố Anh Nguyễn - Máy Tơ](https://www.google.com/maps/place/C%C6%A1m+Th%E1%BB%91+Anh+Nguy%E1%BB%85n+-+M%C3%A1y+T%C6%A1/data=!4m2!3m1!1s0x0:0xaf9aec649e4a753e)
- **Facebook:** [Cơm Thố Anh Nguyễn](https://www.facebook.com/ComthoanhnguyenHP)
- **Tiktok:** Chưa có

**66. Bít Tết - Bánh Mỳ Chảo - Lẩu Lòng Bò**
- **Địa chỉ:** 55A Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145045.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145045.jpg)
- **Lĩnh vực:** Quán ăn / Nhà hàng (Tên quán: 39K bít tết - bánh mì chảo - lẩu lòng bò).
- **Lưu lượng khách:** Tương đối đông khách và nổi bật tại khu vực. Dù chưa có ghim trên Google Maps, quán lại có độ nhận diện truyền thông rất tốt khi thường xuyên xuất hiện trên các hội nhóm "Địa điểm ăn ngon Hải Phòng" và thu hút nhiều video review của các Food Reviewer trên TikTok. Lưu lượng khách thực tế ra vào khá tấp nập.
- **Google Maps:** Chưa có
- **Facebook:** [39K Bít Tết](https://www.facebook.com/bittet39k/)
- **Tiktok:** [Pizzeria.16](https://www.tiktok.com/@pizzeria.16)

**67. Mint HOUSE**
- **Địa chỉ:** 55B Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145045.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145045.jpg)
- **Lĩnh vực:** Thời trang nữ / Cửa hàng quần áo.
- **Lưu lượng khách:** Cửa hàng hoạt động rất tốt trên nền tảng trực tuyến với Fanpage Facebook thu hút hơn 4.3K lượt theo dõi và nhận được phản hồi tích cực (100% đề xuất từ người dùng). Dù trên Google Maps quán được ghim dưới tên "Mint studios" nhưng chưa có đánh giá nào, phần lớn lượng khách tiếp cận và mua sắm đến từ tệp khách hàng quen thuộc trên Facebook.
- **Google Maps:** [Mint studios](https://www.google.com/maps/place/Mint+studios/data=!4m2!3m1!1s0x0:0x3756c57748cb77a4)
- **Facebook:** [Mint HOUSE](https://www.facebook.com/Minhouse55bleloihp/)
- **Tiktok:** [@Mint house](https://www.tiktok.com/@Mint%20house)

**68. Biti's**
- **Địa chỉ:** 55C Lê Lợi - HP
- **SĐT:** 0984 675 350
- **Ảnh tham chiếu:** [20260701_145045.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145045.jpg)
- **Lĩnh vực:** Cửa hàng giày dép.
- **Lưu lượng khách:** **Đóng cửa vĩnh viễn**. Theo thông tin cập nhật trên hệ thống Google Maps, chi nhánh Biti's tại địa chỉ này hiện đã được đánh dấu là "Permanently closed" (Đóng cửa vĩnh viễn), do đó không còn hoạt động kinh doanh và không có lưu lượng khách giao dịch tại đây nữa.
- **Google Maps:** [Cửa Hàng Giày Bitis](https://www.google.com/maps/place/C%E1%BB%ADa+H%C3%A0ng+Gi%C3%A0y+Bitis/data=!4m2!3m1!1s0x0:0xe988db6552f0761c)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**69. Bà Minh Bánh Đa - Bún Miến**
- **Địa chỉ:** 58 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160609.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160609.jpg)
- **Lĩnh vực:** Quán ăn vỉa hè / Ẩm thực.
- **Lưu lượng khách:** Khá đông khách và nhận được sự quan tâm rất tốt trên mạng xã hội. Dù quán không có kênh truyền thông riêng, nhưng đã có các video review trên TikTok đạt tới hơn 640.000 lượt xem (từ kênh của Food Reviewer) và xuất hiện trên các hội nhóm ẩm thực lớn như 'Ăn sập Hải Phòng'. Lưu lượng khách thực tế ra vào rất nhộn nhịp.
- **Google Maps:** [Bánh đa Bà Minh](https://www.google.com/maps/place/B%C3%A1nh+%C4%91a+B%C3%A0+Minh/data=!4m2!3m1!1s0x0:0xe53c075f96ce463d)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**70. Thẩm Mỹ Công Nghệ Cao Thu Hoài**
- **Địa chỉ:** 59 Lê Lợi (Cạnh 61 Lê Lợi)
- **SĐT:** 0782.134.720
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)
- **Lĩnh vực:** Thẩm mỹ viện / Chăm sóc sắc đẹp (điều trị da liễu).
- **Lưu lượng khách:** Lưu lượng khách dường như khá vắng. Độ nhận diện trên các nền tảng trực tuyến khá thấp: Google Maps hiện chưa có bài đánh giá nào, Fanpage Facebook chỉ có khoảng 450 lượt theo dõi và TikTok cũng thưa thớt nội dung tương tác.
- **Google Maps:** [Thẩm mỹ Thu Hoài](https://www.google.com/maps/place/Th%E1%BA%A9m+m%E1%BB%B9+Thu+Ho%C3%A0i/data=!4m2!3m1!1s0x0:0x3790e5febc34b3db)
- **Facebook:** [Dr. Thu Hoài Clinic](https://www.facebook.com/dr.thuhoai.clinic/)
- **Tiktok:** [@tmthuhoai](https://www.tiktok.com/@tmthuhoai)

**71. Châm Anh Fruits**
- **Địa chỉ:** 61 Lê Lợi
- **SĐT:** 0936.542.082
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)
- **Lĩnh vực:** Cửa hàng hoa quả sạch / Trái cây nhập khẩu / Giỏ quà.
- **Lưu lượng khách:** Hoạt động khá ổn định. Mặc dù trên Google Maps tại vị trí này đang ghim một cửa hàng trái cây khác (không phải tên Châm Anh), nhưng Fanpage Facebook của quán lại có sức hút tốt với hơn 2.000 người theo dõi và tương tác thường xuyên. Cửa hàng tập trung mạnh vào tệp khách mua online và đặt giỏ quà tặng qua mạng với lưu lượng khách được duy trì khá tốt.
- **Google Maps:** Chưa có
- **Facebook:** [Châm Anh Fruits](https://www.facebook.com/p/Châm-Anh-Fruits-Giỏ-Trái-Cây-Đẹp-Hải-Phòng-0936542082-100064008278505/)
- **Tiktok:** Chưa có

**72. Quán Phương (Cơm Rang - Phở Bò)**
- **Địa chỉ:** 62 Lê Lợi
- **SĐT:** 0936.79.79.73
- **Ảnh tham chiếu:** [20260703_160609.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160609.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Cơm rang dưa bò, phở bò).
- **Lưu lượng khách:** **Rất đông khách**. Đây là một quán ăn lâu năm, cực kỳ nổi tiếng và viral trên các nền tảng mạng xã hội. Dù chưa được ghim chuẩn trên Google Maps ở địa chỉ này, quán lại có Fanpage hoạt động (tên là Minh Phương Quán) và đặc biệt thu hút rất nhiều reviewer tới quay clip trên TikTok (được mệnh danh là Top 1 cơm rang dưa bò Hải Phòng). Lượng khách ăn vào các giờ cao điểm trưa/tối rất tấp nập.
- **Google Maps:** Chưa có
- **Facebook:** [Minh Phương Quán](https://www.facebook.com/com.rang.pho.bo.2025/)
- **Tiktok:** Chưa có (Nổi tiếng qua các clip review của Food Reviewers)

**73. AINI PET (Since 2017)**
- **Địa chỉ:** 63 Lê Lợi
- **SĐT:** 083 431 9999
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)
- **Lĩnh vực:** Cửa hàng thú cưng / Dịch vụ chăm sóc thú nuôi (Pet Care).
- **Lưu lượng khách:** Hoạt động rất sôi nổi và cực kỳ viral trên TikTok. Mặc dù điểm số trên Google Maps ở mức khiêm tốn (3.0/5 sao với 10 đánh giá), nhưng hệ thống AINI PET lại gặt hái thành công lớn trên nền tảng TikTok với 13.7K người theo dõi và hơn 232.7K lượt thích. Lượng khách hàng quan tâm và sử dụng dịch vụ thông qua mạng xã hội là rất đông đảo.
- **Google Maps:** [AiNi Pet](https://www.google.com/maps?cid=2721788577798197993)
- **Facebook:** [AiNi Pet](https://www.facebook.com/AiNiPetHp)
- **Tiktok:** [@ainipet](https://www.tiktok.com/@ainipet)

**74. Giầy Việt Xuất Âu**
- **Địa chỉ:** 65 Lê Lợi - HP
- **SĐT:** 0313.550 047 - 0904.628 126
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)
- **Lĩnh vực:** Cửa hàng giày dép xuất khẩu.
- **Lưu lượng khách:** Khá ảm đạm trên môi trường trực tuyến. Cửa hàng chưa được định vị trên Google Maps, Fanpage Facebook cũng chỉ có gần 500 lượt theo dõi, không có đánh giá và bài đăng cũng rất thưa thớt, hầu như không có tương tác. Đây có vẻ là một cửa hàng kinh doanh quy mô nhỏ, chủ yếu dựa vào lượng khách vãng lai và mua sắm trực tiếp chứ không mạnh về mảng online.
- **Google Maps:** Chưa có
- **Facebook:** [Giày Việt Xuất Âu 65 Lê Lợi](https://www.facebook.com/profile.php?id=100062145504798)
- **Tiktok:** Chưa có

**75. Cốm CAFE - TRÀ CÚC**
- **Địa chỉ:** (Cạnh 66 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160543.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160543.jpg)
- **Lĩnh vực:** Quán Cafe / Đồ uống.
- **Lưu lượng khách:** Hoàn toàn không có dữ liệu trên internet. Tại khu vực xung quanh 66 Lê Lợi hiện chỉ nổi bật với các quán bún cá cay, không hề có thông tin về cơ sở mang tên "Cốm CAFE - TRÀ CÚC" trên Google Maps hay mạng xã hội. Khả năng cao đây chỉ là một quán nước vỉa hè hoặc điểm bán nhỏ lẻ chưa có sự hiện diện trực tuyến.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**76. Bún Cá Cay (Cô Thu - Bánh Mỳ Cay, Bánh Bao)**
- **Địa chỉ:** 66 Lê Lợi
- **SĐT:** 0919.105.797
- **Ảnh tham chiếu:** [20260703_160543.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160543.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bún cá cay, bánh mì cay).
- **Lưu lượng khách:** **Rất đông khách**. Mặc dù không vận hành các kênh mạng xã hội chuyên nghiệp như Fanpage hay Tiktok, thương hiệu "Bún cá cay 66 Lê Lợi" từ lâu đã là một biểu tượng ẩm thực vô cùng nổi tiếng tại Hải Phòng. Quán thường xuyên xuất hiện trong các bài viết review, cẩm nang du lịch và food tour của các bạn trẻ. Lượng khách ra vào tấp nập mỗi ngày từ sáng sớm đến chiều tối.
- **Google Maps:** Có nhắc đến chung trên bản đồ ẩm thực Food Tour Hải Phòng.
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**77. Xưởng In Gia Công Quảng Cáo TRƯỜNG PHÚC**
- **Địa chỉ:** (Khu vực 66 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160543.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160543.jpg)
- **Lĩnh vực:** In ấn / Thi công quảng cáo.
- **Lưu lượng khách:** Quy mô xưởng ở mức vừa và nhỏ. Fanpage hiện có khoảng 572 lượt theo dõi với lượng tương tác khá khiêm tốn, đồng thời chưa có đánh giá nào công khai trên Google hay Facebook. Đặc thù là xưởng gia công nên lượng khách chủ yếu là khách liên hệ đặt hàng online hoặc khách quen, lượng người ra vào không đông đúc và tấp nập như các mô hình dịch vụ ăn uống.
- **Google Maps:** [In và quảng cáo Trường Phúc](https://www.google.com/maps/place/In+v%C3%A0+qu%E1%BA%A3ng+c%C3%A1o+Tr%C6%B0%E1%BB%9Dng+Ph%C3%BAc/data=!4m2!3m1!1s0x314a7baf3f826f77:0xa555c811daeabb9f)
- **Facebook:** [In & Quảng Cáo Trường Phúc](https://www.facebook.com/100093312495620/)
- **Tiktok:** Chưa có

**78. Tung Thủy (Bún Riêu Cua Sài Gòn)**
- **Địa chỉ:** 67 Lê Lợi
- **SĐT:** 0988.599.799 - 0971.438.666
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Bún riêu cua).
- **Lưu lượng khách:** Khá đông khách. Mặc dù không tự xây dựng Fanpage hay kênh Tiktok riêng, nhưng quán lại cực kỳ nổi tiếng thông qua các nền tảng mạng xã hội địa phương (các bài review trên group ẩm thực Facebook, các video trên Tiktok đạt hàng chục ngàn lượt xem). Trên Google Maps, quán cũng được đánh giá điểm số rất ấn tượng (4.8/5 sao). Rõ ràng quán rất được lòng thực khách và có lượng khách đông đúc.
- **Google Maps:** [Bún Riêu Cua Sài Gòn Trung Thuỷ](https://www.google.com/maps/place/B%C3%BAn+Ri%C3%AAu+Cua+S%C3%A0i+G%C3%B2n+Trung+Thu%E1%BB%B7/data=!4m2!3m1!1s0x0:0xbb4e4d09c35334d8)
- **Facebook:** Chưa có (Phổ biến qua các hội nhóm Review)
- **Tiktok:** Chưa có (Phổ biến qua kênh của Food Reviewer)

**79. Hiệu May Tống Nguyễn (Chuyên Âu Phục Nam)**
- **Địa chỉ:** 69 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 0313.826 373 - 0983.866 818
- **Ảnh tham chiếu:** [20260701_145205.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145205.jpg)
- **Lĩnh vực:** Nhà may / Âu phục nam.
- **Lưu lượng khách:** Lưu lượng trên không gian mạng là rất thấp. Đáng chú ý, tên thực tế ghi nhận trên bản đồ tại địa chỉ 69 Lê Lợi là "Hiệu May Công Nguyên" (có thể danh sách cũ ghi nhầm Tống Nguyễn). Trên Google Maps quán chỉ có đúng 1 bài đánh giá (5 sao), hoàn toàn vắng bóng trên Facebook hay TikTok. Điều này cho thấy đây là mô hình tiệm may truyền thống lâu đời, chủ yếu dựa vào tệp khách quen tại địa phương, lượng khách vãng lai và tương tác online gần như bằng không.
- **Google Maps:** [Hiệu May Công Nguyên](https://www.google.com/maps/place/Hi%E1%BB%87u+May+C%C3%B4ng+Nguy%C3%AAn/data=!4m2!3m1!1s0x0:0x9a5ab7bdeb2e8f27)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**80. Mây Pet (Trạm Dịch Vụ Thú Cưng)**
- **Địa chỉ:** 71 Lê Lợi - HP
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145205.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145205.jpg)
- **Lĩnh vực:** Cửa hàng thú cưng / Spa chăm sóc thú nuôi.
- **Lưu lượng khách:** Hoạt động khá ổn định và tích cực. Fanpage Facebook của tiệm có gần 3.000 lượt theo dõi. Trên Google Maps, cửa hàng nhận được 35 lượt đánh giá với điểm số trung bình rất cao (4.7/5 sao). Điều này phản ánh sự hài lòng của khách hàng và lượng khách duy trì sử dụng dịch vụ spa, grooming cho thú cưng là tương đối tốt.
- **Google Maps:** [Mây Pet & Spa](https://www.google.com/maps/place/M%C3%A2y+Pet+%26+Spa/data=!4m2!3m1!1s0x0:0xe7e49a32e302a83f)
- **Facebook:** [Mây Pet & Spa](https://www.facebook.com/Maypetspa/)
- **Tiktok:** Chưa có

**81. Công Ty Luật TNHH Lâm Giang Và Cộng Sự**
- **Địa chỉ:** 73 Lê Lợi - TP Hải Phòng
- **SĐT:** 0903 215 230 - 0766 795...
- **Ảnh tham chiếu:** [20260701_145205.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145205.jpg)
- **Lĩnh vực:** Dịch vụ pháp lý / Tư vấn luật / Hỗ trợ doanh nghiệp.
- **Lưu lượng khách:** Khá đông khách và hoạt động trực tuyến rất mạnh mẽ. Dù chưa được ghim vị trí chuẩn trên Google Maps tại địa chỉ này, Fanpage Facebook của công ty lại sở hữu một lượng người theo dõi lớn lên tới 9.500 followers và đạt 100% tỷ lệ đề xuất từ khách hàng. Điều này cho thấy uy tín và lưu lượng khách hàng đến tư vấn, sử dụng dịch vụ pháp lý tại đây là rất tốt.
- **Google Maps:** Chưa có
- **Facebook:** [VPGD Luật Lâm Giang Và Cộng Sự](https://www.facebook.com/vpgdcongtyluatlamgiangvacongsu)
- **Tiktok:** [@vpgdluatlamgiangvacongsu](https://www.tiktok.com/@vpgdluatlamgiangvacongsu)

**82. Shop THỌ HẰNG (Đại lý dệt may Khatoco)**
- **Địa chỉ:** 74 - 76 - 78 - 80 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160509.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160509.jpg)
- **Lĩnh vực:** Cửa hàng thời trang / Quần áo (Đại lý dệt may).
- **Lưu lượng khách:** Khá ảm đạm và vắng vẻ. Fanpage Facebook chỉ lèo tèo khoảng 149 người theo dõi và hầu như không có tương tác. Đáng chú ý, trên Google Maps, địa điểm này đang bị báo cáo là "Đóng cửa vĩnh viễn". Có vẻ như cơ sở đã dừng hoạt động hoặc kinh doanh cực kỳ ế ẩm trên môi trường mạng.
- **Google Maps:** [Đại Lý Dệt May Khatoco Thọ Hằng](https://www.google.com/maps/place/%C4%90%E1%BA%A1i+L%C3%BD+S%E1%BA%A3n+Ph%E1%BA%A9m+D%E1%BB%87t+May+Khatoco+Shop+Th%E1%BB%8D+H%E1%BA%B1ng/@20.8586816,106.6926263,760m/data=!3m2!1e3!4b1!4m6!3m5!1s0x314a7aec8a559acd:0x1c32343d22dfa2a9!8m2!3d20.8586816!4d106.6926263!16s%2Fg%2F11q1j4m_8j)
- **Facebook:** [Quần áo Thọ Hằng](https://www.facebook.com/Quanaothohang/)
- **Tiktok:** Chưa có

**83. Bò Cuốn Cuộn (Bò cuốn lá lốt)**
- **Địa chỉ:** 82 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160509.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160509.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Món nướng, Bò cuốn lá lốt).
- **Lưu lượng khách:** Khá ổn định và tiềm năng. Fanpage Facebook của quán có hơn 1.400 người theo dõi. Dù chưa có kênh Tiktok riêng nhưng quán lại được khá nhiều Tiktoker đến quay clip review ẩm thực. Theo dữ liệu đo đạc trên Google Maps, vào các khung giờ cao điểm (như tối cuối tuần), quán thường đạt mức "hơi đông đúc". Nhìn chung lưu lượng khách là rất khả quan.
- **Google Maps:** [Bò Cuốn Cuộn Bò cuốn lá lốt](https://www.google.com/maps/place/B%C3%B2+Cu%E1%BB%91n+Cu%E1%BB%99n+B%C3%B2+cu%E1%BB%91n+l%C3%A1+l%E1%BB%91t+82+L%C3%AA+L%E1%BB%A3i+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x314a7b006fb22f71:0x486da61f0ed78d98)
- **Facebook:** [BÒ CUỐN CUỘN](https://www.facebook.com/p/B%C3%92-CU%E1%BB%92N-CU%E1%BB%98N-61554928675047/)
- **Tiktok:** Chưa có (Chủ yếu qua clip của Tiktoker Review)

**84. ELISE (Thời Trang)**
- **Địa chỉ:** (Cạnh 95-97 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145306.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145306.jpg)
- **Lĩnh vực:** Cửa hàng thời trang nữ.
- **Lưu lượng khách:** Khá ổn định. Là một trong những chi nhánh của chuỗi thương hiệu thời trang nữ nổi tiếng (Elise) với tệp khách hàng trung thành riêng, lượng khách tới cửa hàng được duy trì ở mức tốt. Khách hàng thường tập trung đông đúc hơn vào các buổi tối, dịp cuối tuần, ngày lễ hoặc những đợt ra mắt bộ sưu tập/khuyến mãi lớn.
- **Google Maps:** [Elise Lê Lợi Hải Phòng](https://www.google.com/maps/place/Elise+L%C3%AA+L%E1%BB%A3i+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x0:0xd37259ee5ff3764c)
- **Facebook:** [Elise Hải Phòng Lê Lợi](https://www.facebook.com/elisehaiphongleloi/)
- **Tiktok:** Chưa có

**85. SEOUL (Mì Cay 7 Cấp Độ Hàn Quốc / Lẩu Kim Chi - Lẩu Thái)**
- **Địa chỉ:** 95-97 Lê Lợi
- **SĐT:** 0899 388 893
- **Ảnh tham chiếu:** [20260701_145306.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145306.jpg)
- **Lĩnh vực:** Nhà hàng / Ẩm thực Hàn Quốc.
- **Lưu lượng khách:** Khá đông khách. Theo dữ liệu trên Google, quán là một địa điểm ăn uống cực kỳ thu hút, đặc biệt ghi nhận mức đông đúc đỉnh điểm vào khoảng 19:00 mỗi ngày (với thời gian chờ có thể lên tới 15 phút). Trung bình mỗi thực khách dành khoảng 45 phút lưu lại quán. Công suất phục vụ và lượng khách ra vào của cơ sở 3 này là vô cùng tấp nập.
- **Google Maps:** [Mì Cay SEOUL Hải Phòng-Cn3](https://www.google.com/maps/place/M%C3%AC+Cay+SEOUL+H%E1%BA%A3i+Ph%C3%B2ng-Cn3/data=!4m2!3m1!1s0x0:0xfe623f06759e2b42)
- **Facebook:** [Mì Cay Seoul Hải Phòng Cơ sở 3](https://www.facebook.com/micayseoulhaiphongcn3/)
- **Tiktok:** [@micayseoul](https://www.tiktok.com/@micayseoul) (Kênh Tiktok chung của toàn hệ thống)

**86. LUUFIT (Private Training)**
- **Địa chỉ:** (Cạnh 95-97 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145306.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145306.jpg)
- **Lĩnh vực:** Phòng tập Gym / Dịch vụ huấn luyện cá nhân (PT 1 kèm 1).
- **Lưu lượng khách:** Rất đông khách và uy tín. Phòng tập này đạt 5.0/5 sao tuyệt đối với 148 bài đánh giá trên Google Maps, kèm theo hơn 120 đánh giá khuyên dùng 100% trên Facebook. Về mật độ, dữ liệu cho thấy khung giờ khách tập đông đúc nhất là vào buổi chiều tối: 15:00 (88%), 17:00 (đạt đỉnh 100%) và 18:00 (94%). Lượng khách hàng và học viên sử dụng dịch vụ tại đây vô cùng tấp nập.
- **Google Maps:** [LUUFIT Private Training](https://www.google.com/maps/place/LUUFIT+Private+Training/data=!4m2!3m1!1s0x314a7b9ef83a8b43:0xa2f1464dd45a201c)
- **Facebook:** [LuuFit Private Training](https://www.facebook.com/p/LuuFit-Private-Training-100075743842533/)
- **Tiktok:** Chưa có

**87. Ngân Hàng Chính Sách Xã Hội (VBSP) - Phòng Giao Dịch Quận Ngô Quyền**
- **Địa chỉ:** 96 Lê Lợi, Q. Ngô Quyền
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160404.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160404.jpg)
- **Lĩnh vực:** Tổ chức tài chính / Ngân hàng.
- **Lưu lượng khách:** Khá trầm lắng trên không gian mạng. Không có Fanpage hay kênh truyền thông riêng. Trên Google Maps, cơ sở này chỉ có 2 lượt đánh giá với điểm số thấp, chủ yếu là các phản hồi về chất lượng dịch vụ. Nhìn chung, vì đây là ngân hàng chính sách nên lượng khách chủ yếu đến giao dịch theo nhu cầu đặc thù, không có nhiều dữ liệu trực tuyến để đo lường mức độ đông đúc hay tương tác.
- **Google Maps:** [Ngân Hàng Chính Sách Xã Hội Việt Nam (Vbsp) - Cn Hải Phòng](https://www.google.com/maps/place/Ng%C3%A2n+H%C3%A0ng+Ch%C3%ADnh+S%C3%A1ch+X%C3%A3+H%E1%BB%99i+Vi%E1%BB%87t+Nam+(Vbsp)+-+Cn+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x0:0xffdcdeed48a084b5)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**88. Lẩu 1 Người (Single Hotpot)**
- **Địa chỉ:** 121 Lê Lợi (Trên biển ghi 121 + 98 Lê Lợi)
- **SĐT:** 0912 045 235
- **Ảnh tham chiếu:** [20260703_160404.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160404.jpg)
- **Lĩnh vực:** Nhà hàng / Quán ăn (Quán lẩu).
- **Lưu lượng khách:** Khá nổi tiếng và đông đúc. Fanpage Facebook của quán hoạt động rất tốt với 4.700 lượt người theo dõi. Trên Google Maps, cơ sở này cũng thu về tới 160 đánh giá với điểm số rất khả quan. Mặc dù không tự phát triển kênh Tiktok riêng, nhưng quán lại lọt vào mắt xanh của các Food Reviewer địa phương (như Món Ngon Hải Phòng) và các video clip thu hút hàng trăm nghìn lượt xem. Điều này minh chứng cho sức hút và lượng khách hàng ổn định của quán lẩu này.
- **Google Maps:** [Lẩu 1 Người Single Hotpot](https://www.google.com/maps/place/L%E1%BA%A9u+1+Ng%C6%B0%E1%BB%9Di+Single+Hotpot/data=!4m2!3m1!1s0x0:0xcf26651bb2b0fe64)
- **Facebook:** [Single Hotpot Hải Phòng](https://www.facebook.com/singlehotpothaiphong/)
- **Tiktok:** Chưa có (Phổ biến thông qua kênh review ẩm thực)

**89. Ló Lô Quán (Lẩu - Nướng Chill Chill)**
- **Địa chỉ:** 123 Lê Lợi - Gia Viên - Hải Phòng
- **SĐT:** 0925.414.689
- **Ảnh tham chiếu:** [20260701_145406.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145406.jpg)
- **Lĩnh vực:** Quán ăn / Ẩm thực (Lẩu Nướng).
- **Lưu lượng khách:** Khá vắng vẻ và trầm lắng trên không gian mạng. Quán không xây dựng Fanpage chính thức cũng như không có kênh Tiktok, chỉ xuất hiện rải rác trên một vài bài đăng nhỏ lẻ. Trên Google Maps, cơ sở này nhận được vỏn vẹn 7 đánh giá (đạt 5.0 sao). Với sự hiện diện trực tuyến mờ nhạt, có khả năng đây là quán mới mở hoặc chủ yếu phục vụ tệp khách quen trong khu vực lân cận, lượng khách chưa quá đông đúc.
- **Google Maps:** [Lô Lô Quán](https://www.google.com/maps/place/L%C3%B4+L%C3%B4+Qu%C3%A1n/data=!4m2!3m1!1s0x0:0x49745df5957ba189)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**90. Phở Bò - Cơm Rang - Bún Bò Huế (Hoàng Long)**
- **Địa chỉ:** 127 Lê Lợi - Gia Viên - HP
- **SĐT:** 0396 528 086
- **Ảnh tham chiếu:** [20260701_145406.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145406.jpg)
- **Lĩnh vực:** Quán ăn bình dân / Ẩm thực (Phở, Cơm rang).
- **Lưu lượng khách:** Mức độ phổ biến ở mức trung bình. Quán hoạt động theo mô hình quán ăn bình dân phục vụ người dân địa phương, không sử dụng các kênh mạng xã hội như Facebook hay Tiktok. Trên nền tảng Google Maps, quán có khoảng 6 bài đánh giá. Theo số liệu ghi nhận, mật độ khách ra vào ở mức vừa phải, tại các khung giờ tối muộn quán thường ở trạng thái "không quá đông đúc".
- **Google Maps:** [Phở Bò & Cơm Rang Hoàng Long](https://www.google.com/maps/place/Ph%E1%BB%9F+B%C3%B2+%26+C%C6%A1m+Rang+-+127+L%C3%AA+L%E1%BB%A3i/data=!4m2!3m1!1s0x0:0xb5c769e2a26f770d)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**91. My Tuyen Salon & Academy**
- **Địa chỉ:** 129 Lê Lợi
- **SĐT:** 03.5789.6899
- **Ảnh tham chiếu:** [20260701_145406.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145406.jpg)
- **Lĩnh vực:** Salon Tóc / Đào tạo tạo mẫu tóc.
- **Lưu lượng khách:** Khá tốt và hoạt động chuyên nghiệp. Tiệm phát triển hình ảnh đồng đều trên cả Facebook và Tiktok. Trên Google Maps, Salon đạt điểm số ấn tượng 4.8/5 sao từ 46 lượt đánh giá, cho thấy lượng khách hàng duy trì dịch vụ cắt tóc và học viên theo học là rất ổn định. Theo dữ liệu biểu đồ, tiệm thường thưa khách hơn vào khung giờ trưa (khoảng 11:00), các khoảng thời gian còn lại đều có lượng khách ra vào đều đặn.
- **Google Maps:** [My Tuyen Salon & Academy](https://www.google.com/maps/search/My+Tuy%E1%BA%BFn+Salon+%26+Academy+129+L%C3%AA+L%E1%BB%A3i+,Gia+Vi%C3%AAn,+Ng%C3%B4+Quy%E1%BB%81n+,H%E1%BA%A3i+Ph%C3%B2ng/)
- **Facebook:** [My Tuyen Salon](https://www.facebook.com/mytuyensalon)
- **Tiktok:** [@mytuyen_hairsalon](https://www.tiktok.com/@mytuyen_hairsalon)

**92. HEAD Chiến Thắng (Trung Tâm Bảo Hành Honda)**
- **Địa chỉ:** 131 Lê Lợi
- **SĐT:** 0313.768 574
- **Ảnh tham chiếu:** [20260701_145406.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145406.jpg)
- **Lĩnh vực:** Dịch vụ sửa chữa / Bảo dưỡng xe máy Honda.
- **Lưu lượng khách:** Khá trầm lắng trên không gian mạng. Trạm bảo hành này không sở hữu Fanpage hay kênh Tiktok chính thức nào để tương tác với người dùng. Được định vị trên Google Maps với tên "Trung Tâm Bảo Dưỡng Honda", cơ sở này cũng chỉ nhận về 3 bài đánh giá. Khả năng cao lưu lượng khách hàng tra cứu online ít, lượng khách ra vào thực tế chủ yếu là khách vãng lai bị hỏng xe trên đường và khách hàng quen trong khu vực lân cận mang xe đến sửa chữa, bảo dưỡng định kỳ.
- **Google Maps:** [Trung Tâm Bảo Dưỡng Honda](https://www.google.com/maps/place/Trung+T%C3%A2m+B%E1%BA%A3o+D%C6%B0%E1%BB%A1ng+Honda/@20.8573516,106.6916275,760m/data=!3m2!1e3!4b1!4m6!3m5!1s0x314a7aecdc549969:0x45e526cef092963a!8m2!3d20.8573516!4d106.6916275!16s%2Fg%2F1wrggnph?entry=ttu)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**93. Trang Thor Boutique**
- **Địa chỉ:** (Cạnh 139 Lê Lợi)
- **SĐT:** 056 433 6666
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)
- **Lĩnh vực:** Cửa hàng thời trang nữ.
- **Lưu lượng khách:** Khá đông khách và hoạt động sôi nổi trên mạng xã hội. Fanpage Facebook của shop thu hút hơn 7.300 người theo dõi, cho thấy lượng tương tác online và tệp khách quen duy trì khá tốt. Mặc dù trên Google Maps cửa hàng chỉ có 2 đánh giá, nhưng điều này phản ánh rằng nguồn khách và doanh thu của shop chủ yếu đến từ kênh bán hàng qua Facebook thay vì khách hàng tự tìm kiếm địa điểm trên bản đồ.
- **Google Maps:** [Trang Thor Boutique](https://www.google.com/maps/place/Trang+Thor+Boutique/data=!4m2!3m1!1s0x0:0xf84800b3bca78b15)
- **Facebook:** [Trang Thor Boutique](https://www.facebook.com/TrangThorBoutique/)
- **Tiktok:** Chưa có

**94. Caro Coffee**
- **Địa chỉ:** 139 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)
- **Lĩnh vực:** Quán Cà phê / Dịch vụ giải trí (Tô tượng).
- **Lưu lượng khách:** Khá thu hút giới trẻ. Quán có cả Fanpage hoạt động và kênh Tiktok (@totuonghaiphong) thường xuyên làm các clip review về trải nghiệm tô tượng tại đây. Theo số liệu thống kê, lượng khách đông đúc nhất thường rơi vào các khung giờ tối muộn: 20:00 và 23:00. Trung bình mỗi khách hàng dành từ 10 phút đến 1 tiếng rưỡi tại quán.
- **Google Maps:** [Caro Coffee](https://www.google.com/maps/place/Caro+Coffee+139+L%C3%AA+L%E1%BB%A3i,+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x314a7aecd99da82f:0x6517530089ad9b53)
- **Facebook:** [Caro Coffee](https://www.facebook.com/carocoffee.hp)
- **Tiktok:** [@totuonghaiphong](https://www.tiktok.com/@totuonghaiphong)

**95. L'Amour (L'amour Store HN)**
- **Địa chỉ:** 141 Lê Lợi
- **SĐT:** 0969.224...
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)
- **Lĩnh vực:** Cửa hàng thời trang nữ / Thời trang công sở Hàn Quốc.
- **Lưu lượng khách:** Khá ổn định nhờ tệp khách quen. Fanpage Facebook của shop sở hữu tới 11.000 lượt thích và theo dõi, tương tác online khá tốt. Được biết, shop đã hoạt động 7 năm tại Hà Nội và mới chuyển địa điểm về 141 Lê Lợi, Hải Phòng. Lượng khách mua trực tiếp tại cửa hàng có thể vẫn đang trong giai đoạn xây dựng lại, nhưng lượng khách hàng trung thành mua sắm online từ trước đến nay là rất tốt.
- **Google Maps:** [L'Amour Store HN](https://maps.app.goo.gl/CKmdhA2BiDtVxFQY8)
- **Facebook:** [L'Amour Store HN](https://www.facebook.com/LAMOURSTOREHN/)
- **Tiktok:** Chưa có

**96. Hoa Lâm (Công ty TNHH Thương mại và Dịch vụ Hoa Lâm)**
- **Địa chỉ:** 143 Lê Lợi (Cạnh 141 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)
- **Lĩnh vực:** Công ty / Nhà cung cấp thiết bị văn phòng.
- **Lưu lượng khách:** Hoạt động trầm lắng trên không gian mạng xã hội (không có Fanpage hay kênh Tiktok riêng). Trên Google Maps, cơ sở này chỉ có vỏn vẹn 3 lượt đánh giá (đạt 4.7 sao). Do đặc thù là một doanh nghiệp chuyên cung cấp thiết bị văn phòng (mô hình B2B), lượng khách giao dịch chủ yếu là khách doanh nghiệp hoặc đối tác qua các kênh liên hệ trực tiếp. Khách vãng lai mua sắm lẻ không nhiều nên lưu lượng ra vào cửa hàng không đông đúc và tấp nập như các cơ sở bán lẻ thông thường.
- **Google Maps:** [Công ty TNHH thương mại và dịch vụ Hoa Lâm](https://www.google.com/maps/place/C%C3%B4ng+ty+TNHH+th%C6%B0%C6%A1ng+m%E1%BA%A1i+v%C3%A0+d%E1%BB%8Bch+v%E1%BB%A5+Hoa+L%C3%A2m/@20.8576406,106.6896204,17z)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**97. Sun Wine (Nhà Nhập Khẩu Phân Phối Độc Quyền)**
- **Địa chỉ:** 145 Lê Lợi - Gia Viên - Ngô Quyền - HP
- **SĐT:** 090...
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)
- **Lĩnh vực:** Xuất nhập khẩu / Phân phối rượu vang.
- **Lưu lượng khách:** Đã đóng cửa. Theo dữ liệu cập nhật mới nhất, cơ sở "Công Ty TNHH XNK Sun Wine" tại địa chỉ này đã được thông báo "Đóng cửa vĩnh viễn" trên hệ thống Google Maps, do đó hiện tại không ghi nhận bất kỳ lưu lượng khách hàng ra vào nào.
- **Google Maps:** Chưa có (Đã gỡ / Báo đóng cửa vĩnh viễn)
- **Facebook:** [Công Ty TNHH XNK Sun Wine](https://www.facebook.com/CongtySunWine/)
- **Tiktok:** Chưa có

**98. Duy Nguyen (Chuyên Tóc Nữ)**
- **Địa chỉ:** 165 Lê Lợi - HP
- **SĐT:** 0986 874 009
- **Ảnh tham chiếu:** [20260701_145540.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145540.jpg)
- **Lĩnh vực:** Tiệm cắt tóc / Hair Salon (Chuyên tóc nữ).
- **Lưu lượng khách:** Hoạt động ổn định với lượng khách vừa phải. Tiệm cắt tóc này đã có thâm niên hoạt động hơn 10 năm tại Hải Phòng, sở hữu một lượng khách quen duy trì khá tốt. Fanpage của tiệm có khoảng 1.400 lượt theo dõi và thường xuyên đăng bài tương tác. Tuy nhiên, trên không gian mạng như Google Maps, tiệm chỉ mới có 13 lượt đánh giá (đạt 4.2 sao).
- **Google Maps:** [DUY NGUYỄN HAIR & SPA](https://www.google.com/maps/place/DUY+NGUY%E1%BB%84N+HAIR+%26+SPA/data=!4m7!3m6!1s0x314a7a5d72db0003:0x1d559987be2ad8d2)
- **Facebook:** [DUY NGUYỄN HAIR & SPA](https://www.facebook.com/duynguyenhairspa/)
- **Tiktok:** Chưa có

**99. Bò - Nầm Nướng Xèo Xèo (Lẩu Tom Yum Best Seller)**
- **Địa chỉ:** 167 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145540.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145540.jpg)
- **Lĩnh vực:** Nhà hàng / Quán nướng & lẩu (BBQ/Hotpot).
- **Lưu lượng khách:** Khá đông đúc và nhộn nhịp, đặc biệt vào các khung giờ tối. Lượng khách đạt đỉnh điểm thường rơi vào khoảng 19:00. Điểm cộng là quán phục vụ cả khách ăn đêm, mở cửa tới tận 03:00 sáng. Dù không sở hữu kênh Tiktok chính thức nhưng quán được nhiều Food Reviewer làm video PR khá tốt. Trên Google Maps, cơ sở nhận được 19 lượt đánh giá, cho thấy sự quan tâm ổn định từ thực khách địa phương.
- **Google Maps:** [Xèo Xèo - Bò Nầm Nướng](https://www.google.com/maps/place/X%C3%A8o+X%C3%A8o+-+B%C3%B2+N%E1%BA%A7m+N%C6%B0%E1%BB%9Bng/data=!4m2!3m1!1s0x314a7b003ab8dbb9:0x806e382907815137)
- **Facebook:** [Xèo Xèo - Bò Nầm Nướng](https://www.facebook.com/p/X%C3%A8o-X%C3%A8o-B%C3%B2-N%E1%BA%A7m-N%C6%B0%E1%BB%9Bng-167-183-L%C3%AA-L%E1%BB%A3i-61553753956870/)
- **Tiktok:** Chưa có

**100. Vàng Hiệp Phương (Mua Bán - Trao Đổi Vàng 18K - 24K)**
- **Địa chỉ:** (Cạnh khu vực 167 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145548.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145548.jpg)
- **Lĩnh vực:** Tiệm vàng bạc / Mua bán, trao đổi trang sức.
- **Lưu lượng khách:** Khá đông khách và được nhiều người biết đến tại địa phương. Cửa hàng duy trì sự hiện diện trực tuyến rất tốt với Fanpage Facebook đạt hơn 7.600 lượt theo dõi và lượng tương tác ổn định. Ngoài ra, tiệm còn sở hữu các kênh Tiktok riêng để quảng bá sản phẩm. Lượng khách hàng đến giao dịch mua bán, trao đổi vàng bạc thường xuyên nhộn nhịp.
- **Google Maps:** [Vàng Hiệp Phương](https://www.google.com/maps/place/V%C3%A0ng+Hi%E1%BB%87p+Ph%C6%B0%C6%A1ng/data=!4m2!3m1!1s0x0:0xd9cfb442fd315fb9?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** [Vàng Bạc Hiệp Phương](https://www.facebook.com/vang.bac.hiep.phuong/)
- **Tiktok:** [@hiepphuongsilvergold](https://www.tiktok.com/@hiepphuongsilvergold)

**101. BADASS**
- **Địa chỉ:** (Cạnh 167 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145548.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145548.jpg)
- **Lĩnh vực:** Cửa hàng quần áo / Thời trang nam (Thương hiệu 360 Boutique đổi tên).
- **Lưu lượng khách:** Khá nhộn nhịp và đông đúc. Dù chưa có kênh Tiktok dành riêng cho chi nhánh (chỉ có kênh chung của hệ thống), cửa hàng vẫn thu hút được lượng khách đáng kể tại địa phương. Các khung giờ cao điểm thường rơi vào buổi trưa (khoảng 12h: 71%), chiều muộn (16h-18h: 71%) và đặc biệt đạt đỉnh lưu lượng vào buổi tối (20h: 78%). 
- **Google Maps:** [BADASS](https://maps.app.goo.gl/vqxifcV3EZv2H1rd8)
- **Facebook:** [BADASS 189 Lê Lợi Hải Phòng](https://www.facebook.com/badass.189leloihaiphong/)
- **Tiktok:** Chưa có

**102. 3A (3A Perfumerie)**
- **Địa chỉ:** 182 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)
- **Lĩnh vực:** Cửa hàng nước hoa chính hãng (Perfume).
- **Lưu lượng khách:** Khá đông khách và sở hữu mức độ nhận diện thương hiệu cũng như uy tín rất tốt tại Hải Phòng. Trang Facebook của shop thu hút gần 10.000 người theo dõi với lượng tương tác cao. Tuy không đẩy mạnh kênh Tiktok, nhưng trên các hội nhóm Review lớn ở Hải Phòng (như Review Đồ Ăn Hải Phòng, Beatvnhaiphong...), cửa hàng luôn được nhắc đến và đánh giá tích cực là địa điểm mua nước hoa chuẩn, dịch vụ cho thử mùi, chiết nước hoa nhiệt tình với mức giá phải chăng, giúp duy trì tệp khách hàng trung thành đông đảo.
- **Google Maps:** [3A Perfumerie](https://maps.app.goo.gl/7bDTaeNySuNxxKXX8)
- **Facebook:** [3A Perfumerie](https://www.facebook.com/113602688358740/)
- **Tiktok:** Chưa có

**103. Thiệp Cưới Loan Phương**
- **Địa chỉ:** 184 Lê Lợi
- **SĐT:** 0915.700.095 - 0945.361.289
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)
- **Lĩnh vực:** Dịch vụ in ấn / In ấn giấy mời, thiệp cưới.
- **Lưu lượng khách:** Khá trầm lắng. Tại địa chỉ 184 Lê Lợi không có điểm ghim chính thức nào trên Google Maps mang tên "Thiệp Cưới Loan Phương" (có thể trùng vị trí với In nhanh Tường Loan / Thiệp cưới Cát Tường). Fanpage liên quan (Thiếp Cưới Loan Phượng) chỉ có khoảng 1.300 người theo dõi với mức độ tương tác trung bình. Có vẻ như đây là một cơ sở in ấn theo mô hình truyền thống, lượng khách duy trì ở mức vừa phải thông qua các mối quen biết hoặc khách vãng lai khu vực lân cận thay vì đẩy mạnh marketing trên không gian mạng.
- **Google Maps:** Chưa có
- **Facebook:** [Thiếp Cưới Loan Phượng](https://www.facebook.com/thiep.cuoi.loan.phuong)
- **Tiktok:** Chưa có

**104. Bún Đậu Chang**
- **Địa chỉ:** (Khu vực 184 Lê Lợi)
- **SĐT:** 0836 512 222
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)
- **Lĩnh vực:** Nhà hàng / Quán ăn (Bún đậu mắm tôm).
- **Lưu lượng khách:** Khá đông đúc và nhộn nhịp. Theo thống kê trên Google Maps, quán thường xuyên trong tình trạng "Đông như mọi khi" vào các khung giờ cao điểm, nhưng điểm cộng là thực khách thường "Không phải chờ" lâu. Quán có độ phủ sóng khá rộng rãi trên mạng xã hội nhờ sự góp mặt của nhiều Food Reviewer trong các hội nhóm ẩm thực Hải Phòng trên Facebook, và cũng thu hút hàng chục nghìn lượt xem trên các video review TikTok.
- **Google Maps:** [Bún Đậu Chang](https://www.google.com/maps/place/B%C3%BAn+%C4%90%E1%BA%ADu+Chang+184+L%C3%AA+L%E1%BB%A3i+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x314a7b50a84bf74b:0x97944ed6d5dfda30)
- **Facebook:** [Bún Đậu Chang](https://www.facebook.com/profile.php?id=61568384460102)
- **Tiktok:** Chưa có

**105. 186 BIKES (Cửa hàng xe đạp chính hãng)**
- **Địa chỉ:** Số 186 Lê Lợi, Q. Ngô Quyền, TP. Hải Phòng
- **SĐT:** 039.8181.281
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)
- **Lĩnh vực:** Cửa hàng xe đạp / Kinh doanh xe đạp chính hãng.
- **Lưu lượng khách:** Hoạt động khá tĩnh lặng trên các nền tảng trực tuyến. Cửa hàng có quy mô vừa và nhỏ, dường như chưa chú trọng đẩy mạnh truyền thông tiếp thị trên mạng xã hội. Trên Google Maps hiện chỉ ghi nhận vỏn vẹn 1 bài đánh giá, trong khi Fanpage Facebook thu hút khoảng gần 500 người theo dõi. Khả năng cao lượng khách giao dịch duy trì ở mức vừa phải, đa phần phục vụ khách quen và người dân trong khu vực lân cận chứ không quá đông đúc hay nhộn nhịp.
- **Google Maps:** [186 BIKES](https://www.google.com/maps/place/C%E1%BB%ADa+h%C3%A0ng+xe+%C4%91%E1%BA%A1p+ch%C3%ADnh+h%C3%A3ng/data=!4m2!3m1!1s0x0:0x5c0376c67dc8c1d9)
- **Facebook:** [186 Bikes](https://www.facebook.com/186Bikes/)
- **Tiktok:** Chưa có

**106. Dũng Bò (Nướng Đường Phố)**
- **Địa chỉ:** 190 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)
- **Lĩnh vực:** Nhà hàng món nướng / Ẩm thực đường phố.
- **Lưu lượng khách:** Rất đông đúc và có tiếng tăm lớn. Quán hoạt động bùng nổ trên mạng xã hội với Fanpage đạt hơn 12.600 người theo dõi và kênh Tiktok sở hữu 15.7K followers cùng hơn 650K lượt thích. Cơ sở này thường xuyên được nhiều TikToker review và đánh giá rất cao ("trộm vía lại thành công"). Trên Google Maps, quán cũng nhận được 117 bài đánh giá với điểm số gần như tuyệt đối (4.9/5 sao). Lưu lượng khách ra vào cực kỳ nhộn nhịp, đạt đỉnh vào các khung giờ ăn tối và ăn đêm.
- **Google Maps:** [Anh Dũng Bò - Nướng Lẩu Đường Phố](https://www.google.com/maps/place/Anh+D%C5%A9ng+B%C3%B2+-+N%C6%B0%E1%BB%9Bng+L%E1%BA%A9u+%C4%90%C6%B0%E1%BB%9Dng+Ph%E1%BB%91/data=!4m2!3m1!1s0x0:0x1f572177faf34fa5)
- **Facebook:** [Anh Dũng Bò](https://www.facebook.com/LAU.NUONG.190leloihaiphong)
- **Tiktok:** [@anh.dng.b1](https://www.tiktok.com/@anh.dng.b1)

**107. Bánh Thành Đạt (No.195)**
- **Địa chỉ:** 195 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145650.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145650.jpg)
- **Lĩnh vực:** Quán ăn vặt / Bánh mì cay (bánh mì que) & Chè Thái.
- **Lưu lượng khách:** Rất đông đúc và tấp nập. Quán thực chất nổi danh trên mạng xã hội với tên gọi "No.195 Chè Thái & Bánh Mỳ Cay" (khác với ghi nhận thực địa ban đầu là Bánh Thành Đạt). Đây được nhiều thực khách đánh giá là một trong những địa điểm bán bánh mì cay chuẩn vị, cực ngon và giá cả bình dân bậc nhất tại Hải Phòng. Lượng khách ghé mua mang đi và ăn tại chỗ diễn ra tấp nập.
- **Google Maps:** [195 Lê Lợi](https://www.google.com/maps/place/195+P.+L%C3%AA+L%E1%BB%A3i,+Gia+Vi%C3%AAn,+H%E1%BA%A3i+Ph%C3%B2ng)
- **Facebook:** [No.195 Chè Thái & Bánh Mỳ Cay](https://www.facebook.com/No.195.LeLoi/)
- **Tiktok:** Chưa có

**108. 2Cafe (Coffee - Trà Cúc)**
- **Địa chỉ:** 197 - 199 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145650.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145650.jpg)
- **Lĩnh vực:** Quán cà phê / Trà cúc.
- **Lưu lượng khách:** Khá trầm lắng. Cơ sở này dường như không có bất kỳ sự hiện diện nào trên không gian mạng (không có địa điểm trên Google Maps, không Fanpage Facebook và không kênh Tiktok). Việc hoàn toàn "vô danh" trên internet cho thấy quán có thể chủ yếu phục vụ tập khách hàng quen thuộc ở phạm vi hẹp trong tổ dân phố, lưu lượng tổng thể duy trì ở mức thấp và khó đánh giá được chính xác mức độ nhộn nhịp.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**109. Café LE PHARE**
- **Địa chỉ:** 198 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)
- **Lĩnh vực:** Quán cà phê (Coffee & Tea).
- **Lưu lượng khách:** Khá ổn định và nhộn nhịp, đặc biệt vào buổi sáng dưới mô hình kinh doanh cafe vỉa hè quen thuộc. Cửa hàng hoạt động 24/24, phục vụ cả khách xuyên đêm (khung giờ khuya như 23h thường vắng vẻ hơn). Quán cũng xuất hiện trên nền tảng giao đồ ăn trực tuyến ShopeeFood với danh hiệu "Yêu Thích", cho thấy lượng đơn hàng online cũng đóng góp một phần vào tổng lưu lượng giao dịch của quán.
- **Google Maps:** [LE PHARE](https://www.google.com/maps/place/LE+PHARE+198+L%C3%AA+L%E1%BB%A3i,+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x314a7b40f0e75893:0x8317f89c2ab56b38)
- **Facebook:** [Le Phare](https://www.facebook.com/p/Le-Phare-100064580206845/)
- **Tiktok:** Chưa có

**110. Bò Nướng (Bò Sốt Me Nướng Lụi)**
- **Địa chỉ:** 200 Lê Lợi - Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)
- **Lĩnh vực:** Nhà hàng / Quán nướng.
- **Lưu lượng khách:** Khá trầm lắng. Cơ sở với tên gọi "Bò Sốt Me Nướng Lụi" hoàn toàn không xuất hiện trên không gian mạng (có khả năng quán đã đổi tên thành Bò Nướng Đức Huy hoặc Bò Bo Quán cùng chung địa chỉ). Không có bất kỳ dữ liệu nào về điểm ghim Google Maps, Fanpage Facebook hay kênh Tiktok chính thức. Lưu lượng khách thực tế khó đánh giá chính xác qua các kênh online và có khả năng chỉ duy trì ở mức vừa phải, chủ yếu phục vụ tệp khách quen quanh khu vực.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**111. Cửa hàng CALLME.streetstyle (Biển ghi: "CÁ... MÈ" / "CAFE ME")**
- **Địa chỉ:** 202 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)
- **Lĩnh vực:** Cửa hàng quần áo / Thời trang nam nữ (Streetstyle).
- **Lưu lượng khách:** Cực kỳ nhộn nhịp và nổi tiếng. Biển hiệu "CÁ... MÈ" hay "CAFE ME" thực chất là cách chơi chữ độc đáo từ thương hiệu CALLME.streetstyle. Quán thu hút đông đảo giới trẻ với lượng khách ra vào tấp nập. Hoạt động trên mạng xã hội rất bùng nổ: Fanpage Facebook sở hữu lượng theo dõi khủng hơn 102.8K lượt và nhận đánh giá 4.9/5 sao từ hàng trăm người dùng; Kênh Tiktok cũng đạt hàng chục ngàn đến hàng trăm ngàn lượt xem. 
- **Google Maps:** [street Style Call Me](https://www.google.com/maps/place/street+Style+Call+Me/data=!4m2!3m1!1s0x0:0xc809fa44b73ea67b)
- **Facebook:** [CALLME.streetstyle](https://www.facebook.com/callme.streetstyle/)
- **Tiktok:** [@callme.streetstyle](https://www.tiktok.com/@callme.streetstyle)

**112. Nhà Thuốc Bảo Long**
- **Địa chỉ:** 202 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)
- **Lĩnh vực:** Nhà thuốc / Bán lẻ dược phẩm, thiết bị y tế.
- **Lưu lượng khách:** Khá tĩnh lặng. Nhà thuốc không có bất kỳ điểm ghim chính thức nào trên Google Maps, Fanpage Facebook hay kênh Tiktok (chỉ có duy nhất một đoạn video khai trương do tài khoản cá nhân đăng tải). Với quy mô nhỏ lẻ tại địa phương và không có hoạt động truyền thông trên không gian mạng, lượng khách giao dịch chủ yếu duy trì ở mức vừa phải từ những người dân sinh sống tại các khu vực lân cận.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**113. Bò Nướng Đức Huy (Chuyên Đêm - Bò Sốt Me)**
- **Địa chỉ:** 204 Lê Lợi
- **SĐT:** 0982 541 989
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)
- **Lĩnh vực:** Nhà hàng / Quán nướng.
- **Lưu lượng khách:** Cực kỳ đông đúc và nổi tiếng. Quán được mệnh danh là địa chỉ "dân local Hải Phòng không ai không biết". Sự hiện diện trên nền tảng mạng xã hội rất mạnh mẽ với kênh TikTok riêng đạt hơn 2.200 followers và 7.500 Likes. Bên cạnh đó, quán còn thu hút hàng ngàn lượt tương tác thông qua hàng loạt video review chất lượng trên cả Facebook và TikTok. Với định vị chuyên bán đêm, lưu lượng khách tại quán luôn nhộn nhịp, đặc biệt đạt đỉnh vào các khung giờ tối muộn.
- **Google Maps:** [Bò Nướng Đức Huy](https://www.google.com/maps/place/B%C3%B2+N%C6%B0%E1%BB%9Bng+%C4%90%E1%BB%A9c+Huy/@20.8559768,106.689772,823m/data=!3m2!1e3!4b1!4m6!3m5!1s0x314a7a92cbdc6065:0x38bc2327b9177a5f!8m2!3d20.8559768!4d106.689772!16s%2Fg%2F11hyld3l4y)
- **Facebook:** [Bò Nướng Đức Huy](https://www.facebook.com/bonuongduchuy/)
- **Tiktok:** [@vuduchuy_1981](https://www.tiktok.com/@vuduchuy_1981)

**114. Huy Tuấn Veston (Tailor)**
- **Địa chỉ:** 206 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160032.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160032.jpg)
- **Lĩnh vực:** Nhà may / Cửa hàng quần áo Veston (Tailor shop).
- **Lưu lượng khách:** Khá ổn định và tập trung vào tệp khách hàng riêng biệt. Quán không mang tính chất quá đông đúc ồn ào mà chủ yếu phục vụ chuyên biệt, nhận được 19 bài đánh giá với điểm số rất cao 4.9/5 sao trên Google Maps. Theo thống kê thời gian thực trên Maps (vào các dịp cuối tuần), lưu lượng cao nhất thường rơi vào khoảng 15h chiều (đạt 92% công suất). Các khung giờ 8h-9h sáng và 13h-16h chiều tương đối đông (từ 70% - 85%), còn lại buổi trưa (10-12h) và chiều muộn (17h-19h) lượng khách duy trì ở mức trung bình (50-70%).
- **Google Maps:** [Nhà May Huy Tuấn](https://www.google.com/maps/place/Nh%C3%A0+May+Huy+Tu%E1%BA%A5n/data=!4m2!3m1!1s0x0:0x1e96e56f747ecdaf?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** [Huy Tuấn Phạm](https://www.facebook.com/tuan.phamhuy.9822)
- **Tiktok:** Chưa có

**115. MOI Cà Phê**
- **Địa chỉ:** (Cạnh 206 Lê Lợi)
- **SĐT:** 0945 285 976
- **Ảnh tham chiếu:** [20260703_160032.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160032.jpg)
- **Lĩnh vực:** Quán cà phê / Đồ uống.
- **Lưu lượng khách:** Khá tĩnh lặng. Quán hoàn toàn không có bất kỳ thông tin nào được đăng tải trên bản đồ Google Maps cũng như các nền tảng mạng xã hội (Facebook, Tiktok). Có khả năng đây là một cơ sở kinh doanh rất mới nên chưa kịp cập nhật độ nhận diện online, hoặc quán chỉ chủ yếu nhắm tới tập khách hàng quen thuộc tại địa phương. Do không có sự hiện diện trực tuyến, lưu lượng khách rất khó đo lường và có thể chỉ duy trì ở mức thấp.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**116. Công ty TNHH Thương mại Xây dựng Vạn Xuân**
- **Địa chỉ:** 206B Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160032.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160032.jpg)
- **Lĩnh vực:** Vật liệu xây dựng / Công ty Xây dựng (Phân phối tấm thạch cao, tấm ốp tường...).
- **Lưu lượng khách:** Khá vắng vẻ và trầm lắng. Tại địa chỉ 206B Lê Lợi, công ty hoàn toàn không có bất kỳ thông tin nào trên bản đồ Google Maps (trụ sở chính dường như đặt tại Ngô Gia Tự) và cũng không có sự hiện diện trên các mạng xã hội như Facebook hay Tiktok. Đặc thù ngành vật liệu xây dựng chủ yếu làm việc qua hợp đồng, đại lý phân phối hoặc khách sỉ, do đó lượng khách hàng vãng lai tới trụ sở/văn phòng trực tiếp có khả năng duy trì ở mức rất thấp.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**117. Cô Dung Bánh Đa Cua**
- **Địa chỉ:** 207 Lê Lợi
- **SĐT:** 0902.290.209
- **Ảnh tham chiếu:** [20260701_145726.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145726.jpg)
- **Lĩnh vực:** Nhà hàng / Quán ăn vặt (Bánh đa cua Hải Phòng).
- **Lưu lượng khách:** Khá đông đúc và nhộn nhịp. Dù không có Fanpage Facebook hay kênh Tiktok chính thức, quán vẫn rất nổi bật nhờ được đánh giá 5.0/5 sao tuyệt đối trên Google Maps. Lưu lượng khách đến chủ yếu thông qua truyền miệng và nhờ hàng loạt bài review chất lượng (với hàng trăm lượt tương tác) trên các hội nhóm ẩm thực Hải Phòng. Quán mở bán vào buổi chiều và thường rất nhanh hết hàng, chứng tỏ sức hút và lưu lượng khách tấp nập trong khung giờ hoạt động ngắn.
- **Google Maps:** [Bánh đa cua cô Dung](https://www.google.com/maps/place/B%C3%A1nh+%C4%91a+cua+c%C3%B4+Dung/data=!4m2!3m1!1s0x0:0x89f2e8637c8c3ba8?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**118. Anh Hoàn Music Box**
- **Địa chỉ:** 211 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 079.3333.266
- **Ảnh tham chiếu:** [20260701_145726.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145726.jpg)
- **Lĩnh vực:** Dịch vụ giải trí / Quán Karaoke.
- **Lưu lượng khách:** Hoạt động nhộn nhịp, thường xuyên trong tình trạng hơi đông đúc. Cơ sở duy trì sự hiện diện đầy đủ trên các nền tảng online với điểm ghim trên Google Maps, một Fanpage Facebook và kênh Tiktok riêng nhằm kết nối trực tiếp tới tệp khách hàng có nhu cầu giải trí. Lượng khách ghé quán đông nhất vào các khung giờ tối muộn đến khuya (như 23h thứ Bảy).
- **Google Maps:** [Anh Hoàn Music Box](https://www.google.com/maps/place/Anh+Ho%C3%A0n+Music+Box/data=!4m2!3m1!1s0x0:0x7987be0839e01409?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** [Musicbox 211 Lê Lợi](https://www.facebook.com/Musicbox211Leloi/)
- **Tiktok:** [@anhhoanmusicbox_211leloi](https://www.tiktok.com/@anhhoanmusicbox_211leloi)

**119. Sinh Thành Nội Thất 213**
- **Địa chỉ:** 213 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 0760.569 - 0983.760.569
- **Ảnh tham chiếu:** [20260701_145726.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145726.jpg)
- **Lĩnh vực:** Cửa hàng nội thất (Furniture).
- **Lưu lượng khách:** Khá vắng vẻ và trầm lặng. Cơ sở này hoàn toàn không có bất kỳ dấu vết trực tuyến nào trên bản đồ Google Maps, Facebook hay Tiktok (khi tìm địa chỉ 213 Lê Lợi, kết quả thường trả về Trường Sinh Hotel & Apartment thay vì cửa hàng nội thất). Do tính chất đặc thù của mặt hàng nội thất là mua sắm không thường xuyên (mua một lần dùng lâu dài), kết hợp với việc thiếu vắng các hoạt động quảng bá trên không gian mạng, lượng khách ghé thăm cửa hàng chủ yếu là khách vãng lai hoặc khách quen tại địa phương. Lưu lượng giao dịch hàng ngày duy trì ở mức thấp.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**120. Café 214**
- **Địa chỉ:** 214 Lê Lợi, HP
- **SĐT:** 0868.66.55.89
- **Ảnh tham chiếu:** [20260703_155854.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155854.jpg)
- **Lĩnh vực:** Quán cà phê & Tiệm bánh (Thường được biết đến chung địa điểm với thương hiệu Minh Hưng Bakery & Coffee).
- **Lưu lượng khách:** Ở mức vừa phải. Quán chủ yếu thu hút tập khách hàng nữ đến thưởng thức đồ uống và chụp ảnh check-in nhờ sở hữu không gian decor khá xinh xắn, tinh tế với nhiều góc sống ảo ngập tràn cây xanh. Tuy nhiên, do quán chưa thiết lập Fanpage Facebook chính thức (chỉ thỉnh thoảng xuất hiện trên một số bài post khai trương ở các hội nhóm review) và hoàn toàn vắng bóng trên Google Maps cũng như Tiktok, nên độ viral chưa thực sự bùng nổ. Vì thế, lượng khách thường ổn định và không rơi vào tình trạng quá đông đúc hay ồn ào.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**121. Wang Dae Ji Premium (Nhà hàng nướng Hàn Quốc)**
- **Địa chỉ:** 215 Lê Lợi, Hải Phòng
- **SĐT:** 0812.547.655
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)
- **Lĩnh vực:** Nhà hàng / Quán nướng Hàn Quốc (Korean BBQ).
- **Lưu lượng khách:** Rất đông đúc và vô cùng phổ biến tại khu vực. Nhà hàng sở hữu sự hiện diện online bài bản trên đầy đủ các nền tảng bao gồm Fanpage Facebook, kênh Tiktok chính thức và điểm ghim trên Google Maps. Đặc biệt trên nền tảng Maps, quán đã nhận được 122 lượt đánh giá với điểm số cực kỳ ấn tượng (4.8/5 sao), minh chứng cho sự yêu thích và mức độ hài lòng rất cao từ phía thực khách. Nhờ thế, lưu lượng khách ra vào quán luôn duy trì ở mức nhộn nhịp, nhất là vào các khung giờ ăn tối và dịp cuối tuần.
- **Google Maps:** [Wangdaeji - 215 Lê Lợi](https://www.google.com/maps/place/Wangdaeji+-+215+L%C3%AA+L%E1%BB%A3i,+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x0:0x55c85010cfac76a6?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** [Wangdaeji 215 Lê Lợi](https://www.facebook.com/wangdaeji215leloi/)
- **Tiktok:** [@wangdaeji](https://www.tiktok.com/@wangdaeji)

**122. SHOCO (Hệ thống giày dép nam nữ)**
- **Địa chỉ:** 219 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)
- **Lĩnh vực:** Cửa hàng giày dép / Thời trang.
- **Lưu lượng khách:** Khá vắng vẻ và tĩnh lặng trên không gian trực tuyến. Dù là một cửa hàng thuộc hệ thống chuỗi giày dép, cơ sở này lại hoàn toàn không có điểm ghim chính thức trên bản đồ Google Maps, và các trang mạng xã hội (như Facebook, Tiktok) đều không khả dụng hoặc gặp lỗi hiển thị. Do đó, lưu lượng khách rất khó để đo lường qua các nền tảng online. Có khả năng cửa hàng chỉ mới khai trương hoặc chủ yếu tập trung bán offline cho khách vãng lai và người dân trong khu vực.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**123. COTI (Đồ chơi - Xe đạp trẻ em)**
- **Địa chỉ:** 221 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)
- **Lĩnh vực:** Cửa hàng đồ chơi trẻ em / Xe đạp trẻ em (Tên thực tế hiển thị trên Maps là: Cu Tí Đồ Chơi - Xe Đạp Trẻ Em).
- **Lưu lượng khách:** Ở mức vừa phải và khá thư thả. Dựa theo biểu đồ lượng khách trên Google Maps, cửa hàng thường không quá đông đúc. Mức độ tập trung khách cao nhất chỉ đạt khoảng 44%, lưu lượng trung bình dao động từ 20-38% vào các khung giờ sáng đến trưa các ngày cuối tuần (thứ Bảy, Chủ Nhật). Nhìn chung, khách hàng đến mua sắm đồ chơi không gặp tình trạng phải chờ đợi hay chen lấn. Cơ sở này cũng không sở hữu Fanpage hay kênh Tiktok chính thức.
- **Google Maps:** [Cu Tí Đồ Chơi - Xe Đạp Trẻ Em](https://www.google.com/maps/place/Cu+T%C3%AD+%C4%90%E1%BB%93+Ch%C6%A1i+-+Xe+%C4%90%E1%BA%A1p+Tr%E1%BA%BB+Em/data=!4m2!3m1!1s0x0:0xc530a69514849e94)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**124. Minh Thu Hair Studio**
- **Địa chỉ:** (Cạnh 221 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)
- **Lĩnh vực:** Làm đẹp / Tiệm làm tóc (Hair Salon).
- **Lưu lượng khách:** Hoạt động khá ổn định với lượng khách tương đối. Cửa hàng duy trì Fanpage Facebook để kết nối với khách hàng và có điểm ghim chính thức trên Google Maps. Dựa vào thống kê "Giờ đông khách" trên Maps, lưu lượng khách tại quán đạt đỉnh và thường "hơi đông đúc" vào các khung giờ chiều tối (khoảng 18h), đặc biệt là vào các dịp cuối tuần như Chủ Nhật.
- **Google Maps:** [Minh Thu Hair Studio](https://www.google.com/maps/place/Minh+Thu+Hair+Studio/data=!4m2!3m1!1s0x0:0x50a7bee037cf9466)
- **Facebook:** [Salon Tóc MINH THU](https://www.facebook.com/SalonTocMinhThu/)
- **Tiktok:** Chưa có

**125. Đại Phát In - Quảng Cáo**
- **Địa chỉ:** 237 Lê Lợi - Gia Viên - HP
- **SĐT:** 0989.324.588
- **Ảnh tham chiếu:** [20260701_145819.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145819.jpg)
- **Lĩnh vực:** Dịch vụ In ấn / Quảng cáo / Quà tặng (B2B & B2C).
- **Lưu lượng khách:** Hoạt động ổn định. Đây là một cơ sở dịch vụ truyền thống với tệp khách hàng địa phương duy trì đều đặn. Dù trên Google Maps số lượng đánh giá còn khá khiêm tốn (khoảng 2 đánh giá), nhưng cơ sở này lại sở hữu một Fanpage Facebook tương đối sôi động với hơn 1.600 người theo dõi và tương tác tốt. Do đặc thù ngành in ấn quảng cáo chủ yếu làm việc qua các hợp đồng, đơn đặt hàng sỉ hoặc trao đổi qua mạng, nên lượng khách vãng lai tới trực tiếp cửa hàng có thể không quá đông đúc nhưng giao dịch thực tế vẫn diễn ra liên tục.
- **Google Maps:** [In Ấn Quảng Cáo Đại Phát](https://www.google.com/maps/place/In+%E1%BA%A4n+Qu%E1%BA%A3ng+C%C3%A1o+%C4%90%E1%BA%A1i+Ph%C3%A1t/data=!4m2!3m1!1s0x0:0x7c39b076f871f88e?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** [In Ấn Quảng Cáo Đại Phát](https://www.facebook.com/inandaiphathp)
- **Tiktok:** Chưa có

**126. Bánh Mì Chảo - Bò Bít Tết**
- **Địa chỉ:** 239 Lê Lợi
- **SĐT:** 0936.546.796
- **Ảnh tham chiếu:** [20260701_145819.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145819.jpg)
- **Lĩnh vực:** Nhà hàng / Quán ăn vặt (Bánh mì chảo, Bò bít tết).
- **Lưu lượng khách:** Khá ổn định. Dù quán chưa thiết lập điểm ghim chính thức trên Google Maps cũng như chưa có Fanpage hay Tiktok riêng, nhưng quán lại nhận được sự quan tâm và tương tác khá sôi nổi thông qua các bài viết review trên các hội nhóm ẩm thực địa phương (như Món Ngon Hải Phòng). Nhờ hiệu ứng truyền miệng và review tích cực từ cộng đồng mạng, quán vẫn duy trì được lượng khách khá tốt và thường đông đúc nhất vào các khung giờ cao điểm ăn uống buổi tối.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**127. Joni (Nến Thơm - Tinh Dầu & Quà Tặng)**
- **Địa chỉ:** 239 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145819.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145819.jpg)
- **Lĩnh vực:** Cửa hàng Nến thơm / Tinh dầu / Quà tặng (Tên chính xác: Juni Nến thơm Tinh dầu Quà tặng).
- **Lưu lượng khách:** Khá nhộn nhịp và đều đặn. Cửa hàng duy trì sự hiện diện online rất tốt với điểm ghim đầy đủ trên Google Maps và một Fanpage Facebook hoạt động thường xuyên. Dựa trên dữ liệu "Giờ đông khách" từ Google Maps, lưu lượng khách tại cơ sở này thường đạt mức "Đông khách như mọi khi" (Busy as usual) vào các khung giờ trưa (khoảng 11 giờ).
- **Google Maps:** [Juni Nến thơm Tinh dầu Quà tặng](https://www.google.com/maps/place/Juni+N%E1%BA%BFn+th%C6%A1m+Tinh+d%E1%BA%A7u+Qu%C3%A0+t%E1%BA%B7ng/data=!4m2!3m1!1s0x0:0x758b5b8294369456)
- **Facebook:** [Juni Nến thơm Tinh dầu Quà tặng](https://www.facebook.com/nenthomtinhdauhaiphong/)
- **Tiktok:** Chưa có

**128. Nhiên Quán (Hủ tiếu Nam Vang - Bún Thái Sài Gòn - Mỳ Ếch Măng Cay)**
- **Địa chỉ:** 243 Lê Lợi - Gia Viên - Hải Phòng
- **SĐT:** 0866.123.223
- **Ảnh tham chiếu:** [20260701_145822.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145822.jpg)
- **Lĩnh vực:** Nhà hàng / Quán ăn (Tên chính thức trên Maps là: Ghiền Quán).
- **Lưu lượng khách:** Khá đông khách và sở hữu độ viral rất lớn trên các nền tảng mạng xã hội. Dù chưa thiết lập Fanpage Facebook chính thức, quán đã có điểm ghim đầy đủ trên Google Maps và đặc biệt là đầu tư xây dựng hẳn một kênh Tiktok riêng biệt (Tiền Ghiền Quán) hoạt động cực kỳ hiệu quả. Cùng với chiến dịch khai trương rầm rộ tung nhiều voucher khuyến mãi hấp dẫn, quán đã thu hút thành công một lượng lớn Tiktoker, Food Reviewer đến quay video với lượt view ấn tượng. Không dừng lại ở đó, các bài post review về quán trên các hội nhóm Facebook ẩm thực quy mô lớn (như Hải Phòng Hôm Nay Ăn Gì) luôn nhận được hàng trăm bình luận tương tác, kéo theo lượng khách ghé thăm tấp nập và nhộn nhịp.
- **Google Maps:** [Ghiền Quán](https://www.google.com/maps/place/Ghi%E1%BB%81n+Qu%C3%A1n/data=!4m2!3m1!1s0x0:0x23411de877c29113)
- **Facebook:** Chưa có
- **Tiktok:** [@khang_tran6879](https://www.tiktok.com/@khang_tran6879)

**129. Trà Cúc 245 (Cafe Nguyên Chất - Trà Trái Cây Ủ Lạnh)**
- **Địa chỉ:** 245 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145822.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145822.jpg)
- **Lĩnh vực:** Quán đồ uống / Tiệm Trà & Cafe.
- **Lưu lượng khách:** Khá ảm đạm. Hiện tại quán hoàn toàn vắng bóng trên bản đồ Google Maps cũng như không có Fanpage hay kênh Tiktok chính thức nào. Nghiêm trọng hơn, dựa vào các thông tin xuất hiện trên mạng xã hội, hiện đang có các bài đăng rao sang nhượng lại mặt bằng của quán trên các hội nhóm. Điều này cho thấy quy mô kinh doanh của quán khá nhỏ lẻ, lượng khách có thể không đủ cao để duy trì chi phí hoạt động, hoặc chủ quán không còn khả năng quản lý nên đã phải đóng cửa/chuyển nhượng.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**130. ECOVACS TINECO (Đại lý phân phối ủy quyền chính hãng)**
- **Địa chỉ:** 247 Lê Lợi - TP. Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145822.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145822.jpg)
- **Lĩnh vực:** Cửa hàng Điện máy / Thiết bị thông minh (Showroom ủy quyền robot hút bụi lau nhà Ecovacs & Tineco - Có kết hợp vị trí chung với Mi Home/Xiaomi Hải Phòng).
- **Lưu lượng khách:** Hoạt động khá sôi nổi và uy tín trên mạng xã hội. Cơ sở này không chỉ đóng vai trò là cửa hàng offline mà còn sở hữu một Fanpage Facebook hoạt động mạnh mẽ mang tên "Ecovacs & Tineco - Hải Phòng" với khoảng 11.000 lượt theo dõi, minh chứng cho một tệp khách hàng tiềm năng lớn. Mặc dù trên Google Maps, địa chỉ này chủ yếu hiển thị vị trí hoặc gắn với thương hiệu Xiaomi (thiếu đánh giá độc lập cho mảng Ecovacs Tineco), nhưng với đặc thù phân phối sản phẩm thiết bị thông minh giá trị cao, giao dịch mua bán có thể diễn ra mạnh ở kênh tư vấn online hoặc khách chốt đơn qua mạng thay vì phải tới cửa hàng thường xuyên. Nhìn chung lượng khách và độ quan tâm của người dùng duy trì ở mức ổn định.
- **Google Maps:** [247 Lê Lợi](https://www.google.com/maps/place/247+P.+L%C3%AA+L%E1%BB%A3i,+Gia+Vi%C3%AAn,+H%E1%BA%A3i+Ph%C3%B2ng/)
- **Facebook:** [Ecovacs & Tineco - Hải Phòng](https://www.facebook.com/Ecovacs.HP/)
- **Tiktok:** Chưa có

**131. DREAME / MI HOME.VN / XIAOMI**
- **Địa chỉ:** (Cạnh 247 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145822.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145822.jpg)
- **Lĩnh vực:** Cửa hàng điện tử / Đồ gia dụng thông minh (Chuyên các sản phẩm Xiaomi, Dreame).
- **Lưu lượng khách:** Khá đông đúc và ổn định. Cửa hàng là một địa điểm uy tín và quen thuộc tại địa phương đối với các tín đồ công nghệ, duy trì sự hiện diện online rất mạnh với điểm ghim chính thức trên Google Maps, Fanpage Facebook và kênh Tiktok riêng biệt. Đặc biệt trên Google Maps, cửa hàng đã nhận được tới 270 lượt đánh giá với điểm số ấn tượng (4.3/5 sao). Điều này cho thấy mức độ phổ biến cao, sự quan tâm lớn và lượng khách ghé thăm thường xuyên tại cơ sở để trải nghiệm, mua sắm các thiết bị thông minh.
- **Google Maps:** [Xiaomi Hải Phòng - Mi Home](https://www.google.com/maps/place/Xiaomi+H%E1%BA%A3i+Ph%C3%B2ng+-+Mi+Home/data=!4m2!3m1!1s0x0:0xe1f293174380c616?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** [Fanpage Mi Hải Phòng](https://www.facebook.com/mihaiphong/?locale=vi_VN)
- **Tiktok:** [@mistorehaiphong](https://www.tiktok.com/@mistorehaiphong)

**132. AURA (Gội Đầu - Chà Gót - Nối Mi - Massage Cổ Vai Gáy)**
- **Địa chỉ:** Khu vực ngõ 259 Lê Lợi - Hải Phòng
- **SĐT:** 0989.983.444
- **Ảnh tham chiếu:** [20260701_145858.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145858.jpg)
- **Lĩnh vực:** Dịch vụ Làm đẹp / Spa (Gội đầu dưỡng sinh, massage cổ vai gáy, chà gót, nối mi).
- **Lưu lượng khách:** Khá vắng vẻ và trầm lắng trên không gian mạng. Quán hiện hoàn toàn vắng bóng trên bản đồ Google Maps và cũng không sở hữu bất kỳ Fanpage Facebook hay kênh Tiktok nào để tiếp cận khách hàng trực tuyến. Do nằm khuất trong ngõ và thiếu hụt các kênh marketing số, lưu lượng khách tại đây cực kỳ khó xác định, có khả năng tiệm chỉ mới mở hoặc chủ yếu phục vụ khách hàng quen sinh sống quanh khu vực đó.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**133. MI HOME.VN (Xiaomi Authorized Store)**
- **Địa chỉ:** 261 Lê Lợi (Có thông báo chuyển về 247B Lê Lợi)
- **SĐT:** 0888.888.26
- **Ảnh tham chiếu:** [20260701_145858.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145858.jpg)
- **Lĩnh vực:** Cửa hàng điện tử / Đồ gia dụng thông minh (Đại lý ủy quyền Xiaomi).
- **Lưu lượng khách:** Khá nhộn nhịp và có lượng khách ghé thăm đều đặn. Do cùng chung hệ thống và thương hiệu với cơ sở Xiaomi (quán 131), cửa hàng này sở hữu mức độ phổ biến cao trên mạng xã hội với Fanpage riêng (MiHomeEco) và chung điểm ghim cực "khủng" trên Google Maps. Theo dữ liệu thống kê, khách hàng thường đông đúc nhất vào lúc tan tầm (khoảng 17 giờ), và thời gian trải nghiệm mua sắm tại cửa hàng có thể kéo dài từ 15 phút đến vài tiếng đồng hồ để lựa chọn thiết bị công nghệ.
- **Google Maps:** [Xiaomi Hải Phòng - Mi Home](https://www.google.com/maps/place/Xiaomi+H%E1%BA%A3i+Ph%C3%B2ng+-+Mi+Home/data=!4m2!3m1!1s0x0:0xe1f293174380c616)
- **Facebook:** [MiHomeEco](https://www.facebook.com/MiHomeEco)
- **Tiktok:** Chưa có

**134. In Đại Thắng (Thiệp Cưới Đại Thắng)**
- **Địa chỉ:** (Cạnh 261 Lê Lợi)
- **SĐT:** 0983.568.101
- **Ảnh tham chiếu:** [20260701_145858.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145858.jpg)
- **Lĩnh vực:** Dịch vụ In ấn / In thiệp cưới.
- **Lưu lượng khách:** Ở mức vừa phải và đều đặn. Cửa hàng có sự hiện diện online cơ bản với điểm ghim trên Google Maps và một Fanpage Facebook. Tuy nhiên, mức độ tương tác trực tuyến không cao (trên Google Maps chưa nhận được đánh giá nào). Bù lại, dựa trên biểu đồ thời gian đông khách của Google Maps, cửa hàng vẫn có những khung giờ thu hút khách khá tốt (ví dụ như hơi đông đúc vào khoảng 15h chiều các ngày Chủ Nhật). Điều này phản ánh rõ đặc thù của một cơ sở kinh doanh dịch vụ in ấn truyền thống: phục vụ lượng khách quen và vãng lai offline rất ổn định nhưng chưa chú trọng nhiều vào các kênh đánh giá trên mạng.
- **Google Maps:** [In Đại Thắng](https://www.google.com/maps/place/In+%C4%90%E1%BA%A1i+Th%E1%BA%AFng/data=!4m2!3m1!1s0x0:0x53a9a39df3cd6de7)
- **Facebook:** [In Đại Thắng](https://www.facebook.com/p/In-%C4%90%E1%BA%A1i-Th%E1%BA%AFng-100035516631653/)
- **Tiktok:** Chưa có

**135. Xí Nghiệp Tập Thể Thương Binh Quang Minh**
- **Địa chỉ:** 280 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 0313.826.038
- **Ảnh tham chiếu:** [20260703_155707.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155707.jpg)
- **Lĩnh vực:** Hợp tác xã Sản xuất kinh doanh đa ngành (chuyên sản xuất các sản phẩm kim loại và dịch vụ đa ngành nghề dành cho thương bệnh binh và người khuyết tật - Website: quangminhgroup.vn).
- **Lưu lượng khách:** Không đông khách vãng lai - Đây là đơn vị sản xuất công nghiệp theo mô hình hợp tác xã thương binh (HTX), không phải cửa hàng bán lẻ hay dịch vụ dành cho khách vãng lai thông thường. Chủ yếu giao dịch theo dạng B2B (đối tác doanh nghiệp). Trên Google Maps chỉ có 1 đánh giá (3,0 sao), cho thấy mức độ hiện diện online rất thấp. Tuy nhiên, đây là đơn vị có uy tín lớn về mặt xã hội và chính trị - từng được nhiều lãnh đạo cấp cao của Đảng, Nhà nước và Quân đội đến thăm (trong đó có nguyên Thủ tướng Nguyễn Xuân Phúc và Đại tướng Võ Nguyên Giáp). Vốn điều lệ 925 tỷ đồng, doanh thu năm 2021 đạt ~187 tỷ đồng, với 96 lao động (82% là thương binh).
- **Google Maps:** [Xí Nghiệp Tập Thể Thương Binh Quang Minh](https://www.google.com/maps/place/X%C3%AD+Nghi%E1%BB%87p+T%E1%BA%ADp+Th%E1%BB%83+Th%C6%B0%C6%A1ng+Binh+Quang+Minh/@20.8533151,106.6872832,823m/data=!3m2!1e3!4b1!4m6!3m5!1s0x314a73cfffffffff:0x203f060e2435fe53)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**136. Soulea andmore (Tiệm trà & coffee) / CAFE 280**
- **Địa chỉ:** 280 Lê Lợi - Thành phố Hải Phòng
- **SĐT:** 0936.685.511
- **Ảnh tham chiếu:** [20260703_155707.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155707.jpg)
- **Lĩnh vực:** Quán Cà phê / Tiệm Trà (Tên chính thức: Soul Tea - Chuyên trà sữa, trà pha máy, oolong, cà phê - Giờ mở cửa: 7:00 – 22:00).
- **Lưu lượng khách:** Đông đúc và đều đặn trong ngày. Quán hiện có điểm ghim trên Google Maps với đánh giá rất tốt (4.9⭐/5 sao) và Fanpage Facebook riêng (~502 người theo dõi). Dù là quán còn khá mới nhưng lượng khách rất ổn định và tập trung đông nhất vào 2 khung giờ: buổi sáng (10h–11h) và cuối ngày (gần 22h). Đặc biệt, nhiều video review từ các Tiktoker du lịch ẩm thực địa phương (như haiphongholic, ansaphaiphong...) đã ghi nhận quán là điểm check-in "rất xinh" và thu hút giới trẻ đến trải nghiệm, giúp quán nhanh chóng tạo được độ nhận diện.
- **Google Maps:** [Soul Tea](https://www.google.com/maps/place/SOUL+TEA/@20.853463,106.6872162,823m/data=!3m2!1e3!4b1!4m6!3m5!1s0x314a7b005d0d90c3:0x12d5dde16c98ff1c)
- **Facebook:** [Soul Tea andmore](https://www.facebook.com/soulteaandmore)
- **Tiktok:** Chưa có

**137. Đại Lý Siamgas Tâm Chinh**
- **Địa chỉ:** Số 280 Lê Lợi - Ngô Quyền
- **SĐT:** 02253.832.701 - 0906.268.601
- **Ảnh tham chiếu:** [20260703_155707.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155707.jpg)
- **Lĩnh vực:** Đại lý phân phối Khí gas LPG (Chuyên kinh doanh bình gas dân dụng thương hiệu Siamgas - nhập khẩu từ Thái Lan).
- **Lưu lượng khách:** Rất thấp và không xác định được - Hiện Google Maps đã đánh dấu cơ sở này là **"Đóng cửa vĩnh viễn" (Permanently Closed)**. Không có bất kỳ đánh giá nào, không có dữ liệu giờ cao điểm, và cũng không có sự hiện diện nào trên các mạng xã hội. Với thực trạng đã đóng cửa, khả năng cao cơ sở này đã ngừng hoạt động hoàn toàn. Anh/Chị cần xác minh lại thực tế tại địa chỉ 280 Lê Lợi xem tiệm có còn kinh doanh hay không.
- **Google Maps:** [Siam Gas](https://maps.app.goo.gl/X1sp26gFjQWaVHck8)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**138. Cafe Muối (Classic Coffee Art)**
- **Địa chỉ:** 282 Lê Lợi
- **SĐT:** 0984 181 765
- **Ảnh tham chiếu:** [20260703_155707.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155707.jpg)
- **Lĩnh vực:** Quán Cà phê / Giải trí (Tên chính thức: 282 Coffee :Classic Coffee Art - Phục vụ cà phê, đồ uống, và chiếu bóng đá).
- **Lưu lượng khách:** Khá ổn định nhưng chủ yếu là khách nội bộ. Quán mang tính chất phục vụ tệp khách địa phương quen thuộc với các hoạt động giải trí như xem bóng đá. Mặc dù sở hữu Fanpage Facebook riêng nhưng lượng tương tác khá nhỏ (~244 người theo dõi). Tuy nhiên, nhờ món "cafe muối kem tươi" đặc trưng, quán đã thu hút được một số Tiktoker ẩm thực địa phương (như haiphongholic, tungbaland) đến review, tạo ra được độ viral nhất định và thu hút thêm một lượng khách vãng lai tò mò muốn trải nghiệm.
- **Google Maps:** [282 Coffee :Classic Coffee Art](https://www.google.com/maps/search/282+L%C3%AA+L%E1%BB%A3i+H%E1%BA%A3i+Ph%C3%B2ng+Coffee/)
- **Facebook:** [282 Coffee](https://www.facebook.com/282LeLoiNgoQuyenHaiPhong/)
- **Tiktok:** Chưa có

**139. Cửa Hàng Hưng Việt (Mua Bán Trao Đổi Các Loại Xe Máy)**
- **Địa chỉ:** 324 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 0836.311.950
- **Ảnh tham chiếu:** [20260703_155604.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155604.jpg)
- **Lĩnh vực:** Mua Bán Trao Đổi Các Loại Xe Máy / Doanh nghiệp tư nhân.
- **Lưu lượng khách:** Không có thông tin do cơ sở này hiện tại đã ngừng hoạt động/đóng cửa.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**140. VẠN XUÂN HOTEL**
- **Địa chỉ:** 326 Lê Lợi - HP
- **SĐT:** 0225.3566.780
- **Ảnh tham chiếu:** [20260703_155604.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155604.jpg)
- **Lĩnh vực:** Khách sạn / Công ty TNHH Thương mại Dịch vụ Du lịch Vạn Xuân.
- **Lưu lượng khách:** Khá ổn định và được tin tưởng. Khách sạn Vạn Xuân sở hữu một Fanpage Facebook khá mạnh với hơn 5.000 người theo dõi và thường xuyên cập nhật dịch vụ. Trên Google Maps, cơ sở này cũng nhận được nhiều đánh giá tích cực từ khách hàng (trung bình ~4.2 sao). Mặc dù chưa có kênh TikTok chính thức, nhưng khách sạn đã bắt đầu xuất hiện trên các video review của giới Tiktoker địa phương (ví dụ như kênh mokhoethaiphong), giúp tăng thêm độ nhận diện và thu hút khách du lịch, khách công tác đến lưu trú thường xuyên.
- **Google Maps:** [Khách sạn Vạn Xuân](https://www.google.com/maps/place/Kh%C3%A1ch+s%E1%BA%A1n+V%E1%BA%A1n+Xu%C3%A2n/data=!4m2!3m1!1s0x0:0x592fb9482918080f)
- **Facebook:** [Vạn Xuân Travel](https://www.facebook.com/Vanxuantravel/)
- **Tiktok:** Chưa có

**141. Đại Lý Sữa VINAMILK**
- **Địa chỉ:** 330 Lê Lợi
- **SĐT:** 031.845.419
- **Ảnh tham chiếu:** [20260703_155604.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155604.jpg)
- **Lĩnh vực:** Cửa hàng Thực phẩm / Siêu thị mini (Đại lý phân phối sữa Vinamilk - Hệ thống Giấc mơ sữa Việt).
- **Lưu lượng khách:** Khá ổn định. Đây là cửa hàng thuộc hệ thống phân phối chuẩn "Giấc mơ sữa Việt" của Vinamilk, sở hữu không gian rộng rãi, chuyên phục vụ cả khách mua lẻ và đổ sỉ cho các đại lý nhỏ hơn trong khu vực. Tuy trên mạng chưa có nhiều thông tin đánh giá (Google Maps chỉ có 1 đánh giá 5 sao, chưa có Facebook riêng), nhưng với lợi thế thương hiệu lớn mạnh của Vinamilk và vị trí đắc địa trên phố Lê Lợi, cửa hàng này chắc chắn đảm bảo được một lượng khách hàng địa phương trung thành thường xuyên lui tới mua sắm các sản phẩm dinh dưỡng thiết yếu.
- **Google Maps:** [Đại Lý Sữa Vinamilk](https://www.google.com/maps/place/%C4%90%E1%BA%A1i+L%C3%BD+S%E1%BB%AFa+Vinamilk/data=!4m2!3m1!1s0x0:0x1c798a3fac0d7e52?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** Chưa có
- **Tiktok:** [TikTok Review](https://www.tiktok.com/@dauhp16/video/7496113173762673938)

**142. TUNG STORE**
- **Địa chỉ:** 371 Lê Lợi
- **SĐT:** 0949.318.889
- **Ảnh tham chiếu:** [20260701_150118.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150118.jpg)
- **Lĩnh vực:** Cửa hàng Thời trang nam (Men's clothing store).
- **Lưu lượng khách:** Khá tốt và đều đặn. Theo dữ liệu "Giờ đông khách" của Google Maps, cửa hàng có lưu lượng khách hàng ổn định. Nhiều thời điểm trong tuần (ví dụ: 13h Chủ Nhật) được đánh giá là "Đông khách như mọi khi" (Busy as usual), cho thấy lượng khách ra vào mua sắm rất ổn định. Cửa hàng cũng duy trì một Fanpage Facebook để cập nhật mẫu mã sản phẩm, phục vụ tốt tệp khách hàng nam giới tại khu vực.
- **Google Maps:** [Shop Thời Trang Nam TUNG STORE](https://www.google.com/maps/place/Shop+Th%E1%BB%9Di+Trang+Nam+TUNG+STORE/data=!4m2!3m1!1s0x0:0x896dc644cabd2b38)
- **Facebook:** [Tùng- Store 62 Lê Chân](https://www.facebook.com/p/T%C3%B9ng-Store-62-L%C3%AA-Ch%C3%A2n-100065710715391/)
- **Tiktok:** Chưa có

**143. Coffee & More Chill Pub (Opium Chill Bar)**
- **Địa chỉ:** 373A Lê Lợi - NQ - HP
- **SĐT:** 0943.968.234
- **Ảnh tham chiếu:** [20260701_150118.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150118.jpg)
- **Lĩnh vực:** Quán Cà phê / Chill Pub / Bar.
- **Lưu lượng khách:** Rất vắng và lưu lượng thấp. Có vẻ như quán mới mở hoặc kinh doanh chưa phổ biến. Hiện tại, địa điểm 373A Lê Lợi chưa được đăng ký vị trí kinh doanh chính thức với tên quán trên Google Maps nên không có dữ liệu đánh giá hay giờ cao điểm. Trang Fanpage Facebook của quán cũng chỉ có vỏn vẹn khoảng 16 người theo dõi với lượng tương tác cực kỳ thấp.
- **Google Maps:** Chưa có
- **Facebook:** [Coffee & More Chill Pub](https://www.facebook.com/p/Coffee-More-Chill-Pub-61553866975667/)
- **Tiktok:** Chưa có

**144. Nội Thất The One (Công ty TNHH Thương Mại Minh Tuấn)**
- **Địa chỉ:** 375 Lê Lợi, TP. Hải Phòng
- **SĐT:** 0903.203.126
- **Ảnh tham chiếu:** [20260701_150118.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150118.jpg)
- **Lĩnh vực:** Đại lý phân phối nội thất văn phòng (Bán buôn giường, tủ, bàn ghế thương hiệu The One, Fami, 190, Xuân Hòa).
- **Lưu lượng khách:** Không có thông tin đánh giá. Cửa hàng không có điểm ghim chính thức trên Google Maps tại địa chỉ 375 Lê Lợi và cũng không sở hữu Fanpage Facebook hay kênh TikTok nào. Do đặc thù là đại lý phân phối/bán buôn nội thất văn phòng cho doanh nghiệp (B2B), cửa hàng ít khi chú trọng vào việc thu hút khách mua lẻ qua các kênh mạng xã hội, dẫn đến việc không có dữ liệu đánh giá về lưu lượng khách.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**145. Cửa Hàng VEST (Vest - Đóng tiền là... Thợ Màu)**
- **Địa chỉ:** 377 Lê Lợi - TP. HP
- **SĐT:** Không có
- **Ảnh tham chiếu:** [20260701_150118.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150118.jpg)
- **Lĩnh vực:** Cửa hàng Quần áo nam (Tên thực tế: VEST STORE - Chuyên vest nam).
- **Lưu lượng khách:** Không có đủ số liệu thực tế để đánh giá. Cửa hàng có vị trí được đánh dấu trên Google Maps nhưng chưa nhận được bất kỳ đánh giá hay bình luận nào từ khách hàng. Fanpage Facebook của tiệm cũng mới được thành lập nên lượng theo dõi và tương tác vẫn còn rất hạn chế.
- **Google Maps:** [VEST STORE](https://maps.google.com/maps?cid=0x314a7ba337d44c75:0x26a932db664f1180)
- **Facebook:** [VEST STORE](https://www.facebook.com/profile.php?id=100066484104967)
- **Tiktok:** Chưa có

**146. Công Ty Luật TNHH Niềm Tin Công Lý / BUNS**
- **Địa chỉ:** 381 Lê Lợi (Buns)
- **SĐT:** 02253.596.979 (Luật)
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)
- **Lĩnh vực:** Thời trang trẻ em (Kidswear) & Dịch vụ pháp lý / Luật sư (Hai cơ sở hoạt động chung địa chỉ: Buns Việt Nam bán quần áo trẻ em và Công ty Luật Niềm Tin Công Lý tư vấn luật).
- **Lưu lượng khách:** Bức tranh đối lập giữa 2 cơ sở. Đối với cửa hàng thời trang BUNS, đây là địa điểm rất đông khách và nổi tiếng trong khu vực. Fanpage Facebook có hơn 28.800 người theo dõi, tương tác cao, kênh TikTok thu hút hàng chục nghìn lượt xem. Cửa hàng được đầu tư khang trang và phụ huynh thường xuyên đưa con tới check-in dịp Lễ Tết. Ngược lại, đối với Công ty Luật, do đặc thù ngành dịch vụ pháp lý, lưu lượng chủ yếu là khách hàng đặt lịch hẹn trước, không có lượng khách vãng lai thường xuyên.
- **Google Maps:** [Buns Việt Nam](https://www.google.com/maps/place/Buns+Vi%E1%BB%87t+Nam/data=!4m7!3m6!1s0x314a7bc304ce5ccb:0xa528ba3ee5606627!8m2!3d20.8532043!4d106.6872314!16s%2Fg%2F11m6s739ds)
- **Facebook:** [Buns Việt Nam](https://www.facebook.com/bunsvnkidwear/)
- **Tiktok:** [Buns Việt Nam](https://www.tiktok.com/@bunsvietnam)

**147. ĐỨC LỘC APPLE (Mua Bán Sửa Chữa iPhone Chính Hãng)**
- **Địa chỉ:** 383 Lê Lợi
- **SĐT:** 0926.222.863
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)
- **Lĩnh vực:** Cửa hàng điện thoại di động (Mua bán, sửa chữa iPhone và các sản phẩm Apple chính hãng).
- **Lưu lượng khách:** Cửa hàng có lưu lượng khách khá và nhận được nhiều phản hồi tích cực. Trang Fanpage Facebook hiện có hơn 4.300 người theo dõi với mức độ tương tác ổn định. Đặc biệt, trên nền tảng Google Maps, cửa hàng đã nhận được 12 lượt đánh giá đạt điểm tuyệt đối 5.0/5 sao, cho thấy uy tín và chất lượng dịch vụ tốt trong khu vực.
- **Google Maps:** [Đức Lộc Apple](https://www.google.com/maps/place/%C4%90%E1%BB%A9c+L%E1%BB%99c+Apple/data=!4m2!3m1!1s0x0:0xd037ccb80edd98f3)
- **Facebook:** [Đức Lộc Apple](https://www.facebook.com/duclocapple383leloi/)
- **Tiktok:** Chưa có

**148. Nhóp Nhép (Bánh Mỳ Muối Ớt)**
- **Địa chỉ:** 385 Lê Lợi - HP
- **SĐT:** 0839.979.797
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)
- **Lĩnh vực:** Quán Ăn vặt (Chuyên bánh mì nướng muối ớt, bánh mì kẹp xúc xích & trà trái cây).
- **Lưu lượng khách:** Khá nổi và phổ biến với giới trẻ. Mặc dù trên Google Maps ít người đánh giá (chỉ khoảng 4 review) và chưa có trang Facebook chính thức, quán thường xuyên được nhắc đến trên các hội nhóm ẩm thực địa phương (như "Ăn Sập Hải Phòng") với nhiều bình luận khẳng định quán "lúc nào cũng đông". Lượng khách thực tế và độ phủ sóng truyền miệng trên MXH của quán ăn vặt này rất tốt.
- **Google Maps:** [Bánh mì Nhóp Nhép](https://www.google.com/maps/place/B%C3%A1nh+m%C3%AC+Nh%C3%B3p+Nh%C3%A9p/data=!4m2!3m1!1s0x0:0x31703f14d1df46ac)
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**149. Trung Tâm Bồi Dưỡng Kiến Thức Cát Khánh**
- **Địa chỉ:** Số 387 Lê Lợi, P. Gia Viên, TP. Hải Phòng (Hiện đã chuyển sang cơ sở mới tại Căn TT 07.8 và TT 07.9 shophouse Tổng kho 3 Lạc Viên, đường Lê Thánh Tông).
- **SĐT:** 0976.694.699 - 0922.864.864
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)
- **Lĩnh vực:** Giáo dục (Trung tâm luyện thi, bồi dưỡng kiến thức các môn học Toán, Văn, Anh, Lý, Hóa...).
- **Lưu lượng khách:** Đông đúc và có uy tín cao. Trung tâm là một địa chỉ quen thuộc của nhiều học sinh tại Hải Phòng với lượng học sinh ra vào lớn. Fanpage Facebook của trung tâm có tương tác rất tốt với hơn 20.000 người theo dõi. Hiện tại trung tâm đã chuyển sang địa điểm mới khang trang hơn để phục vụ số lượng học viên ngày càng đông.
- **Google Maps:** [Trung tâm Bồi dưỡng Kiến thức Hải Phòng](https://www.google.com/maps/dir//Trung+t%C3%A2m+B%E1%BB%93i+d%C6%B0%E1%BB%A1ng+Ki%E1%BA%BFn+th%E1%BB%A9c+H%E1%BA%A3i+Ph%C3%B2ng,+T%E1%BB%95ng+kho+3+L%E1%BA%A1c+Vi%C3%AAn,+C%C4%83n+TT+07.8,+TT07.9+P+L%C3%AA+Th%C3%A1nh+T%C3%B4ng,+Khu+nh%C3%A0+%E1%BB%9F+X%C3%A3+h%E1%BB%99i,+Ng%C3%B4+Quy%E1%BB%81n,+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x314a7b709b899ad3:0xfd50e852b3ef0999?sa=X&ved=1t:57443&ictx=111)
- **Facebook:** [Trung tâm Bồi dưỡng Kiến thức Hải Phòng](https://www.facebook.com/LuyenthiHaiPhong2012/)
- **Tiktok:** Chưa có

**150. Điểm Trạm Y Tế Gia Viên (Ủy Ban Nhân Dân Phường Gia Viên)**
- **Địa chỉ:** Số 389 Lê Lợi, Phường Gia Viên, TP Hải Phòng
- **SĐT:** 0225.3847.375
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)
- **Lĩnh vực:** Y tế / Khám chữa bệnh / Hành chính công (Điểm trạm y tế trực thuộc UBND Phường Gia Viên / Trung tâm y tế quận Ngô Quyền).
- **Lưu lượng khách:** Lưu lượng không đông đúc hàng ngày do tính chất của một trạm y tế cơ sở. Nơi này chủ yếu chỉ đông người dân đến vào các đợt khám sức khỏe định kỳ, phát thuốc bảo hiểm y tế hoặc trong các chiến dịch tiêm chủng mở rộng (ví dụ như cho trẻ uống Vitamin A) do địa phương tổ chức.
- **Facebook:** [UBND Phường Gia Viên](https://www.facebook.com/phuonggiavien.HP/)
- **Tiktok:** Chưa có

**151. HMK Eyewear**
- **Địa chỉ:** (Cạnh LUUFIT)
- **SĐT:** Không có
- **Ảnh tham chiếu:** [20260701_145306.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145306.jpg)
- **Lĩnh vực:** Cửa hàng kính mát / Cửa hàng kính mắt (Eyewear store).
- **Lưu lượng khách:** Rất đông khách và nổi tiếng tại khu vực. Cửa hàng nhận được đánh giá cao trên Google Maps (4.9 sao với 223 lượt đánh giá). Ngoài ra, độ phổ biến của thương hiệu này trên mạng xã hội rất mạnh, các bài đăng trên Facebook có hàng nghìn lượt tương tác và các video quảng bá trên TikTok thu hút từ hàng chục nghìn đến trên 140 nghìn lượt xem.
- **Google Maps:** [MẮT KÍNH HMK - HẢI PHÒNG](https://www.google.com/maps/place/M%E1%BA%AET+K%C3%8DNH+HMK+-+H%E1%BA%A2I+PH%C3%92NG/data=!4m2!3m1!1s0x0:0x1e32447317cc075c)
- **Facebook:** [MẮT KÍNH HMK - HẢI PHÒNG](https://www.facebook.com/matkinhhmk.56665/)
- **Tiktok:** [TikTok HMK Eyewear](https://www.tiktok.com/@hmkeyewear_official)

**152. CHILLA Hair & Matcha**
- **Địa chỉ:** (Cạnh Minh Thu Hair Studio trên phố Lê Lợi)
- **SĐT:** Không có
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)
- **Lĩnh vực:** Tiệm cắt tóc & Quán Cafe (Hair Salon chuẩn Hàn & Matcha Cafe).
- **Lưu lượng khách:** Quán mới khai trương khoảng 2-3 tháng nên lượng khách ban đầu chưa quá xô bồ, nhưng đang dần thu hút sự chú ý. Hiện tại, trang Facebook của quán đã có hơn 140 người theo dõi. Trên Google Maps, tiệm nhận được 8 đánh giá với mức điểm khá tốt là 4.5 sao. Với mô hình kinh doanh kết hợp độc đáo giữa cắt tóc và thưởng thức matcha thư giãn riêng tư, quán hứa hẹn sẽ là địa điểm "chill" mới cho giới trẻ.
- **Google Maps:** [Chilla Hair Hải Phòng](https://www.google.com/maps/place/Chilla+Hair+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x0:0x685733d49d6ff85c)
- **Facebook:** [Chilla Hair Hải Phòng](https://www.facebook.com/p/Chilla-Hair-Hải-Phòng-61577555230566/)
- **Tiktok:** [TikTok Abeltran](https://www.tiktok.com/@abeltran4593)

**153. Bệnh viện Mắt Quốc Tế Việt - Nga Hải Phòng**
- **Địa chỉ:** (Khu vực phường An Biên, gần ngã tư)
- **SĐT:** 094.986.9...
- **Ảnh tham chiếu:** [20260703_160509.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160509.jpg)
- **Lĩnh vực:** Y tế / Khám chữa bệnh (Bệnh viện chuyên khoa mắt).
- **Lưu lượng khách:** Bệnh viện có lưu lượng khách thăm khám ổn định và rất đông người đến. Trên Google Maps, bệnh viện nhận được sự đánh giá cực kỳ tích cực với 568 bài review đạt điểm số trung bình rất cao là 4.9/5 sao, cho thấy uy tín và chất lượng dịch vụ y tế hàng đầu tại khu vực.
- **Google Maps:** [Bệnh viện Mắt Quốc tế Việt - Nga - Hải Phòng](https://www.google.com/maps/place/B%E1%BB%87nh+vi%E1%BB%87n+M%E1%BA%AFt+Qu%E1%BB%91c+t%E1%BA%BF+Vi%E1%BB%87t+-+Nga+-+H%E1%BA%A3i+Ph%C3%B2ng/data=!4m2!3m1!1s0x0:0x2bf6c50a32a457f9?sa=X&ved=1t:2428&ictx=111)
- **Facebook:** [Bệnh Viện Mắt Quốc Tế Việt - Nga Hải Phòng](https://www.facebook.com/matvietngahaiphong/?locale=vi_VN)
- **Tiktok:** Chưa có

**154. Bia Hà Nội - Hải Dương / Lẩu Nướng Suri Plus+**
- **Địa chỉ:** Đường Lê Lợi
- **SĐT:** Không có
- **Ảnh tham chiếu:** [20260701_144239.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144239.jpg)
- **Lĩnh vực:** Quán nhậu / Ăn uống (Bia hơi, Lẩu nướng).
- **Lưu lượng khách:** Là một điểm đến dạng quán nhậu bình dân vỉa hè / lẩu nướng kết hợp bia hơi, mô hình này thường khá đông khách vào các buổi chiều tối nhờ không gian thoải mái và phục vụ nhu cầu ăn nhậu bình dân.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**155. Quán Chuột Hải Sản Tự Nướng Rất Sương (Ăn Vặt Sài Gòn - Nướng - Lẩu Cua Bể)**
- **Địa chỉ:** Đường Lê Lợi
- **SĐT:** Không có
- **Ảnh tham chiếu:** [20260701_144239.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144239.jpg)
- **Lĩnh vực:** Quán ăn vỉa hè / Quán nhậu (Hải sản tự nướng, lẩu cua bể, ăn vặt).
- **Lưu lượng khách:** Thuộc mô hình quán nướng lẩu bình dân tại địa phương, chuyên phục vụ nhu cầu ăn nhậu và tụ tập bạn bè vào buổi tối. Mặc dù không có sự hiện diện lớn trên internet, quán vẫn thu hút lượng khách ổn định là người dân sinh sống quanh khu vực đường Lê Lợi.
- **Google Maps:** Chưa có
- **Facebook:** Chưa có
- **Tiktok:** Chưa có

**156. Circle K**
- **Địa chỉ:** 27 Lê Lợi, Phường Máy Tơ, Quận Ngô Quyền, Hải Phòng
- **SĐT:** Không có
- **Ảnh tham chiếu:** [20260701_144736.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144736.jpg)
- **Lĩnh vực:** Cửa hàng tiện lợi 24/7 (Convenience Store).
- **Lưu lượng khách:** Là chuỗi cửa hàng tiện lợi quốc tế quen thuộc, hoạt động 24/7, phục vụ đa dạng mặt hàng thiết yếu, đồ ăn nhanh và chỗ ngồi tại chỗ. Quán có lưu lượng khách rất đông đúc và xuyên suốt, đặc biệt là giới trẻ và học sinh sinh viên.
- **Google Maps:** [Circle K Lê Lợi](https://www.google.com/maps/search/Circle+K+L%C3%AA+L%E1%BB%A3i+H%E1%BA%A3i+Ph%C3%B2ng)
- **Facebook:** [Circle K Vietnam](https://www.facebook.com/CircleKVietnam/)
- **Tiktok:** [Circle K Vietnam](https://www.tiktok.com/@circlekvietnam)

**157. Mixue (Ice Cream & Tea)**
- **Địa chỉ:** 45 Lê Lợi, Phường Máy Tơ, Quận Ngô Quyền, Hải Phòng
- **SĐT:** Không có
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)
- **Lĩnh vực:** Đồ uống / Tráng miệng (Kem tươi và Trà sữa).
- **Lưu lượng khách:** Mixue là thương hiệu đồ uống "quốc dân" với mức giá cực kỳ phải chăng, do đó lượng khách ra vào mua kem và trà sữa luôn tấp nập. Khu vực Lê Lợi cũng không ngoại lệ, quán đặc biệt đông khách vào mùa hè, buổi tối hoặc những giờ tan tầm của học sinh.
- **Google Maps:** [Mixue Lê Lợi](https://www.google.com/maps/search/Mixue+L%C3%AA+L%E1%BB%A3i+H%E1%BA%A3i+Ph%C3%B2ng)
- **Facebook:** [Mixue Vietnam](https://www.facebook.com/Mixue.Vietnam/)
- **Tiktok:** [Mixue Vietnam](https://www.tiktok.com/@mixue.vietnam)
`;

function importDetailedShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  let sheetName = "Data Chi Tiết Powa";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Data Chi Tiết Powa " + count;
    count++;
  }
  const sheet = spreadsheet.insertSheet(sheetName);
  
  const headers = ["STT", "Tên Cửa Hàng", "Địa Chỉ", "SĐT", "Ảnh Tham Chiếu", "Lĩnh Vực", "Lưu Lượng", "Google Maps", "Facebook", "Tiktok"];
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#e6f2ff").setFontSize(11);
  
  const folderId = '1ZBK-U-CuQo_jxdp6A2BbAEcLSohx0MNl';
  const fileUrlMap = {};
  try {
    const folder = DriveApp.getFolderById(folderId);
    const files = folder.getFiles();
    while (files.hasNext()) {
      const f = files.next();
      fileUrlMap[f.getName()] = f.getUrl();
    }
  } catch (e) {
    Logger.log("Không thể truy cập thư mục Drive: " + e.message);
  }

  const lines = MARKDOWN_DATA.split('\n');
  let currentShop = null;
  const dataToInsert = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    if (line.startsWith("**") && /^\*\*\d+\./.test(line)) {
      if (currentShop) {
        dataToInsert.push(currentShop);
      }
      
      let cleanLine = line.replace(/\*\*/g, ""); 
      let match = cleanLine.match(/^(\d+)\.\s*(.*)/);
      
      if (match) {
        currentShop = {
          stt: match[1],
          name: match[2],
          address: "",
          phone: "",
          image: "",
          domain: "",
          traffic: "",
          gmap: "",
          fb: "",
          tiktok: ""
        };
      }
    }
    else if (line.startsWith("- **Địa chỉ:**")) {
      if (currentShop) currentShop.address = line.replace("- **Địa chỉ:**", "").trim();
    }
    else if (line.startsWith("- **SĐT:**")) {
      if (currentShop) {
        let p = line.replace("- **SĐT:**", "").trim();
        p = p.replace(/\s+-\s+/g, "\n").replace(/,\s+/g, "\n").replace(/\s*\/\s*/g, "\n");
        currentShop.phone = p;
      }
    }
    else if (line.startsWith("- **Ảnh tham chiếu:**")) {
      if (currentShop) currentShop.image = line.replace("- **Ảnh tham chiếu:**", "").trim();
    }
    else if (line.startsWith("- **Lĩnh vực:**")) {
      if (currentShop) currentShop.domain = line.replace("- **Lĩnh vực:**", "").trim();
    }
    else if (line.startsWith("- **Lưu lượng khách:**")) {
      if (currentShop) currentShop.traffic = line.replace("- **Lưu lượng khách:**", "").trim();
    }
    else if (line.startsWith("- **Google Maps:**")) {
      if (currentShop) currentShop.gmap = line.replace("- **Google Maps:**", "").trim();
    }
    else if (line.startsWith("- **Facebook:**")) {
      if (currentShop) currentShop.fb = line.replace("- **Facebook:**", "").trim();
    }
    else if (line.startsWith("- **Tiktok:**")) {
      if (currentShop) currentShop.tiktok = line.replace("- **Tiktok:**", "").trim();
    }
  }
  
  if (currentShop) {
    dataToInsert.push(currentShop);
  }
  
  const values = [];
  
  dataToInsert.forEach((shop, index) => {
    let imgStr = shop.image;
    let fnMatch = imgStr.match(/\[([^\]]+)\]/); 
    if (fnMatch) {
      let fn = fnMatch[1];
      if (fileUrlMap[fn]) {
        imgStr = `[${fn}](${fileUrlMap[fn]})`;
      }
    }
    
    values.push([
      index + 1,
      shop.name,
      shop.address,
      shop.phone,
      imgStr,
      shop.domain,
      shop.traffic,
      shop.gmap,
      shop.fb,
      shop.tiktok
    ]);
  });
  
  if (values.length > 0) {
    sheet.getRange(2, 4, values.length, 1).setNumberFormat("@");
    sheet.getRange(2, 1, values.length, 10).setValues(values);
    
    // Xử lý Rich Text Links cho Cột 5 (Ảnh), 8 (Map), 9 (FB), 10 (Tiktok)
    for (let col of [5, 8, 9, 10]) {
      const eRange = sheet.getRange(2, col, values.length, 1);
      const eValues = eRange.getValues();
      const richTexts = [];
      
      for (let r = 0; r < eValues.length; r++) {
        let cellText = String(eValues[r][0]);
        let rt = createRichTextWithLinks(cellText);
        richTexts.push([rt]);
      }
      eRange.setRichTextValues(richTexts);
    }
    
    // Căn chỉnh
    sheet.getRange(1, 1, values.length + 1, 10).setVerticalAlignment("middle");
    sheet.getRange(1, 1, values.length + 1, 1).setHorizontalAlignment("center");
    
    sheet.getRange(2, 2, values.length, 3).setWrap(true);  // Wrap Tên, Địa chỉ, SĐT
    sheet.getRange(2, 5, values.length, 1).setWrap(false); // Ngăn rớt dòng Ảnh
    sheet.getRange(2, 6, values.length, 2).setWrap(true);  // Wrap Lĩnh vực, Lưu lượng
    sheet.getRange(2, 8, values.length, 3).setWrap(false); // Ngăn rớt dòng Map, FB, Tiktok
    
    sheet.setColumnWidth(1, 50);   // STT
    sheet.setColumnWidth(2, 220);  // Tên Cửa Hàng
    sheet.setColumnWidth(3, 200);  // Địa Chỉ
    sheet.setColumnWidth(4, 120);  // SĐT
    sheet.setColumnWidth(5, 160);  // Ảnh Tham Chiếu
    sheet.setColumnWidth(6, 200);  // Lĩnh Vực
    sheet.setColumnWidth(7, 250);  // Lưu lượng
    sheet.setColumnWidth(8, 180);  // Map
    sheet.setColumnWidth(9, 180);  // FB
    sheet.setColumnWidth(10, 180); // Tiktok
  }
}

function createRichTextWithLinks(text) {
  if (!text) return SpreadsheetApp.newRichTextValue().setText("").build();
  const richTextBuilder = SpreadsheetApp.newRichTextValue();
  
  const regex = /\[([^\]]+)\]\((https?:\/\/[^\s\)]+|file:\/\/[^\s\)]+)\)/gi; 
  let cleanText = "";
  let lastIndex = 0;
  let links = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    cleanText += text.substring(lastIndex, match.index);
    let startLink = cleanText.length;
    cleanText += match[1]; 
    let endLink = cleanText.length;
    links.push({
      url: match[2],
      start: startLink,
      end: endLink
    });
    lastIndex = regex.lastIndex;
  }
  cleanText += text.substring(lastIndex);
  
  richTextBuilder.setText(cleanText || text);
  
  links.forEach(link => {
    if (link.url.startsWith('http')) {
      richTextBuilder.setLinkUrl(link.start, link.end, link.url);
    }
  });
  
  return richTextBuilder.build();
}
