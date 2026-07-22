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

detailed_master = """            <h1 class="section-title">7. Master Proposal (Chiến Lược Thực Chiến)</h1>
            <p>Bản phác thảo chiến lược tổng thể đập tan rào cản nhận diện. Lấy Performance Marketing (Chạy Ads ra số) làm mũi nhọn, kết hợp Branding VAS để thống lĩnh tệp khách hàng B2B, Chủ đầu tư và Nhà thầu Xây dựng.</p>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">I. Bối Cảnh & Lỗ Hổng Đối Thủ (Insights to Actions)</h2>
            <div class="card-grid">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Lỗ hổng kênh Digital của Đối thủ</h3>
                    <ul style="padding-left: 20px; margin-top: 10px;">
                        <li style="margin-bottom: 5px;"><strong>Nhận định:</strong> Cả 3 ông lớn làm Facebook "cho có". Không chạy Ads thu Lead, nội dung khoe mẽ kho bãi khô khan. Khách hàng B2B không có tương tác trực tiếp với NPP trên mạng xã hội.</li>
                        <li style="margin-bottom: 5px;"><strong>Mục tiêu:</strong> Chiếm thị phần tiếp cận (Reach) và Data khách hàng trên nền tảng số ngay khi đối thủ còn ngủ quên.</li>
                        <li style="color: #d32f2f;"><strong>🔥 Hành động:</strong> 
                            <br>- Tuần 1 chạy Ads phễu tương tác (Video kho bãi hoạt động tấp nập). 
                            <br>- Tuần 2 trích xuất tệp người xem >15s (Custom Audience) để chạy bám đuổi (Remarketing) tặng báo giá.
                        </li>
                    </ul>
                </div>
                <div class="card" style="border-left: 4px solid var(--accent-orange);">
                    <h3 style="color: var(--primary-navy);">2. Thói quen cục bộ của thị trường</h3>
                    <ul style="padding-left: 20px; margin-top: 10px;">
                        <li style="margin-bottom: 5px;"><strong>Nhận định:</strong> Thị trường chuộng thép cũ (Tisco/Việt Úc). Thương hiệu VAS chưa khắc sâu vào tâm trí thợ thầu.</li>
                        <li style="margin-bottom: 5px;"><strong>Mục tiêu:</strong> Educate thị trường, phá băng tâm lý e ngại vật liệu mới, định vị VAS là giải pháp cao cấp chuẩn quốc gia nhưng giá bình dân.</li>
                        <li style="color: #d32f2f;"><strong>🔥 Hành động:</strong>
                            <br>- Sản xuất chuỗi Video "Giải ngố Vật Liệu" so sánh chất lượng thép.
                            <br>- Tung Minigame "Dùng thử VAS - Quà tặng tận công trình" nhắm vào tệp thợ thầu.
                        </li>
                    </ul>
                </div>
            </div>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 40px;">II. Giải Quyết 3 Nỗi Đau Của Khách Hàng (Pain Points to Actions)</h2>
            <div class="card-grid" style="grid-template-columns: 1fr;">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">Nỗi đau 1: Giá cả mập mờ, cần báo giá sát xưởng</h3>
                    <p><strong>🔥 Hành động thực tiễn:</strong> Xây dựng hệ thống <strong>Chatbot Báo Giá Tự Động</strong>. Chạy bài Ads dạng Bảng Biểu (Infographic) với Tiêu đề: "Báo giá thép tại xưởng - Chiết khấu vỡ trần cho đơn > 100 tấn".</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">Nỗi đau 2: Tiến độ đứt gãy & Thiếu năng lực cấp hàng</h3>
                    <p><strong>🔥 Hành động thực tiễn:</strong> Quay Video thực tế cảnh đoàn xe tải siêu trường siêu trọng bốc dỡ hàng xuyên đêm. Gắn thông điệp bạo liệt: "Cần là có - Chở xuyên màn đêm - Cam kết đền bù hợp đồng nếu chậm tiến độ".</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">Nỗi đau 3: Dòng tiền & Công nợ gối đầu eo hẹp</h3>
                    <p><strong>🔥 Hành động thực tiễn:</strong> Chạy chiến dịch thu Lead (Form) với mồi câu: "Đăng ký nhận đặc quyền Công Nợ Gối Đầu". Bắt buộc Telesales gọi chốt lịch hẹn trong 15 phút từ lúc khách để lại SĐT.</p>
                </div>
            </div>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 40px;">III. Chiến Lược Bao Vây Phễu Vệ Tinh (Funnel Architecture)</h2>
            <div class="card-grid">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Mạng lưới Fanpage Vệ tinh Ẩn danh</h3>
                    <p>Bỏ danh xưng Đại lý để tránh rào cản phòng thủ. Tạo 3 Page: <em>Tổng kho Thép Xây Dựng Miền Bắc</em>, <em>Thép Xây Dựng Giá Tốt</em>, <em>Nhà Máy Thép VAS Hải Phòng</em>. Đồng loạt A/B Testing 3 mồi câu.</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">2. Quy về 1 mối Telesales (Pancake)</h3>
                    <p>Tích hợp cả 3 page vào phần mềm Pancake. Khi khách inbox bất kỳ page nào, Telesales sẽ tiếp nhận xử lý tập trung với kịch bản chăm sóc chuyên nghiệp.</p>
                </div>
            </div>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 40px;">IV. Kế Hoạch Ngân Sách & Đo Lường (KPIs)</h2>
            <table>
                <tr>
                    <th width="33%">Tỷ Trọng Ngân Sách</th>
                    <th width="33%">Hành Động Cốt Lõi</th>
                    <th width="33%">Đo Lường Trực Tiếp (KPIs)</th>
                </tr>
                <tr>
                    <td>
                        <strong>50% Ngân sách:</strong> Performance Ads (Quảng cáo ra Tin nhắn/Lead).<br><br>
                        <strong>25% Ngân sách:</strong> Branding Ads (Video Views phủ nhận diện VAS).<br><br>
                        <strong>25% Ngân sách:</strong> Production & Quản trị Page.
                    </td>
                    <td>
                        - Thiết lập chiến dịch Test mồi câu liên tục.<br>
                        - Tập trung tệp Nam 30-55 tuổi khu công trường.<br>
                        - Xoay vòng Content mới cho đến khi ra Lead rẻ thì vít ngân sách.
                    </td>
                    <td>
                        - <strong>Cost Per Message:</strong> Dưới 50.000đ/tin nhắn.<br>
                        - <strong>Cost Per Qualified Lead:</strong> Dưới 200.000đ/SĐT của nhà thầu.<br>
                        - Tự động tắt quảng cáo đắt đỏ sau 3 ngày.
                    </td>
                </tr>
            </table>"""

html = replace_section(html, "master", detailed_master)

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)

print("Master Proposal updated successfully!")
