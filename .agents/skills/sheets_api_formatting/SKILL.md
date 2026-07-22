---
name: "Google Sheets Python API Formatting"
description: "Kỹ năng trình bày và định dạng Google Sheets chuyên nghiệp bằng Python API, mô phỏng chuẩn giao diện Đất Cảng Agency (Obsidian & Amber Gold)."
---

# Kỹ năng Định dạng Google Sheets bằng Python API

Khi ghi dữ liệu vào Google Sheets thông qua Python API (`google-api-python-client`), BẮT BUỘC tuân thủ các quy tắc trình bày sau đây để đảm bảo giao diện chuyên nghiệp, đẹp mắt, không bị lỗi cấu trúc:

## 1. Màu sắc thương hiệu (Theme)
Luôn sử dụng bộ màu Đất Cảng Agency:
- **Obsidian (Đen Slate sang trọng):** Dùng làm nền cho Tiêu đề chính. `{"red": 15/255.0, "green": 23/255.0, "blue": 42/255.0}`
- **Amber Gold (Vàng hổ phách):** Dùng làm chữ Tiêu đề chính. `{"red": 245/255.0, "green": 158/255.0, "blue": 11/255.0}`
- **Slate (Xám đậm):** Dùng làm nền Header bảng/Tiêu đề phụ. `{"red": 51/255.0, "green": 65/255.0, "blue": 85/255.0}`
- **Light Blue (Xanh lơ cho Link):** `{"red": 14/255.0, "green": 165/255.0, "blue": 233/255.0}`
- **Text Dark (Xám đen cho Text cần nhấn):** `{"red": 71/255.0, "green": 85/255.0, "blue": 105/255.0}`

## 2. Trình bày & Layout (Tuyệt đối tuân thủ)
- **Không để khoảng trống (Blank Rows) thừa:** Nối tiếp các phần dữ liệu một cách liền mạch. Cùng lắm chỉ để 1 dòng trống (chiều cao hẹp) làm khoảng thở giữa các block lớn.
- **Zebra Striping (Xen kẽ màu nền):** Áp dụng nền xen kẽ Trắng `{"red": 1.0, "green": 1.0, "blue": 1.0}` và Xám nhạt `{"red": 248/255.0, "green": 250/255.0, "blue": 252/255.0}` cho các dòng dữ liệu để dễ đọc.
- **Căn chỉnh (Alignment):** 
  - Cột STT luôn Căn giữa (`CENTER`), Căn giữa theo chiều dọc (`MIDDLE`).
  - Cột nội dung dài luôn Căn trái (`LEFT`), Căn trên cùng (`TOP`), và bật Wrap Text (`"wrapStrategy": "WRAP"`).
- **Cột:** Resize cột phù hợp với nội dung (STT: 50-60px, Các cột nội dung: 250-750px).

## 3. Chèn Link Hyperlink (Rich Text)
Vì Google Sheets API không hỗ trợ tự động convert Markdown Link như Apps Script, BẮT BUỘC sử dụng thuật toán Regex parsing trong Python để tạo `textFormatRuns`.
- Link phải có tiền tố `▶ Nhấn vào đây để xem...`
- Thuật toán tiêu chuẩn:
```python
def create_cell_data(text):
    runs = []
    import re
    pattern = re.compile(r'\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)')
    clean_text = ""
    last_idx = 0
    for match in pattern.finditer(text):
        clean_text += text[last_idx:match.start()]
        start_run = len(clean_text)
        clean_text += match.group(1)
        runs.append({
            "startIndex": start_run,
            "format": {"link": {"uri": match.group(2)}, "foregroundColor": {"red": 14/255.0, "green": 165/255.0, "blue": 233/255.0}, "underline": True}
        })
        last_idx = match.end()
    clean_text += text[last_idx:]
    return {"userEnteredValue": {"stringValue": clean_text}, "textFormatRuns": runs}
```
## 4. Xóa Sheet cũ trước khi tạo mới (Nếu cần thiết)
Để tránh dữ liệu cũ đè lên dữ liệu mới, hãy thực hiện clear range hoặc drop sheet tạo lại, đảm bảo dữ liệu luôn sạch và liền mạch.
