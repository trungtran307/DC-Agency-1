import os

html_path = r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Website Up Github Phan 2\index.html'

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

def replace_section(html_str, div_id, new_content):
    start_tag = f'<div id="{div_id}" class="section-container">'
    idx_start = html_str.find(start_tag)
    if idx_start == -1:
        print(f"Cannot find {div_id}")
        return html_str
    
    # find the next <div id="
    idx_end = html_str.find('<div id="', idx_start + len(start_tag))
    if idx_end == -1:
        # If it's the last section, find the closing script tag block
        idx_end = html_str.find('</div>\n    </div>\n\n    <script>', idx_start)
        if idx_end == -1:
            idx_end = html_str.find('<script>', idx_start) - 20
        
    return html_str[:idx_start] + start_tag + "\n" + new_content + "\n        </div>\n\n        " + html_str[idx_end:]

competitor_content = """            <h1 class="section-title">3. Phân Tích Đối Thủ NPP Kênh Online</h1>
            <p>Đánh giá năng lực làm truyền thông Digital của 3 đối thủ trực tiếp: Thép Miền Bắc (NOSCO), Việt Hàn, Ống Thép 190.</p>
            <div class="card-grid" style="grid-template-columns: 1fr 1fr 1fr;">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Thép Miền Bắc (NOSCO)</h3>
                    <p><strong>Nền tảng:</strong> Facebook Fanpage.</p>
                    <p><strong>Nội dung:</strong> Đăng bài rập khuôn, ảnh kho bãi khô khan. Không có tương tác thực tế.</p>
                    <p><strong>Lỗ hổng:</strong> Làm cho có, không chạy quảng cáo thu Lead chuyên sâu.</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">2. Thép Việt Hàn</h3>
                    <p><strong>Nền tảng:</strong> Facebook & Website mờ nhạt.</p>
                    <p><strong>Nội dung:</strong> Khoe chứng chỉ chất lượng nhưng cách truyền đạt kém hấp dẫn.</p>
                    <p><strong>Lỗ hổng:</strong> Không có chiến lược "Mồi câu" dòng tiền hay chính sách ưu đãi.</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">3. Ống Thép 190</h3>
                    <p><strong>Nền tảng:</strong> Mạng lưới bán hàng Offline là chính.</p>
                    <p><strong>Nội dung:</strong> Gần như bỏ ngỏ mảng Digital.</p>
                    <p><strong>Lỗ hổng:</strong> Khách hàng online không biết đến quy mô và năng lực cấp hàng của họ.</p>
                </div>
            </div>
            <div class="card" style="margin-top: 20px; background-color: #fff3cd; border-left: 4px solid #ffc107;">
                <h3 style="color: #856404;">Kết Luận Cơ Hội (Opportunity Gap)</h3>
                <p>Cả 3 đối thủ đều chưa biết khai thác mỏ vàng Lead B2B trên mạng xã hội. Đây là thời cơ vàng để Nhật Tiến <strong>CHIẾM LĨNH</strong> thị phần Digital, chạy Ads Performance thu gom SĐT nhà thầu trước khi đối thủ tỉnh giấc.</p>
            </div>"""

pillars_content = """            <h1 class="section-title">5. Content Pillars Đề Bài 2 (Performance Ads)</h1>
            <p>3 Tuyến nội dung cốt lõi nhằm tối ưu hóa chuyển đổi ra Lead (SĐT), đập tan rào cản phòng thủ của thợ thầu.</p>
            <div class="card-grid">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">Pillar 1: Báo Giá & Dòng Tiền (40%)</h3>
                    <p><strong>Vai trò:</strong> Mồi câu (Bait) thu hút trực tiếp nhà thầu đang khát vốn.</p>
                    <p><strong>Nội dung:</strong> Bảng giá sát xưởng. Ưu đãi chiết khấu vỡ trần đơn >100 tấn. Chính sách Công Nợ Gối Đầu.</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">Pillar 2: Logistics & Tiến Độ (35%)</h3>
                    <p><strong>Vai trò:</strong> Xây dựng niềm tin (Trust), xóa tan nỗi lo chậm tiến độ.</p>
                    <p><strong>Nội dung:</strong> Video xe siêu trường bốc hàng đêm. Cam kết "Sáng gọi - Trưa có mặt".</p>
                </div>
                <div class="card" style="grid-column: 1 / -1;">
                    <h3 style="color: var(--primary-navy);">Pillar 3: Educate Sản Phẩm VAS (25%)</h3>
                    <p><strong>Vai trò:</strong> Nâng tầm VAS thành Thép Xanh chuẩn Quốc gia.</p>
                    <p><strong>Nội dung:</strong> So sánh độ dẻo VAS. Minigame "Dùng thử VAS" tặng quà tận công trình.</p>
                </div>
            </div>"""

master_content = """            <h1 class="section-title">8. Master Proposal (Chiến Lược Performance Ads)</h1>
            <p>Bản phác thảo chiến lược tổng thể đập tan rào cản nhận diện, dùng Performance Marketing để lấy số trực tiếp từ Nhà Thầu.</p>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">I. Lỗ Hổng Đối Thủ & Nỗi Đau Khách Hàng</h2>
            <div class="card-grid">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Lỗ hổng kênh Digital của Đối thủ</h3>
                    <p><strong>Thực trạng:</strong> 3 ông lớn làm Facebook 'cho có'. Không chạy Ads thu Lead.</p>
                    <p><strong>Hành động:</strong> Tuần 1 chạy Ads Video phễu. Tuần 2 trích xuất tệp >15s chạy Remarketing bám đuổi.</p>
                </div>
                <div class="card" style="border-left: 4px solid var(--accent-orange);">
                    <h3 style="color: var(--primary-navy);">2. Nỗi đau của Nhà Thầu B2B</h3>
                    <p><strong>Tiến độ & Dòng tiền:</strong> Sợ đứt gãy tiến độ. Ngành xây dựng luôn khát vốn.</p>
                    <p><strong>Hành động:</strong> Xây dựng Chatbot báo giá tự động, chạy Form thu Lead "Công nợ gối đầu".</p>
                </div>
            </div>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 40px;">II. Chiến Lược Bao Vây Phễu Vệ Tinh</h2>
            <div class="card-grid">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Mạng lưới Fanpage Vệ tinh</h3>
                    <p>Tạo 3 Page Ẩn danh: Tổng kho Thép Miền Bắc, Thép Giá Tốt, Nhà Máy Thép VAS Hải Phòng.</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">2. Quy về 1 mối Telesales</h3>
                    <p>Tích hợp vào phần mềm Pancake. Quy tắc gọi nóng: Bốc máy chốt hẹn trong 15 phút từ lúc có SĐT.</p>
                </div>
            </div>"""

action_content = """            <h1 class="section-title">9. Action Plan 3 Tháng (Chi tiết Triển khai)</h1>
            <p>Lộ trình thực chiến từ lúc "Phá Băng" đến lúc "Bùng Nổ" Lead B2B.</p>

            <div class="card" style="margin-bottom: 20px;">
                <h3 style="color: var(--primary-navy);">THÁNG 1: XÂY DỰNG MẠNG LƯỚI BẮT LEAD</h3>
                <p>Khởi tạo 3 Fanpage vệ tinh ẩn danh. Cài đặt Chatbot tự động. Chạy Ads Video 'Nhử Mồi' lấy tệp Custom Audience.</p>
                <p style="color: var(--accent-orange); font-weight: bold;">KPI Tháng 1: Đạt 100,000 Reach. CPL test duy trì < 100.000đ/tin.</p>
            </div>

            <div class="card" style="margin-bottom: 20px;">
                <h3 style="color: var(--primary-navy);">THÁNG 2: "TĂNG TỐC" - VÍT NGÂN SÁCH RA SỐ</h3>
                <p>Dùng tệp Data Tháng 1 chạy Remarketing. Cắm Geo-targeting Ads Minigame tại Thái Bình, Nam Định, Hải Dương.</p>
                <p style="color: var(--accent-orange); font-weight: bold;">KPI Tháng 2: Thu về ~ 100 Lead (SĐT nhà thầu). Tỉ lệ chuyển đổi ra SĐT kỳ vọng: 20%.</p>
            </div>

            <div class="card" style="margin-bottom: 20px;">
                <h3 style="color: var(--primary-navy);">THÁNG 3: "BÙNG NỔ" - TỐI ƯU CPL & MỞ RỘNG</h3>
                <p>Chạy Lookalike Audience (Khách hàng tương tự). Đẩy mạnh ưu đãi "chiết khấu kép" chốt Quý.</p>
                <p style="color: var(--accent-orange); font-weight: bold;">KPI Tháng 3: Giảm mức Cost per Lead (CPL) xuống dưới 150.000đ/SĐT.</p>
            </div>"""

budget_content = """            <h1 class="section-title">11. Ngân Sách Dự Kiến (Đề Bài 2)</h1>
            <p>Dự toán ngân sách tập trung vào Tối ưu Chuyển đổi và Sản xuất Video ngắn thực chiến.</p>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">I. Bảng Tổng Hợp Chi Phí Cố Định Theo Tháng</h2>
            <div class="card-grid">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Quản trị Fanpage Vệ Tinh</h3>
                    <p><strong>Chi phí:</strong> 9.500.000 VNĐ / tháng.</p>
                    <p>Quản trị hệ thống 3 Fanpage vệ tinh, phủ nội dung, setup Chatbot báo giá.</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">2. Sản xuất Video Thực Chiến</h3>
                    <p><strong>Chi phí:</strong> 12.500.000 VNĐ / tháng.</p>
                    <p>Quay dựng hiện trường, edit chuẩn định dạng Video Ads/Reels/Shorts.</p>
                </div>
            </div>
            
            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">II. Chi Phí Biến Đổi (Chạy Ads)</h2>
            <div class="card-grid">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">Ngân sách Ads Cơ Bản</h3>
                    <p style="font-size: 20px; color: var(--accent-orange); font-weight: bold;">20.000.000 VNĐ / tháng</p>
                    <p>Tập trung chạy túc tắc test tệp để gom Custom Audience.</p>
                </div>
                <div class="card" style="border-left: 4px solid var(--accent-orange);">
                    <h3 style="color: var(--primary-navy);">Ngân sách Ads Bùng Nổ</h3>
                    <p style="font-size: 20px; color: var(--accent-orange); font-weight: bold;">40.000.000 VNĐ / tháng</p>
                    <p>Dồn ngân sách vít số khi đã tìm ra Content Win.</p>
                </div>
            </div>"""

html = replace_section(html, "competitor", competitor_content)
html = replace_section(html, "pillars", pillars_content)
html = replace_section(html, "master", master_content)
html = replace_section(html, "action", action_content)
html = replace_section(html, "budget", budget_content)

# Remove reference section entirely
ref_start = html.find('<div id="reference" class="section-container">')
if ref_start != -1:
    ref_end = html.find('</div>\n    </div>\n\n    <script>', ref_start)
    if ref_end != -1:
        html = html[:ref_start] + html[ref_end:]

# Update menu sidebar
html = html.replace('<li><a href="#reference" class="nav-link">12. Tài Liệu Tham Khảo</a></li>', '')

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)
print("Updated HTML successfully!")
