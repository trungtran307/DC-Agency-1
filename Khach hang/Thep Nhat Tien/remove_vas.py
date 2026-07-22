import os
import re

html_path = r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Website Up Github Phan 2\index.html'

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

# Remove the menu link
html = re.sub(r'\s*<li><a href=\"#vas\" class=\"nav-link\">.*?</a></li>', '', html)

# Remove the section
idx_start = html.find('<div id="vas" class="section-container">')
if idx_start != -1:
    idx_end = html.find('<div id="', idx_start + 10)
    if idx_end != -1:
        # Xóa phần VAS (từ idx_start đến idx_end)
        html = html[:idx_start] + html[idx_end:]

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)

print('Removed VAS section successfully!')
