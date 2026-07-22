// ==========================================
// CODE APPS SCRIPT IMPORT DỮ LIỆU CỬA HÀNG
// ==========================================

const MARKDOWN_DATA = `# Danh sách cửa hàng thị trường (Khách hàng Powa)

**1. Quán Nhậu Mừng (Nướng - Lẩu - Nhậu Xuyên Đêm)**
- **Địa chỉ:** Số 1 Lê Lợi
- **SĐT:** 0933 052 468
- **Ảnh tham chiếu:** [20260701_144154.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144154.jpg)

**2. TITI PHAM Patisserie**
- **Địa chỉ:** 02 Lê Lợi, Q. Ngô Quyền, Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161057.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161057.jpg)

**3. Đức Anh Quán (Bia Hơi Hải Phòng - Bia Chai - Lẩu Nướng)**
- **Địa chỉ:** Đối diện số 04 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 0766 321 641 - 0766 101 287
- **Ảnh tham chiếu:** [20260701_144154.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144154.jpg)

**4. Bia Vũ Hương (Bia Hơi Hải Phòng)**
- **Địa chỉ:** Số 4 Lê Lợi, Gia Viên, TP. Hải Phòng
- **SĐT:** 0334 055 775
- **Ảnh tham chiếu:** [20260701_144154.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144154.jpg)

**5. Lẩu Nướng Đêm Việt Cường (Đồ Nhậu Đồng Quê Bình Dân)**
- **Địa chỉ:** Số 4 Lê Lợi, Gia Viên, TP. Hải Phòng
- **SĐT:** 0944 534 135
- **Ảnh tham chiếu:** [20260701_144239.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144239.jpg)

**6. Nhà In Minh Nhật (In Màu - In Phun Khổ Lớn)**
- **Địa chỉ:** 4 Lê Lợi, Ngô Quyền, Hải Phòng
- **SĐT:** 0762.050.697
- **Ảnh tham chiếu:** [20260703_161057.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161057.jpg)

**7. Bánh Canh Cá Lóc Thượng Hạng (Tinh hoa ẩm thực cố đô Huế)**
- **Địa chỉ:** Số 4 Lê Lợi, Gia Viên, HP
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161057.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161057.jpg)

**8. Quán Minh Huy (Bia Hơi Hải Phòng - Lẩu Nướng Đêm)**
- **Địa chỉ:** Số 6 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 0368.044.569
- **Ảnh tham chiếu:** [20260701_144154.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144154.jpg)

**9. Thu Mua Đồng Nhôm Sắt Vụn Đồ Điện Cũ**
- **Địa chỉ:** 6 Lê Lợi (Có vẻ nằm xen kẽ hoặc sai số vì xung quanh là 14 Lê Lợi)
- **SĐT:** 0948.232.452 - 0812.665.689 - 0225.383.6418
- **Ảnh tham chiếu:** [20260703_161022.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161022.jpg)

**10. Minh Ngọc (Made in Vietnam)**
- **Địa chỉ:** Số 6 Lê Lợi - HP
- **SĐT:** 0934.229.331
- **Ảnh tham chiếu:** [20260703_161055.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161055.jpg)

**11. 9482 Coffee & Tea (Lựa chọn thế hệ mới / Classic Coffee House)**
- **Địa chỉ:** 8B Lê Lợi
- **SĐT:** 0934.615.065
- **Ảnh tham chiếu:** [20260703_161055.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161055.jpg)

**12. Kính Mắt Bảo Minh**
- **Địa chỉ:** (Khu vực gần 10 Lê Lợi)
- **SĐT:** 0936.739.336
- **Ảnh tham chiếu:** [20260703_161042.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161042.jpg)

**13. Mỳ Cay 7 Cấp Độ**
- **Địa chỉ:** 10 Lê Lợi - Hải Phòng
- **SĐT:** 0962.894.981
- **Ảnh tham chiếu:** [20260703_161042.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161042.jpg)

**14. Ngọc Yumi**
- **Địa chỉ:** 10A Lê Lợi - Gia Viên - Hải Phòng
- **SĐT:** 0583.422.999
- **Ảnh tham chiếu:** [20260703_161042.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161042.jpg)

**15. Báp Xiaolin (Tea & Fresh Fruit)**
- **Địa chỉ:** (Khu vực 10A Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161055.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161055.jpg)

**16. Bánh Mỳ Sài Gòn Anh Tú**
- **Địa chỉ:** 14D Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161022.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161022.jpg)

**17. Bảo Long Vằn Thắn Mì**
- **Địa chỉ:** 14B Lê Lợi - HP
- **SĐT:** 0313.550.449
- **Ảnh tham chiếu:** [20260703_161022.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161022.jpg)

**18. Alibaby (Baby & Luxury)**
- **Địa chỉ:** (Khu vực 14 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161022.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161022.jpg)

**19. Bún Đậu Mơ - Bánh Tráng Cuốn Thịt Heo (Cuốn Ngon - CS2)**
- **Địa chỉ:** 16 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 0338.310.979
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)

**20. Cửa Hàng Trang Hậu**
- **Địa chỉ:** (Khu vực 16 Lê Lợi)
- **SĐT:** 0913.082.078
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)

**21. Minh Hiếu Mobile**
- **Địa chỉ:** 16 Lê Lợi, Hải Phòng
- **SĐT:** 0967.404.529
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)

**22. Kính Mắt Long**
- **Địa chỉ:** (Khu vực 16-18 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)

**23. Phòng Khám 18 Lê Lợi (Khám Và Điều Trị Các Bệnh Sản Phụ Khoa)**
- **Địa chỉ:** 18 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160940.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160940.jpg)

**24. Ếch Cay - Súp Lươn (Cháo Ếch Singapore Lê Lợi - Cơ sở 2)**
- **Địa chỉ:** 18 Lê Lợi - Hải Phòng
- **SĐT:** 035.601.5904 - 0934.347.607
- **Ảnh tham chiếu:** [20260703_160940.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160940.jpg)

**25. Dương Vũ (Mua bán trao đổi Ô tô, Xe máy)**
- **Địa chỉ:** 18 Lê Lợi - Hải Phòng
- **SĐT:** 0888.32.6789
- **Ảnh tham chiếu:** [20260703_161007.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_161007.jpg)

**26. Công Ty Cổ Phần Toa Xe Hải Phòng**
- **Địa chỉ:** Số 20 Lê Lợi, Phường Gia Viên, Quận Ngô Quyền, Thành phố Hải Phòng
- **SĐT:** 0225.3921.408
- **Ảnh tham chiếu:** [20260703_160940.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160940.jpg)

**27. Trung tâm Y tế Ngô Quyền (Bệnh viện Đa khoa Ngô Quyền)**
- **Địa chỉ:** Số 21 Lê Lợi - P. Gia Viên - TP. Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_144450.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144450.jpg)

**28. Giặt Là Hoàn Cầu (Giặt Khô Là Hơi)**
- **Địa chỉ:** 22 Lê Lợi
- **SĐT:** 0313.286.167
- **Ảnh tham chiếu:** [20260703_160940.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160940.jpg)

**29. Chè Huế Đặc Sản**
- **Địa chỉ:** 24 Lê Lợi
- **SĐT:** 0905.909.709 - 0934.747.419
- **Ảnh tham chiếu:** [20260703_160906.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160906.jpg)

**30. Nhà Thuốc Pharmacity**
- **Địa chỉ:** (Khu vực 24 Lê Lợi)
- **SĐT:** 1800.6821
- **Ảnh tham chiếu:** [20260703_160906.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160906.jpg)

**31. Quán Café / BM Bánh Mì (Giải Khát - Trà Cúc)**
- **Địa chỉ:** 27B Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)

**32. Buffet Nem Nướng Nha Trang Em Út (Cơ sở 2)**
- **Địa chỉ:** 27E Lê Lợi
- **SĐT:** 0392.633.940
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)

**33. Mali (Trà - Trà sữa - Café - Xôi xoài Thái Lan)**
- **Địa chỉ:** 27D Lê Lợi
- **SĐT:** 0396.420.616
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)

**34. Năm Năm Juice (Nước ép - Trà trái cây - Sinh tố)**
- **Địa chỉ:** 27 Lê Lợi - Q. Ngô Quyền - Hải Phòng
- **SĐT:** 0934.34.3986
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)

**35. Tuấn Dũng - Trần Huy (Hỗ trợ tài chính, Mua bán - Cho thuê ô tô - xe máy)**
- **Địa chỉ:** 27 Lê Lợi
- **SĐT:** 0903 04 9999 - 0707 46 9999 - 0769 07 6789
- **Ảnh tham chiếu:** [20260701_144709.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144709.jpg)

**36. Thủy Chè Sầu Riêng**
- **Địa chỉ:** (Cạnh số 27 Lê Lợi)
- **SĐT:** 0937.885.123
- **Ảnh tham chiếu:** [20260701_144736.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144736.jpg)

**37. Vịt Tỷ Bà Da Giòn Suri (Cơ sở 8)**
- **Địa chỉ:** 27B Lê Lợi
- **SĐT:** 0916.69.2345
- **Ảnh tham chiếu:** [20260701_144829.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144829.jpg)

**38. Cháo Dinh Dưỡng Viết Cường**
- **Địa chỉ:** 29A Lê Lợi, Ngô Quyền, HP
- **SĐT:** 0981.314.288 - 0975.431.430
- **Ảnh tham chiếu:** [20260701_144829.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144829.jpg)

**39. Tiệm Bánh Cuốn Xôi Tròn (Nguyễn Gia)**
- **Địa chỉ:** 29C Lê Lợi - Gia Viên - Hải Phòng
- **SĐT:** 0983.336.631
- **Ảnh tham chiếu:** [20260701_144839.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144839.jpg)

**40. Công Ty TNHH Kinh Doanh Vàng Bạc Kim Hiền**
- **Địa chỉ:** 32 Lê Lợi - Máy Tơ - Ngô Quyền - HP
- **SĐT:** 0225.3650.598 - 0948.397.086
- **Ảnh tham chiếu:** [20260703_160835.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160835.jpg)

**41. Lam Sơn Mart**
- **Địa chỉ:** (Khu vực cạnh 32 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160835.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160835.jpg)

**42. Bún Bò Huế (Cơ sở 2)**
- **Địa chỉ:** 34 Lê Lợi
- **SĐT:** 0974.757.598
- **Ảnh tham chiếu:** [20260703_160835.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160835.jpg)

**43. For Lady Shop**
- **Địa chỉ:** (Khu vực 36 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160754.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160754.jpg)

**44. HACOM (Chuỗi sửa chữa điện thoại - Laptop - Gaming)**
- **Địa chỉ:** (Cạnh khu vực 36 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160754.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160754.jpg)

**45. Momby (Thời Trang Trẻ Em)**
- **Địa chỉ:** 38 Lê Lợi
- **SĐT:** 0795.022.112
- **Ảnh tham chiếu:** [20260703_160754.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160754.jpg)

**46. Thủy 39 (Bánh Mỳ Cay - Chè Đỗ Đen - Chè Thập Cẩm)**
- **Địa chỉ:** 39 Lê Lợi
- **SĐT:** 0936.192.851
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)

**47. Cẩm Chả Mực**
- **Địa chỉ:** 40 Lê Lợi
- **SĐT:** 0829.826.282 - 0974.281.212 - 0944.862.988
- **Ảnh tham chiếu:** [20260703_160754.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160754.jpg)

**48. Chicken Plus 0515 (Gà Rán Hàn Quốc)**
- **Địa chỉ:** 41 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 0794.166.366
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)

**49. Bún Mắm - Bún Bò Huế (Chay - CSR)**
- **Địa chỉ:** 42 Lê Lợi - HP
- **SĐT:** 0978.811.757
- **Ảnh tham chiếu:** [20260703_160724.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160724.jpg)

**50. Mạnh Phố CS2 - Bánh Mỳ Ngon Doner Kebab**
- **Địa chỉ:** 43A Lê Lợi
- **SĐT:** 0392.157.627
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)

**51. Bé Mập Since 2008**
- **Địa chỉ:** 43 Lê Lợi
- **SĐT:** 0934.275.766
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)

**52. Bún Cù Kỳ - Bún Hải Sản Hạ Long**
- **Địa chỉ:** 44 Lê Lợi - HP
- **SĐT:** 0938.250.688 - 0931.511.979
- **Ảnh tham chiếu:** [20260703_160724.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160724.jpg)

**53. Bún Vịt - Tiết Canh Vịt**
- **Địa chỉ:** 46 Lê Lợi
- **SĐT:** 0936.311.666
- **Ảnh tham chiếu:** [20260703_160705.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160705.jpg)

**54. Bún Vịt - Tiết Canh Vịt**
- **Địa chỉ:** 46 Lê Lợi
- **SĐT:** 0934.365.386
- **Ảnh tham chiếu:** [20260703_160724.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160724.jpg)

**55. The Bingsu Coffee (Kem Tuyết Hàn Quốc - Cơ sở 2)**
- **Địa chỉ:** 47 Lê Lợi
- **SĐT:** 0904 944 456 - 0336 316 994
- **Ảnh tham chiếu:** [20260701_145010.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145010.jpg)

**56. Dung Thủy Salon (Cơ sở 2)**
- **Địa chỉ:** 48 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160705.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160705.jpg)

**57. Dung Thủy Cơ Sở 2 (Bún Chả Quạt - Chả Nem)**
- **Địa chỉ:** 48 Lê Lợi
- **SĐT:** 0976.123.486
- **Ảnh tham chiếu:** [20260703_160724.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160724.jpg)

**58. HanA (Accessories & More)**
- **Địa chỉ:** 49 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145010.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145010.jpg)

**59. Vũ Hiền (Chuyên Thiết Kế Thời Trang)**
- **Địa chỉ:** 49 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145010.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145010.jpg)

**60. Kem Tươi Tuyết Hồng**
- **Địa chỉ:** 50 Lê Lợi - HP
- **SĐT:** 0765.882.888 - 0888.666.111
- **Ảnh tham chiếu:** [20260703_160701.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160701.jpg)

**61. An Liên Bánh Mỳ Cay**
- **Địa chỉ:** 52 Lê Lợi
- **SĐT:** 0788.444.837
- **Ảnh tham chiếu:** [20260703_160701.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160701.jpg)

**62. Beauty Spa Tú Anh**
- **Địa chỉ:** 54B Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160609.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160609.jpg)

**63. D.HOME LUXURY (Interior Design)**
- **Địa chỉ:** (Tầng trên khu vực 54B Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160609.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160609.jpg)

**64. Bún Cá Cay - Bánh Đa Cua - Miến Trộn Hải Sản**
- **Địa chỉ:** (Khu vực 54 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160701.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160701.jpg)

**65. Con Thỏ Anh Nguyên**
- **Địa chỉ:** 55A Lê Lợi - Hải Phòng
- **SĐT:** 0979 61 9933
- **Ảnh tham chiếu:** [20260701_145045.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145045.jpg)

**66. Bít Tết - Bánh Mỳ Chảo - Lẩu Lòng Bò**
- **Địa chỉ:** 55A Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145045.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145045.jpg)

**67. Mint HOUSE**
- **Địa chỉ:** 55B Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145045.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145045.jpg)

**68. Biti's**
- **Địa chỉ:** 55C Lê Lợi - HP
- **SĐT:** 0984 675 350
- **Ảnh tham chiếu:** [20260701_145045.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145045.jpg)

**69. Bà Minh Bánh Đa - Bún Miến**
- **Địa chỉ:** 58 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160609.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160609.jpg)

**70. Thẩm Mỹ Công Nghệ Cao Thu Hoài**
- **Địa chỉ:** (Cạnh 61 Lê Lợi)
- **SĐT:** 0782.134.720
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)

**71. Châm Anh Fruits**
- **Địa chỉ:** 61 Lê Lợi
- **SĐT:** 0936.542.082
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)

**72. Quán Phương (Cơm Rang - Phở Bò)**
- **Địa chỉ:** 62 Lê Lợi
- **SĐT:** 0936.79.79.73
- **Ảnh tham chiếu:** [20260703_160609.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160609.jpg)

**73. AINI PET (Since 2017)**
- **Địa chỉ:** 63 Lê Lợi
- **SĐT:** 083 431 9999
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)

**74. Giầy Việt Xuất Âu**
- **Địa chỉ:** 65 Lê Lợi - HP
- **SĐT:** 0313.550 047 - 0904.628 126
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)

**75. Cốm CAFE - TRÀ CÚC**
- **Địa chỉ:** (Cạnh 66 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160543.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160543.jpg)

**76. Bún Cá Cay (Cô Thu - Bánh Mỳ Cay, Bánh Bao)**
- **Địa chỉ:** 66 Lê Lợi
- **SĐT:** 0919.105.797
- **Ảnh tham chiếu:** [20260703_160543.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160543.jpg)

**77. Xưởng In Gia Công Quảng Cáo TRƯỜNG PHÚC**
- **Địa chỉ:** (Khu vực 66 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160543.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160543.jpg)

**78. Tung Thủy (Bún Riêu Cua Sài Gòn)**
- **Địa chỉ:** 67 Lê Lợi
- **SĐT:** 0988.599.799 - 0971.438.666
- **Ảnh tham chiếu:** [20260701_145130.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145130.jpg)

**79. Hiệu May Tống Nguyễn (Chuyên Âu Phục Nam)**
- **Địa chỉ:** 69 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 0313.826 373 - 0983.866 818
- **Ảnh tham chiếu:** [20260701_145205.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145205.jpg)

**80. Mây Pet (Trạm Dịch Vụ Thú Cưng)**
- **Địa chỉ:** 71 Lê Lợi - HP
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145205.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145205.jpg)

**81. Công Ty Luật TNHH Lâm Giang Và Cộng Sự**
- **Địa chỉ:** 73 Lê Lợi - TP Hải Phòng
- **SĐT:** 0903 215 230 - 0766 795...
- **Ảnh tham chiếu:** [20260701_145205.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145205.jpg)

**82. Shop THỌ HẰNG (Đại lý dệt may Khatoco)**
- **Địa chỉ:** 74 - 76 - 78 - 80 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160509.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160509.jpg)

**83. Bò Cuốn Cuộn (Bò cuốn lá lốt)**
- **Địa chỉ:** 82 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160509.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160509.jpg)

**84. ELISE (Thời Trang)**
- **Địa chỉ:** (Cạnh 95-97 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145306.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145306.jpg)

**85. SEOUL (Mì Cay 7 Cấp Độ Hàn Quốc / Lẩu Kim Chi - Lẩu Thái)**
- **Địa chỉ:** 95-97 Lê Lợi
- **SĐT:** 0899 388 893
- **Ảnh tham chiếu:** [20260701_145306.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145306.jpg)

**86. LUUFIT (Private Training)**
- **Địa chỉ:** (Cạnh 95-97 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145306.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145306.jpg)

**87. Ngân Hàng Chính Sách Xã Hội (VBSP) - Phòng Giao Dịch Quận Ngô Quyền**
- **Địa chỉ:** 96 Lê Lợi, Q. Ngô Quyền
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160404.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160404.jpg)

**88. Lẩu 1 Người (Single Hotpot)**
- **Địa chỉ:** 121 Lê Lợi (Trên biển ghi 121 + 98 Lê Lợi)
- **SĐT:** 0912 045 235
- **Ảnh tham chiếu:** [20260703_160404.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160404.jpg)

**89. Ló Lô Quán (Lẩu - Nướng Chill Chill)**
- **Địa chỉ:** 123 Lê Lợi - Gia Viên - Hải Phòng
- **SĐT:** 0925.414.689
- **Ảnh tham chiếu:** [20260701_145406.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145406.jpg)

**90. Phở Bò - Cơm Rang - Bún Bò Huế (Hoàng Long)**
- **Địa chỉ:** 127 Lê Lợi - Gia Viên - HP
- **SĐT:** 0396 528 086
- **Ảnh tham chiếu:** [20260701_145406.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145406.jpg)

**91. My Tuyen Salon & Academy**
- **Địa chỉ:** 129 Lê Lợi
- **SĐT:** 03.5789.6899
- **Ảnh tham chiếu:** [20260701_145406.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145406.jpg)

**92. HEAD Chiến Thắng (Trung Tâm Bảo Hành Honda)**
- **Địa chỉ:** 131 Lê Lợi
- **SĐT:** 0313.768 574
- **Ảnh tham chiếu:** [20260701_145406.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145406.jpg)

**93. Trang Thor Boutique**
- **Địa chỉ:** (Cạnh 139 Lê Lợi)
- **SĐT:** 056 433 6666
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)

**94. Caro Coffee**
- **Địa chỉ:** 139 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)

**95. L'Amour (L'amour Store HN)**
- **Địa chỉ:** 141 Lê Lợi
- **SĐT:** 0969.224...
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)

**96. Hoa Lâm (Công ty TNHH Thương mại và Dịch vụ Hoa Lâm)**
- **Địa chỉ:** (Cạnh 141 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)

**97. Sun Wine (Nhà Nhập Khẩu Phân Phối Độc Quyền)**
- **Địa chỉ:** 145 Lê Lợi - Gia Viên - Ngô Quyền - HP
- **SĐT:** 090...
- **Ảnh tham chiếu:** [20260701_145457.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145457.jpg)

**98. Duy Nguyen (Chuyên Tóc Nữ)**
- **Địa chỉ:** 165 Lê Lợi - HP
- **SĐT:** 0986 874 009
- **Ảnh tham chiếu:** [20260701_145540.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145540.jpg)

**99. Bò - Nầm Nướng Xèo Xèo (Lẩu Tom Yum Best Seller)**
- **Địa chỉ:** 167 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145540.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145540.jpg)

**100. Vàng Hiệp Phương (Mua Bán - Trao Đổi Vàng 18K - 24K)**
- **Địa chỉ:** (Cạnh khu vực 167 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145548.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145548.jpg)

**101. BADASS**
- **Địa chỉ:** (Cạnh 167 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145548.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145548.jpg)

**102. 3A (Hoặc cửa hàng số 182 Lê Lợi)**
- **Địa chỉ:** 182 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)

**103. Thiệp Cưới Loan Phương**
- **Địa chỉ:** 184 Lê Lợi
- **SĐT:** 0915.700.095 - 0945.361.289
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)

**104. Bún Đậu Chang**
- **Địa chỉ:** (Khu vực 184 Lê Lợi)
- **SĐT:** 0836 512 222
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)

**105. 186 BIKES (Cửa hàng xe đạp chính hãng)**
- **Địa chỉ:** Số 186 Lê Lợi, Q. Ngô Quyền, TP. Hải Phòng
- **SĐT:** 039.8181.281
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)

**106. Dũng Bò (Nướng Đường Phố)**
- **Địa chỉ:** 190 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160207.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160207.jpg)

**107. Bánh Thành Đạt (No.195)**
- **Địa chỉ:** 195 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145650.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145650.jpg)

**108. 2Cafe (Coffee - Trà Cúc)**
- **Địa chỉ:** 197 - 199 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145650.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145650.jpg)

**109. Café LE PHARE**
- **Địa chỉ:** 198 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)

**110. Bò Nướng (Bò Sốt Me Nướng Lụi)**
- **Địa chỉ:** 200 Lê Lợi - Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)

**111. Cửa hàng (Biển xanh dương "CÁ... MÈ" / "CAFE ME")**
- **Địa chỉ:** 202 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)

**112. Nhà Thuốc Bảo Long**
- **Địa chỉ:** 202 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)

**113. Bò Nướng Đức Huy (Chuyên Đêm - Bò Sốt Me)**
- **Địa chỉ:** 204 Lê Lợi
- **SĐT:** 0982 541 989
- **Ảnh tham chiếu:** [20260703_160110.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160110.jpg)

**114. Huy Tuấn Veston (Tailor)**
- **Địa chỉ:** 206 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160032.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160032.jpg)

**115. MOI Cà Phê**
- **Địa chỉ:** (Cạnh 206 Lê Lợi)
- **SĐT:** 0945 285 976
- **Ảnh tham chiếu:** [20260703_160032.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160032.jpg)

**116. Công ty TNHH Thương mại Xây dựng Vạn Xuân**
- **Địa chỉ:** 206B Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_160032.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160032.jpg)

**117. Cô Dung Bánh Đa Cua**
- **Địa chỉ:** 207 Lê Lợi
- **SĐT:** 0902.290.209
- **Ảnh tham chiếu:** [20260701_145726.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145726.jpg)

**118. Anh Hoàn Music Box**
- **Địa chỉ:** 211 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 079.3333.266
- **Ảnh tham chiếu:** [20260701_145726.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145726.jpg)

**119. Sinh Thành Nội Thất 213**
- **Địa chỉ:** 213 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 0760.569 - 0983.760.569
- **Ảnh tham chiếu:** [20260701_145726.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145726.jpg)

**120. Café 214**
- **Địa chỉ:** 214 Lê Lợi, HP
- **SĐT:** 0868.66.55.89
- **Ảnh tham chiếu:** [20260703_155854.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155854.jpg)

**121. Wang Dae Ji Premium (Nhà hàng nướng Hàn Quốc)**
- **Địa chỉ:** 215 Lê Lợi, Hải Phòng
- **SĐT:** 0812.547.655
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)

**122. SHOCO (Hệ thống giày dép nam nữ)**
- **Địa chỉ:** 219 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)

**123. COTI (Đồ chơi - Xe đạp trẻ em)**
- **Địa chỉ:** 221 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)

**124. Minh Thu Hair Studio**
- **Địa chỉ:** (Cạnh 221 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)

**125. Đại Phát In - Quảng Cáo**
- **Địa chỉ:** 237 Lê Lợi - Gia Viên - HP
- **SĐT:** 0989.324.588
- **Ảnh tham chiếu:** [20260701_145819.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145819.jpg)

**126. Bánh Mì Chảo - Bò Bít Tết**
- **Địa chỉ:** 239 Lê Lợi
- **SĐT:** 0936.546.796
- **Ảnh tham chiếu:** [20260701_145819.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145819.jpg)

**127. Joni (Nến Thơm - Tinh Dầu & Quà Tặng)**
- **Địa chỉ:** 239 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145819.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145819.jpg)

**128. Nhiên Quán (Hủ tiếu Nam Vang - Bún Thái Sài Gòn - Mỳ Ếch Măng Cay)**
- **Địa chỉ:** 243 Lê Lợi - Gia Viên - Hải Phòng
- **SĐT:** 0866.123.223
- **Ảnh tham chiếu:** [20260701_145822.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145822.jpg)

**129. Trà Cúc 245 (Cafe Nguyên Chất - Trà Trái Cây Ủ Lạnh)**
- **Địa chỉ:** 245 Lê Lợi
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145822.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145822.jpg)

**130. ECOVACS TINECO (Đại lý phân phối ủy quyền chính hãng)**
- **Địa chỉ:** 247 Lê Lợi - TP. Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145822.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145822.jpg)

**131. DREAME / MI HOME.VN / XIAOMI**
- **Địa chỉ:** (Cạnh 247 Lê Lợi)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145822.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145822.jpg)

**132. AURA (Gội Đầu - Chà Gót - Nối Mi - Massage Cổ Vai Gáy)**
- **Địa chỉ:** Khu vực ngõ 259 Lê Lợi - Hải Phòng
- **SĐT:** 0989.983.444
- **Ảnh tham chiếu:** [20260701_145858.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145858.jpg)

**133. MI HOME.VN (Xiaomi Authorized Store)**
- **Địa chỉ:** 261 Lê Lợi (Có thông báo chuyển về 247B Lê Lợi)
- **SĐT:** 0888.888.26
- **Ảnh tham chiếu:** [20260701_145858.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145858.jpg)

**134. In Đại Thắng (Thiệp Cưới Đại Thắng)**
- **Địa chỉ:** (Cạnh 261 Lê Lợi)
- **SĐT:** 0983.568.101
- **Ảnh tham chiếu:** [20260701_145858.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145858.jpg)

**135. Xí Nghiệp Tập Thể Thương Binh Quang Minh**
- **Địa chỉ:** 280 Lê Lợi - Ngô Quyền - HP
- **SĐT:** 0313.826.038
- **Ảnh tham chiếu:** [20260703_155707.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155707.jpg)

**136. Soulea andmore (Tiệm trà & coffee) / CAFE 280**
- **Địa chỉ:** 280 Lê Lợi - Thành phố Hải Phòng
- **SĐT:** 
- **Ảnh tham chiếu:** [20260703_155707.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155707.jpg)

**137. Đại Lý Siamgas Tâm Chinh**
- **Địa chỉ:** Số 280 Lê Lợi - Ngô Quyền
- **SĐT:** 02253.832.701 - 0906.268.601
- **Ảnh tham chiếu:** [20260703_155707.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155707.jpg)

**138. Cafe Muối (Classic Coffee Art)**
- **Địa chỉ:** 282 Lê Lợi
- **SĐT:** 0984 181 765
- **Ảnh tham chiếu:** [20260703_155707.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155707.jpg)

**139. Cửa Hàng Hưng Việt (Mua Bán Trao Đổi Các Loại Xe Máy)**
- **Địa chỉ:** 324 Lê Lợi - Ngô Quyền - Hải Phòng
- **SĐT:** 0836.311.950
- **Ảnh tham chiếu:** [20260703_155604.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155604.jpg)

**140. VẠN XUÂN HOTEL**
- **Địa chỉ:** 326 Lê Lợi - HP
- **SĐT:** 0225.3566.780
- **Ảnh tham chiếu:** [20260703_155604.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155604.jpg)

**141. Đại Lý Sữa VINAMILK**
- **Địa chỉ:** 330 Lê Lợi
- **SĐT:** 031.845.419
- **Ảnh tham chiếu:** [20260703_155604.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_155604.jpg)

**142. TUNG STORE**
- **Địa chỉ:** 371 Lê Lợi
- **SĐT:** 0949.318.889
- **Ảnh tham chiếu:** [20260701_150118.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150118.jpg)

**143. Coffee & More Chill Pub (Opium Chill Bar)**
- **Địa chỉ:** 373A Lê Lợi - NQ - HP
- **SĐT:** 0943.968.234
- **Ảnh tham chiếu:** [20260701_150118.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150118.jpg)

**144. Nội Thất The One (Công ty TNHH Thương Mại Minh Tuấn)**
- **Địa chỉ:** 375 Lê Lợi, TP. Hải Phòng
- **SĐT:** 0903.203.126
- **Ảnh tham chiếu:** [20260701_150118.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150118.jpg)

**145. Cửa Hàng VEST (Vest - Đóng tiền là... Thợ Màu)**
- **Địa chỉ:** 377 Lê Lợi - TP. HP
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_150118.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150118.jpg)

**146. Công Ty Luật TNHH Niềm Tin Công Lý / BUNS**
- **Địa chỉ:** 381 Lê Lợi (Buns)
- **SĐT:** 02253.596.979 (Luật)
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)

**147. ĐỨC LỘC APPLE (Mua Bán Sửa Chữa iPhone Chính Hãng)**
- **Địa chỉ:** 383 Lê Lợi
- **SĐT:** 0926.222.863
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)

**148. Nhóp Nhép (Bánh Mỳ Muối Ớt)**
- **Địa chỉ:** 385 Lê Lợi - HP
- **SĐT:** 0839.979.797
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)

**149. Trung Tâm Bồi Dưỡng Kiến Thức Cát Khánh**
- **Địa chỉ:** Số 387 Lê Lợi, P. Gia Viên, TP. Hải Phòng
- **SĐT:** 0976.694.699 - 0922.864.864
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)

**150. Điểm Trạm Y Tế Gia Viên (Ủy Ban Nhân Dân Phường Gia Viên)**
- **Địa chỉ:** Số 389 Lê Lợi, Phường Gia Viên, TP Hải Phòng
- **SĐT:** 0225.3847.375
- **Ảnh tham chiếu:** [20260701_150150.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_150150.jpg)

**151. HMK Eyewear**
- **Địa chỉ:** (Cạnh LUUFIT)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145306.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145306.jpg)

**152. CHILLA Hair & Matcha**
- **Địa chỉ:** (Cạnh Minh Thu Hair Studio)
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_145730.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_145730.jpg)

**153. Bệnh viện Mắt Quốc Tế Việt - Nga Hải Phòng**
- **Địa chỉ:** (Khu vực phường An Biên, gần ngã tư)
- **SĐT:** 094.986.9...
- **Ảnh tham chiếu:** [20260703_160509.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260703_160509.jpg)

**154. Bia Hà Nội - Hải Dương / Lẩu Nướng Suri Plus+**
- **Địa chỉ:** 
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_144239.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144239.jpg)

**155. Quán Chuột Hải Sản Tự Nướng Rất Sương (Ăn Vặt Sài Gòn - Nướng - Lẩu Cua Bể)**
- **Địa chỉ:** 
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_144239.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144239.jpg)

**156. Circle K**
- **Địa chỉ:** 
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_144736.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144736.jpg)

**157. Mixue (Ice Cream & Tea)**
- **Địa chỉ:** 
- **SĐT:** 
- **Ảnh tham chiếu:** [20260701_144930.jpg](file:///G:/Antigravity/Agent%206.0%20By%20Duy%20Linh/Khach%20hang/Powa/Ảnh%20thị%20trường/Ảnh/20260701_144930.jpg)

`;

function importMarketShopsToSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  // Tạo sheet mới thay vì ghi đè
  let sheetName = "Danh Sách Cửa Hàng Powa";
  let count = 1;
  while (spreadsheet.getSheetByName(sheetName)) {
    sheetName = "Danh Sách Cửa Hàng Powa " + count;
    count++;
  }
  const sheet = spreadsheet.insertSheet(sheetName);
  
  const headers = ["STT", "Tên Cửa Hàng", "Địa Chỉ", "SĐT", "Ảnh Tham Chiếu"];
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#f3f3f3").setFontSize(11);
  
  // Đối chiếu Google Drive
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
          image: ""
        };
      }
    }
    else if (line.startsWith("- **Địa chỉ:**")) {
      if (currentShop) currentShop.address = line.replace("- **Địa chỉ:**", "").trim();
    }
    else if (line.startsWith("- **SĐT:**")) {
      if (currentShop) {
        let p = line.replace("- **SĐT:**", "").trim();
        // Tách các SĐT bằng dấu gạch ngang, dấu phẩy hoặc dấu gạch chéo thành xuống dòng
        p = p.replace(/\s+-\s+/g, "\n").replace(/,\s+/g, "\n").replace(/\s*\/\s*/g, "\n");
        currentShop.phone = p;
      }
    }
    else if (line.startsWith("- **Ảnh tham chiếu:**")) {
      if (currentShop) currentShop.image = line.replace("- **Ảnh tham chiếu:**", "").trim();
    }
  }
  
  if (currentShop) {
    dataToInsert.push(currentShop);
  }
  
  const values = [];
  
  dataToInsert.forEach((shop, index) => {
    let imgStr = shop.image;
    
    // Tìm tên file trong markdown string
    let fnMatch = imgStr.match(/\[([^\]]+)\]/); 
    if (fnMatch) {
      let fn = fnMatch[1];
      if (fileUrlMap[fn]) {
        // Thay thế link local bằng link Google Drive
        imgStr = `[${fn}](${fileUrlMap[fn]})`;
      }
    }
    
    values.push([
      index + 1,
      shop.name,
      shop.address,
      shop.phone,
      imgStr
    ]);
  });
  
  if (values.length > 0) {
    sheet.getRange(2, 4, values.length, 1).setNumberFormat("@");
    sheet.getRange(2, 1, values.length, 5).setValues(values);
    
    const eRange = sheet.getRange(2, 5, values.length, 1);
    const eValues = eRange.getValues();
    const richTexts = [];
    
    for (let r = 0; r < eValues.length; r++) {
      let cellText = String(eValues[r][0]);
      let rt = createRichTextWithLinks(cellText);
      richTexts.push([rt]);
    }
    eRange.setRichTextValues(richTexts);
    
    // Căn chỉnh nâng cao và chuyên nghiệp
    sheet.getRange(1, 1, values.length + 1, 5).setVerticalAlignment("middle");
    sheet.getRange(1, 1, values.length + 1, 1).setHorizontalAlignment("center");
    
    sheet.getRange(2, 2, values.length, 3).setWrap(true);  // Wrap cho Tên, Địa chỉ, và SĐT
    sheet.getRange(2, 5, values.length, 1).setWrap(false); // Ngăn rớt dòng chỉ cho Ảnh Tham Chiếu
    
    sheet.setColumnWidth(1, 60);   // STT
    sheet.setColumnWidth(2, 320);  // Tên Cửa Hàng
    sheet.setColumnWidth(3, 280);  // Địa Chỉ
    sheet.setColumnWidth(4, 150);  // SĐT
    sheet.setColumnWidth(5, 200);  // Ảnh Tham Chiếu
  }
}

function createRichTextWithLinks(text) {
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
