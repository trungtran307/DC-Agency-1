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

detailed_pillars = """            <h1 class="section-title">4. Content Pillars Đề Bài 2 (Chi Tiết Triển Khai)</h1>
            <p>3 Tuyến nội dung cốt lõi nhằm tối ưu hóa chuyển đổi ra Lead (SĐT), đập tan rào cản phòng thủ của thợ thầu bằng những nội dung thực chiến nhất.</p>
            
            <div class="card-grid" style="grid-template-columns: 1fr;">
                
                <div class="card" style="border-left: 4px solid var(--accent-orange);">
                    <h3 style="color: var(--primary-navy); font-size: 20px;">1. PILLAR 1: BÁO GIÁ & CHÍNH SÁCH DÒNG TIỀN (BAIT / HOOK)</h3>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                        <p style="margin: 0;"><strong>🎯 Vai trò cốt lõi:</strong> Mồi câu (Bait) thu hút trực tiếp những nhà thầu đang có nhu cầu thực tế và khát vốn.</p>
                        <p style="margin: 0;"><strong>📊 Tỷ trọng & Định dạng:</strong> Chiếm 40% nội dung. Thể hiện qua Infographic Bảng Giá, Form Đăng Ký, Chatbot PDF.</p>
                    </div>
                    <h4 style="color: var(--accent-orange); margin-bottom: 5px;">🔥 Nội dung triển khai chi tiết:</h4>
                    <ul style="padding-left: 20px; margin-top: 5px;">
                        <li style="margin-bottom: 8px;"><strong>Cập nhật Bảng Giá:</strong> Cập nhật bảng giá thép định kỳ (Nhấn mạnh giá sát xưởng nhà máy).</li>
                        <li style="margin-bottom: 8px;"><strong>Chính sách Chiết khấu:</strong> Các gói ưu đãi "Chiết khấu vỡ trần" cho các đơn hàng lớn (> 100 tấn).</li>
                        <li style="margin-bottom: 0;"><strong>Gỡ rối Dòng tiền:</strong> Truyền thông "Đặc quyền công nợ" - Phân tích bài toán gối đầu vốn giúp nhà thầu không bị nghẽn dòng tiền thi công.</li>
                    </ul>
                </div>

                <div class="card" style="border-left: 4px solid var(--accent-orange);">
                    <h3 style="color: var(--primary-navy); font-size: 20px;">2. PILLAR 2: NĂNG LỰC CẤP HÀNG & LOGISTICS (TRUST)</h3>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                        <p style="margin: 0;"><strong>🎯 Vai trò cốt lõi:</strong> Xây dựng niềm tin (Trust) về một "Tổng kho" quy mô khổng lồ, xóa tan nỗi lo đứt gãy tiến độ.</p>
                        <p style="margin: 0;"><strong>📊 Tỷ trọng & Định dạng:</strong> Chiếm 35% nội dung. Thể hiện qua Video ngắn (Reels/Shorts/TikTok), Hình ảnh thực tế.</p>
                    </div>
                    <h4 style="color: var(--accent-orange); margin-bottom: 5px;">🔥 Nội dung triển khai chi tiết:</h4>
                    <ul style="padding-left: 20px; margin-top: 5px;">
                        <li style="margin-bottom: 8px;"><strong>Video Thực chiến hiện trường:</strong> Cảnh đoàn xe siêu trường siêu trọng bốc xếp hàng xuyên màn đêm tại bãi Nhật Tiến.</li>
                        <li style="margin-bottom: 8px;"><strong>Cam kết Tiến độ:</strong> Chạy thông điệp "Sáng gọi - Trưa có mặt - Chiều đổ móng". Kèm chính sách đền bù hợp đồng nếu giao chậm.</li>
                        <li style="margin-bottom: 0;"><strong>Review Kho bãi:</strong> Livestream hoặc Video cận cảnh quy mô kho bãi chứa hàng ngàn tấn thép.</li>
                    </ul>
                </div>

                <div class="card" style="border-left: 4px solid var(--accent-orange);">
                    <h3 style="color: var(--primary-navy); font-size: 20px;">3. PILLAR 3: EDUCATE SẢN PHẨM VAS (VALUE)</h3>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                        <p style="margin: 0;"><strong>🎯 Vai trò cốt lõi:</strong> Phá băng thói quen dùng thép truyền thống. Nâng tầm VAS thành "Thép Xanh chuẩn Quốc gia".</p>
                        <p style="margin: 0;"><strong>📊 Tỷ trọng & Định dạng:</strong> Chiếm 25% nội dung. Thể hiện qua Video chuyên gia, Bài viết phân tích sâu, Minigame.</p>
                    </div>
                    <h4 style="color: var(--accent-orange); margin-bottom: 5px;">🔥 Nội dung triển khai chi tiết:</h4>
                    <ul style="padding-left: 20px; margin-top: 5px;">
                        <li style="margin-bottom: 8px;"><strong>Giải Ngố Vật Liệu:</strong> Chuỗi Video thực tế cầm tận tay so sánh độ uốn, độ dẻo, khả năng chịu lực của VAS so với các loại thép khác.</li>
                        <li style="margin-bottom: 8px;"><strong>Dùng Thử Trực Tiếp:</strong> Chương trình Minigame "Dùng Thử VAS": Tặng quà trải nghiệm/Mẫu thử cắt tại công trình (Geo-targeting KCN).</li>
                        <li style="margin-bottom: 0;"><strong>Bảo chứng Dự án lớn:</strong> Phô diễn các công trình biểu tượng (Bà Nà Hills, Cao tốc Bắc Nam) đang sử dụng thép VAS làm Testimonial.</li>
                    </ul>
                </div>

            </div>"""

html = replace_section(html, "pillars", detailed_pillars)

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)

print("Pillars updated successfully!")
