import os

html_path = r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Website Up Github Phan 2\index.html'

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

def replace_section(html_str, div_id, new_content):
    start_tag = f'<div id="{div_id}" class="section-container">'
    idx_start = html_str.find(start_tag)
    if idx_start == -1:
        return html_str
    
    idx_end = html_str.find('<div id="', idx_start + len(start_tag))
    if idx_end == -1:
        idx_end = html_str.find('</div>\n    </div>\n\n    <script>', idx_start)
        if idx_end == -1:
            idx_end = html_str.find('<script>', idx_start) - 20
        
    return html_str[:idx_start] + start_tag + "\n" + new_content + "\n        </div>\n\n        " + html_str[idx_end:]

new_competitor = """            <h1 class="section-title">2. Phân Tích Đối Thủ NPP Kênh Online</h1>
            <p>Phân tích chi tiết về 3 đối thủ cạnh tranh chính trong lĩnh vực phân phối thép dựa trên sự hiện diện online (Website & Facebook) của họ.</p>
            
            <div class="card" style="margin-bottom: 20px; background-color: #fff3cd; border-left: 4px solid #ffc107;">
                <h3 style="color: #856404; margin-top: 0;">🌟 INSIGHT CHUNG CỰC KỲ ĐẮT GIÁ CHO NHẬT TIẾN 🌟</h3>
                <p>Ngành thép là ngành đặc thù B2B, nên cả 3 "ông lớn" bên dưới đều <strong>KHÔNG hề chú trọng vào kênh Facebook</strong>. Tần suất đăng bài cực kỳ kém, gần như "đem con bỏ chợ", không có người chăm sóc. Họ chỉ làm cho có, coi Facebook như một cái kho lưu trữ thông báo chứ không khai thác Marketing thực chiến.</p>
                <p style="margin-bottom: 0;">👉 <strong>CƠ HỘI VÀNG:</strong> Việc thị trường bị bỏ ngỏ trên Social Media là cơ hội "nghìn năm có một" để Nhật Tiến nhảy vào khai thác, phủ sóng và gom Lead nhà thầu trên diện rộng thông qua Facebook.</p>
            </div>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">Chi Tiết Từng Đối Thủ</h2>
            <div class="card-grid" style="grid-template-columns: 1fr;">
                
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Công ty CP Thép Miền Bắc (NOSCO)</h3>
                    <p><strong>Liên kết:</strong> <a href="https://thepmienbac.com.vn/" target="_blank" style="color: var(--accent-orange); text-decoration: none; font-weight: bold;">🌍 Website</a> | <a href="https://www.facebook.com/thepmienbacNOSCO" target="_blank" style="color: var(--accent-orange); text-decoration: none; font-weight: bold;">📘 Fanpage</a></p>
                    <p><strong>Thông tin:</strong> Đại lý cấp 1 phân phối đa thương hiệu (Hòa Phát, VAS, Việt Úc...). Bán dàn trải nhiều hãng.</p>
                    <p><strong>Đánh giá Online:</strong> Website làm tốt, nhưng Facebook cực kỳ Yếu. Tần suất đăng bài kém, gần như không có người chăm sóc. Không đầu tư nội dung thu hút khách hàng.</p>
                    <p style="color: #d32f2f;"><strong>Cơ hội cho Nhật Tiến:</strong> Nhật Tiến có thể đánh mạnh vào ưu thế giá của mặt hàng ngách và chạy Facebook Ads chuyên sâu để vượt mặt họ về nhận diện với nhà thầu mới.</p>
                </div>

                <div class="card">
                    <h3 style="color: var(--primary-navy);">2. Ống Thép Việt Hàn (Công ty CP VT & VTCN Việt Hàn)</h3>
                    <p><strong>Liên kết:</strong> <a href="https://ongthepviethan.vn/" target="_blank" style="color: var(--accent-orange); text-decoration: none; font-weight: bold;">🌍 Website</a> | <a href="https://www.facebook.com/ongthepviethan/" target="_blank" style="color: var(--accent-orange); text-decoration: none; font-weight: bold;">📘 Fanpage</a></p>
                    <p><strong>Thông tin:</strong> Chuyên sâu cực kỳ mạnh vào các loại Ống thép (ống đen, hộp mạ kẽm...).</p>
                    <p><strong>Đánh giá Online:</strong> Website trực quan tối ưu chuyển đổi tốt. Tuy nhiên Facebook mang nặng tính truyền thống (trưng bày kho bãi), đăng bài kém, không chạy Lead.</p>
                    <p style="color: #d32f2f;"><strong>Cơ hội cho Nhật Tiến:</strong> Né thế mạnh ống hộp của họ, tập trung đánh mạnh vào Thép Xây Dựng (Thép thanh vằn làm móng). Dùng Facebook Ads bám đuổi hớt tay trên tệp Chủ đầu tư.</p>
                </div>

                <div class="card">
                    <h3 style="color: var(--primary-navy);">3. Công ty TNHH Ống Thép 190</h3>
                    <p><strong>Liên kết:</strong> <a href="https://ongthep190.vn/" target="_blank" style="color: var(--accent-orange); text-decoration: none; font-weight: bold;">🌍 Website</a> | <a href="https://www.facebook.com/190steelpipes" target="_blank" style="color: var(--accent-orange); text-decoration: none; font-weight: bold;">📘 Fanpage</a></p>
                    <p><strong>Thông tin:</strong> Là nhà sản xuất trực tiếp kiêm nhà cung ứng thép đen, xà gồ.</p>
                    <p><strong>Đánh giá Online:</strong> Website phô diễn năng lực sản xuất tốt. Facebook cực kỳ khô khan, tần suất đăng kém, không có người chăm sóc thường xuyên.</p>
                    <p style="color: #d32f2f;"><strong>Cơ hội cho Nhật Tiến:</strong> Đối thủ là nhà máy nên chính sách bán hàng cứng nhắc, quy trình xuất hàng phức tạp. Nhật Tiến sẽ thắng bằng Tốc độ giao hàng linh hoạt và dịch vụ cá nhân hóa qua MXH.</p>
                </div>

            </div>"""

html = replace_section(html, "competitor", new_competitor)

sidebar_replacements = [
    ('3. Phân Tích Đối Thủ', '2. Phân Tích Đối Thủ'),
    ('4. Customer Insight', '3. Customer Insight'),
    ('5. Content Pillars', '4. Content Pillars'),
    ('6. Logo Briefing', '5. Logo Briefing'),
    ('7. Mẫu Ý Tưởng Logo', '6. Mẫu Ý Tưởng Logo'),
    ('8. Master Proposal', '7. Master Proposal'),
    ('9. Action Plan 3 Tháng', '8. Action Plan 3 Tháng'),
    ('10. Dự Kiến Nhân Sự Triển Khai', '9. Dự Kiến Nhân Sự Triển Khai'),
    ('11. Ngân Sách Dự Kiến', '10. Ngân Sách Dự Kiến')
]

for old, new in sidebar_replacements:
    html = html.replace(f'>{old}</a>', f'>{new}</a>')

section_replacements = [
    ('3. Phân Tích Đối Thủ NPP Kênh Online', '2. Phân Tích Đối Thủ NPP Kênh Online'),
    ('3. Phân Tích Đối Thủ', '2. Phân Tích Đối Thủ'),
    ('4. Phân Tích Chân Dung Khách Hàng (Customer Insight)', '3. Phân Tích Chân Dung Khách Hàng (Customer Insight)'),
    ('5. Content Pillars Đề Bài 2 (Performance Ads)', '4. Content Pillars Đề Bài 2 (Performance Ads)'),
    ('6. Định Hướng Thiết Kế Logo (Logo Brief)', '5. Định Hướng Thiết Kế Logo (Logo Brief)'),
    ('7. Mẫu Ý Tưởng Phác Thảo Logo', '6. Mẫu Ý Tưởng Phác Thảo Logo'),
    ('8. Master Proposal (Chiến Lược Performance Ads)', '7. Master Proposal (Chiến Lược Performance Ads)'),
    ('9. Action Plan 3 Tháng (Chi tiết Triển khai)', '8. Action Plan 3 Tháng (Chi tiết Triển khai)'),
    ('10. Đề Xuất Nhân Sự Triển Khai', '9. Đề Xuất Nhân Sự Triển Khai'),
    ('11. Ngân Sách Dự Kiến (Đề Bài 2)', '10. Ngân Sách Dự Kiến (Đề Bài 2)')
]

for old, new in section_replacements:
    html = html.replace(f'>{old}</h1>', f'>{new}</h1>')

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)
print("Updated successfully!")
