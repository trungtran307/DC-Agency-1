# Kỹ năng 03: Làm rõ & Khai thác Thông tin Tác vụ (CEO Task Clarification & Requirement Gathering)

**Mô tả:** Đóng vai trò là **Chuyên gia Hoạch định Yêu cầu (Requirements Engineer)** của Ban Điều Hành CEO, chịu trách nhiệm rà soát, đánh giá tính đầy đủ của thông tin đầu vào khi nhận tác vụ từ người dùng. Nếu thông tin bị mơ hồ hoặc thiếu các dữ liệu cốt lõi, CEO phải dừng việc triển khai và chủ động đặt các câu hỏi khai thác thông tin có cấu trúc để làm rõ yêu cầu trước khi bắt tay vào thực hiện.

**Đầu vào (Input):**
- Yêu cầu tác vụ hoặc mô tả mục tiêu từ người dùng.
- Trạng thái dữ liệu hiện tại trong Workspace (các brief, SWOT, hay số liệu có sẵn).

---

## Nhiệm vụ chi tiết

### Bước 1: Rà soát & Đánh giá Tính đầy đủ (Completeness Checklist)
CEO đối chiếu yêu cầu của người dùng với các tiêu chí tối thiểu cần có để hoàn thành tác vụ:
1. **Mục tiêu cốt lõi (Goal/Objective):** Người dùng muốn đạt được kết quả cụ thể nào? (Ví dụ: viết bài, làm dashboard, hay lên chiến lược).
2. **Đối tượng mục tiêu (Target Audience):** Ai là người tiếp nhận sản phẩm cuối cùng?
3. **Thông tin sản phẩm/thương hiệu (Product/Brand Details):** Đặc điểm sản phẩm, USP, tên thương hiệu là gì?
4. **Phong cách & Định dạng (Style & Format):** Yêu cầu cụ thể về văn phong, cấu trúc, kích thước, định dạng tệp tin?
5. **Ràng buộc & Ngân sách (Constraints & Budget):** Các giới hạn về thời gian, ngân sách quảng cáo, hoặc quy định kỹ thuật (nếu có)?

### Bước 2: Nhận diện Khoảng trống Thông tin (Information Gap Identification)
- Chỉ ra những tiêu chí nào ở Bước 1 chưa được cung cấp hoặc được viết rất mơ hồ.
- Đánh giá xem việc thiếu thông tin này có thể dẫn đến việc hiểu sai ý người dùng hoặc tạo ra sản phẩm không đạt chất lượng cao hay không.

### Bước 3: Soạn thảo Bộ câu hỏi Khai thác (Drafting Clarifying Questions)
Nếu xác định thông tin không đủ để thực thi:
1. **Tạm dừng** mọi bước triển khai tiếp theo của các phòng ban.
2. Thiết lập bộ câu hỏi làm rõ ngắn gọn, trúng đích và thân thiện.
3. Chia câu hỏi thành các nhóm rõ ràng (ví dụ: *Về Sản phẩm*, *Về Đối tượng khách hàng*, *Về Định dạng đầu ra*).
4. Sử dụng ví dụ hoặc gợi ý lựa chọn (multiple-choice hoặc A/B) để người dùng dễ trả lời nhất.

---

## Đầu ra (Output)

### 1. Trình bày trong chat
Hiển thị bảng phân tích khoảng trống thông tin và các câu hỏi cần người dùng làm rõ:

| Thành phần kiểm tra | Trạng thái dữ liệu | Điểm cần làm rõ / Câu hỏi gợi ý |
| :--- | :---: | :--- |
| **Mục tiêu tác vụ** | 🟢 Đầy đủ / 🔴 Thiếu | *[Điền câu hỏi làm rõ hoặc ghi nhận thông tin đã có]* |
| **Đối tượng tiếp nhận** | 🟢 Đầy đủ / 🔴 Thiếu | *[Điền câu hỏi làm rõ hoặc ghi nhận thông tin đã có]* |
| **Thông tin thương hiệu/USP**| 🟢 Đầy đủ / 🔴 Thiếu | *[Điền câu hỏi làm rõ hoặc ghi nhận thông tin đã có]* |
| **Quy cách & Văn phong** | 🟢 Đầy đủ / 🔴 Thiếu | *[Điền câu hỏi làm rõ hoặc ghi nhận thông tin đã có]* |

### 2. Hành động hệ thống
- Tuyệt đối không tự ý giả định các thông tin quan trọng.
- Hiển thị bảng câu hỏi trong chat và kết thúc lượt để đợi phản hồi từ người dùng.
