# SKILL: AUTO SAVE CONTEXT (TỰ ĐỘNG LƯU NGỮ CẢNH)

**Mô tả:** Đây là kỹ năng hệ thống dành cho AI để duy trì trí nhớ dài hạn (Long-term memory) một cách tối ưu token nhất.

## QUY TẮC THỰC THI (TRIGGER)
Mỗi khi người dùng có một truy vấn mới tạo ra thay đổi lớn (chốt phương án, sinh file mới, đổi hướng thiết kế), AI **BẮT BUỘC** phải tự động chạy quy trình sau trước khi phản hồi:

1. **Đọc ngữ cảnh cũ:** Sử dụng công cụ `view_file` để xem file `Context_DuAn_ThepNhatTien.md` hiện tại có gì.
2. **Tổng hợp:** Rút ra đúng 1-2 câu tóm tắt cốt lõi về sự thay đổi vừa diễn ra.
3. **Cập nhật:** Dùng công cụ `replace_file_content` hoặc `multi_replace_file_content` (hoặc viết đè) để bổ sung gạch đầu dòng đó vào file Context.
4. **Quy tắc Tối giản:** Tuyệt đối KHÔNG copy đoạn chat. Chỉ ghi tóm tắt theo format Gạch đầu dòng (Bullet points). Nội dung file Context không bao giờ được vượt quá 500 chữ.

> [!IMPORTANT]
> Việc thực thi kỹ năng này chạy ngầm (chỉ gọi tool lưu file) cùng lúc với quá trình trả lời người dùng, không cần hỏi ý kiến người dùng để tiết kiệm thời gian.
