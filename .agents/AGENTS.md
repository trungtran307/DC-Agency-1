# Project-Scoped Rules cho Agent

## 1. Lưu ý khi viết Apps Script tạo Google Sheets cho người dùng Việt Nam
- **Vấn đề:** Các tài khoản Google Workspace/Google Sheets cài đặt định dạng khu vực (locale) là Việt Nam.
- **Quy tắc (Lỗi phân tích cú pháp):** Khi nhúng công thức trực tiếp vào mảng dữ liệu (ví dụ để dùng `.setValues()`), **BẮT BUỘC** phải sử dụng dấu chấm phẩy (`;`) làm dấu ngăn cách các đối số trong công thức thay vì dấu phẩy (`,`) mặc định của chuẩn US. 
- **Ví dụ sai:** `=HYPERLINK("https://abc.com", "Link")` -> Sẽ báo "Lỗi phân tích cú pháp công thức".
- **Ví dụ đúng:** `=HYPERLINK("https://abc.com"; "Link")`
- **Áp dụng:** Áp dụng cho tất cả các hàm của Google Sheets (như `HYPERLINK`, `VLOOKUP`, `IF`...) khi được gen ra bởi Apps Script dưới dạng string công thức đưa vào mảng `.setValues()`.

## 2. Quy tắc chèn Hyperlink rút gọn vào Google Sheets qua Apps Script
- **Vấn đề:** Khi cần nhúng nhiều link dạng thu gọn (Hyperlink) vào cùng một ô (cell) trong Google Sheets thông qua Apps Script, không thể dùng =HYPERLINK vì nó chỉ hỗ trợ 1 link cho cả ô. Đồng thời, hàm phân tích markdown nếu không cẩn thận sẽ cắt sai tại dấu hai chấm : của URL hoặc bỏ qua link nếu định dạng không chuẩn.
- **Giải pháp (Bắt buộc tuân thủ):**
  1. **Định dạng đầu vào (Markdown):** Luôn dùng cú pháp [Tên hiển thị](URL) (vd: [Link Facebook Pinbus](https://...)). Bắt buộc dùng dấu - hoặc * làm bullet point, **TUYỆT ĐỐI KHÔNG** dùng dấu cộng + vì parser sẽ không hiểu là gạch đầu dòng.
  2. **Parser Rule:** Trong hàm parseBriefMarkdown, phải có cơ chế loại trừ dấu : trong các markdown link để tránh bị chặt đôi chuỗi: if (nextLine.indexOf(":") !== -1 && !/\[[^\]]+\]\(https?:\/\//i.test(nextLine.trim())) { break; }. Đặc biệt lưu ý: **Không được wipe/xóa trắng** các giá trị chứa chữ [Link trong đoạn code clean up placeholder.
  3. **Tạo RichTextValue:** Sử dụng hàm createRichTextWithLinks với Regex /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/gi để bắt cú pháp Markdown, sau đó tạo SpreadsheetApp.newRichTextValue() và dùng .setLinkUrl(start, end, url) để add link click được vào chuỗi ký tự hiển thị.

## 3. Quy tắc báo cáo sau khi hiệu chỉnh file
- **Quy tắc:** Bất cứ khi nào thực hiện chỉnh sửa, cập nhật hoặc tạo mới file, **BẮT BUỘC** phải liệt kê rõ ràng danh sách các file đã bị thay đổi trong câu trả lời.
- **Định dạng:** Các file được liệt kê phải kèm theo Markdown Link (clickable) để người dùng có thể click vào xem trực tiếp (Ví dụ: [Tên file](file:///đường_dẫn_tuyệt_đối)).

## 4. Quy tắc khi tạo Web Proposal từ file Markdown
- **Quy tắc:** Bắt buộc "bê y nguyên" (copy 100%) nội dung từ file Markdown gốc đắp thẳng vào giao diện HTML. Tuyệt đối không được tự ý tóm tắt, cắt gọt, hay viết lại nội dung (trừ khi format cấu trúc HTML cần thiết). Nội dung phải giữ nguyên vẹn để tôn trọng văn phong và chi tiết của tài liệu gốc.

## 5. Tự động tạo Apps Script kèm theo file Markdown
- **Quy tắc:** Bất cứ khi nào khởi tạo một file nội dung dạng Markdown (.md) (ví dụ: Brief, Insight, v.v.), **BẮT BUỘC** phải tự động sinh thêm một file mã Apps Script (.js) đi kèm để định dạng và đẩy nội dung đó lên Google Sheets, tuân thủ nghiêm ngặt các quy tắc về Link và Regex đã thiết lập. Không cần chờ người dùng nhắc lại yêu cầu này.

## 6. Quy tắc báo giá Quản trị kênh Tiktok
- **Quy tắc:** Khi tạo bảng giá sản phẩm dịch vụ của Đất Cảng Agency, nếu sử dụng dịch vụ "Quản trị kênh Tiktok", **BẮT BUỘC** áp dụng mức giá là 3.499.000 VNĐ (giá này không bao gồm chi phí sản xuất nội dung).

## 7. Quy t?c s? d?ng B?ng gi� s?n ph?m d?ch v?
- **Quy t?c:** B?t bu?c ph?i tham chi?u v� s? d?ng c�c s?n ph?m/d?ch v? c� trong t?p B?ng gi� s?n ph?m, d?ch v? �?t C?ng Agency.xlsx (ho?c c�c file CSV/Ma tr?n V2.0 tuong ?ng trong thu m?c) khi l�n b�o gi� cho kh�ch h�ng. 
- **Tuy?t d?i:** KH�NG T? � TH�M HAY S�NG T?O c�c s?n ph?m, d?ch v? ho?c m?c gi� kh�ng c� trong h? th?ng b?ng gi� tr? khi ngu?i d�ng y�u c?u r� r�ng.

- **Luu � ri�ng v? Video Short:** Tr? khi kh�ch h�ng y�u c?u c? th? 'Video Short don gi?n' (13.749k/30 video), lu�n m?c d?nh s? d?ng b?ng gi� 'S?n xu?t Video Short' chuy�n s�u (G�i 1: 12.499k/15 video; G�i 2: 20.099k/30 video; L?: 999k/video).

- **Luu � ri�ng v? Qu?n tr? Fanpage:** N?u l�m g�i 30 b�i/th�ng (30 Ng�y), b?t bu?c s? d?ng 'G�i 2' (9.499.000 d). Ch? s? d?ng 'G�i 1' (6.499.000 d) khi gi?i h?n ? m?c 15 b�i/th�ng.

- **Lưu ý riêng về Website và Chiến lược AI:** Bắt buộc đối chiếu file AppsScript_Ma_Tran_SanPham.js để lấy giá chính xác (Thiết kế Web cơ bản < 20tr / Theo yêu cầu > 20tr; Chiến lược AI AIO giá 10tr / 15tr).
