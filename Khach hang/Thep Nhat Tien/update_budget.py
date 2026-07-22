import re
import os

md_path = r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\NganSach_DeBai2.md'
js_path = r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\AppsScript_NganSach_DeBai2.js'
html_path = r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Website Up Github Phan 2\index.html'

# --- 1. Update MD file ---
with open(md_path, 'r', encoding='utf-8') as f:
    md_content = f.read()

md_content = md_content.replace('Ngân sách Ads An Toàn: 20.000.000 VNĐ / tháng', 'Ngân sách Ads An Toàn: 10.000.000 VNĐ / tháng')
md_content = md_content.replace('Ngân sách Ads Bùng Nổ: 40.000.000 VNĐ / tháng', 'Ngân sách Ads Bùng Nổ: 20.000.000 VNĐ / tháng')

# Replace the total calculation block
old_total_block = """## II. TỔNG MỨC ĐẦU TƯ TÀI CHÍNH (QUÝ ĐẦU TIÊN)

### 1. Phân bổ Tổng Ngân sách (Setup + Cố định + Ads 1 tháng)
- Phương án Cơ Bản: 71.999.000 VNĐ (Phí Setup 29tr999k + Phí Cố định 22tr + Ads Cơ bản 20tr)
- Phương án Bùng Nổ: 91.999.000 VNĐ (Phí Setup 29tr999k + Phí Cố định 22tr + Ads Bùng nổ 40tr)"""

new_total_block = """## II. TỔNG MỨC ĐẦU TƯ TÀI CHÍNH (QUÝ ĐẦU TIÊN)

### 1. Phân bổ Tổng Ngân sách (Cố định + Ads 1 tháng - Không tính Phí Setup Nhận diện)
- Phương án Cơ Bản: 32.000.000 VNĐ (Phí Cố định 22tr + Ads Cơ bản 10tr)
- Phương án Bùng Nổ: 42.000.000 VNĐ (Phí Cố định 22tr + Ads Bùng nổ 20tr)"""

md_content = md_content.replace(old_total_block, new_total_block)

with open(md_path, 'w', encoding='utf-8') as f:
    f.write(md_content)

# --- 2. Update JS file ---
with open(js_path, 'r', encoding='utf-8') as f:
    js_content = f.read()

js_content = js_content.replace('Ngân sách Ads An Toàn: 20.000.000 VNĐ / tháng', 'Ngân sách Ads An Toàn: 10.000.000 VNĐ / tháng')
js_content = js_content.replace('Ngân sách Ads Bùng Nổ: 40.000.000 VNĐ / tháng', 'Ngân sách Ads Bùng Nổ: 20.000.000 VNĐ / tháng')
js_content = js_content.replace(old_total_block, new_total_block)

with open(js_path, 'w', encoding='utf-8') as f:
    f.write(js_content)

# --- 3. Update HTML file ---
with open(html_path, 'r', encoding='utf-8') as f:
    html_content = f.read()

html_content = html_content.replace('20.000.000 VNĐ / tháng</p>\n                    <p>Tập trung chạy túc tắc', '10.000.000 VNĐ / tháng</p>\n                    <p>Tập trung chạy túc tắc')
html_content = html_content.replace('40.000.000 VNĐ / tháng</p>\n                    <p>Dồn ngân sách', '20.000.000 VNĐ / tháng</p>\n                    <p>Dồn ngân sách')

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html_content)

print("Updated all budget files!")
