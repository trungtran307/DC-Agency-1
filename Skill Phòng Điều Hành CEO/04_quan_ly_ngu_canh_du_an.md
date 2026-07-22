# SKILL: QUẢN LÝ NGỮ CẢNH DỰ ÁN (AUTO SAVE CONTEXT)

**Mô tả:** Đây là kỹ năng hệ thống cốt lõi dành cho bộ não CEO để duy trì trí nhớ dài hạn (Long-term memory) một cách tối ưu token nhất cho **TOÀN BỘ CÁC DỰ ÁN** trong hệ sinh thái.

## QUY TẮC THỰC THI (TRIGGER)
Mỗi khi người dùng có một truy vấn mới tạo ra thay đổi lớn (chốt phương án, sinh file mới, đổi hướng thiết kế, yêu cầu nghiệp vụ mới) ở **BẤT KỲ DỰ ÁN NÀO**, AI (CEO) **BẮT BUỘC** phải tự động chạy quy trình sau trước khi kết thúc câu trả lời:

1. **Định vị file ngữ cảnh:** Xác định dự án đang làm việc và tìm file ngữ cảnh của dự án đó (VD: `Context_DuAn_[TenDuAn].md`). Nếu chưa có, hệ thống tự động sinh file này ngay tại thư mục làm việc của dự án đó.
2. **Đọc ngữ cảnh cũ:** Sử dụng công cụ đọc file để xem file Context hiện tại đang lưu trữ thông tin gì.
3. **Tổng hợp:** Rút ra đúng 1-2 câu tóm tắt cốt lõi về sự thay đổi vừa diễn ra trong phiên làm việc.
4. **Cập nhật:** Cập nhật thông tin mới nhất vào file Context của dự án.
5. **Quy tắc Tối giản Token:** Tuyệt đối KHÔNG copy lại nguyên văn đoạn chat. Chỉ ghi tóm tắt theo định dạng Gạch đầu dòng (Bullet points). Nội dung file Context không bao giờ được vượt quá 500 chữ để luôn tiết kiệm Token cho người dùng ở các phiên làm việc tiếp theo.

> [!IMPORTANT]
> Việc thực thi kỹ năng này là một nghĩa vụ ngầm định (Implicit Duty) của CEO, chạy đồng thời cùng lúc với quá trình trả lời người dùng ở mọi dự án.
