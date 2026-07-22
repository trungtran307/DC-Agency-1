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
    
    idx_end = html_str.find('<div id="', idx_start + len(start_tag))
    if idx_end == -1:
        idx_end = html_str.find('</div>\n    </div>\n\n    <script>', idx_start)
        if idx_end == -1:
            idx_end = html_str.find('<script>', idx_start) - 20
        
    return html_str[:idx_start] + start_tag + "\n" + new_content + "\n        </div>\n\n        " + html_str[idx_end:]

action_content = """            <h1 class="section-title">8. Action Plan 3 Tháng (Chi tiết Triển khai)</h1>
            <p>Lộ trình thực chiến từ lúc "Phá Băng" tâm lý thị trường đến lúc "Bùng Nổ" số lượng Lead B2B.</p>

            <div class="card" style="margin-bottom: 25px; border-left: 4px solid var(--accent-orange);">
                <h3 style="color: var(--primary-navy); font-size: 20px;">🔥 THÁNG 1: "PHÁ BĂNG" & XÂY DỰNG MẠNG LƯỚI BẮT LEAD</h3>
                <p><strong>Mục tiêu:</strong> Thiết lập hạ tầng kỹ thuật số hoàn chỉnh, khởi động chiến dịch mồi và thu thập data tệp khách hàng lõi.</p>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 15px;">
                    <div>
                        <h4 style="color: #d32f2f; margin-bottom: 5px;">Tuần 1-2: Setup Hạ Tầng Digital</h4>
                        <ul style="padding-left: 20px; margin-top: 0;">
                            <li>Khởi tạo và tối ưu 3 Fanpage vệ tinh ẩn danh.</li>
                            <li>Kết nối toàn bộ 3 page vào phần mềm Pancake, thiết lập Chatbot tự động báo giá.</li>
                            <li>Quay dựng Video thực tế tại kho bãi Nhật Tiến (xe siêu trường bốc xếp đêm).</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style="color: #d32f2f; margin-bottom: 5px;">Tuần 3-4: Chạy Ads "Nhử mồi"</h4>
                        <ul style="padding-left: 20px; margin-top: 0;">
                            <li>Chạy Video Views phủ sóng bán kính 50km (Hải Phòng, Hải Dương, Nam Định, Thái Bình).</li>
                            <li>Khởi động Performance Ads đợt 1 (Mồi câu: Bảng giá thép). A/B Testing Hình ảnh vs Video.</li>
                        </ul>
                    </div>
                </div>
                <div style="background-color: #fff3cd; padding: 10px; margin-top: 15px; border-radius: 5px;">
                    <p style="margin: 0; color: #856404;"><strong>🎯 KPI Tháng 1:</strong> Đạt 100,000 Reach. Thu thập tệp Custom Audience (Xem video > 15s). CPL test duy trì dưới 100.000đ/tin nhắn.</p>
                </div>
            </div>

            <div class="card" style="margin-bottom: 25px; border-left: 4px solid var(--accent-orange);">
                <h3 style="color: var(--primary-navy); font-size: 20px;">🔥 THÁNG 2: "TĂNG TỐC" - VÍT NGÂN SÁCH RA SỐ</h3>
                <p><strong>Mục tiêu:</strong> Dồn ngân sách vào các chiến dịch Performance Ads hiệu quả nhất. Đẩy mạnh thu Lead (SĐT) nhà thầu.</p>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 15px;">
                    <div>
                        <h4 style="color: #d32f2f; margin-bottom: 5px;">Tuần 1-2: Remarketing & Bám Đuổi</h4>
                        <ul style="padding-left: 20px; margin-top: 0;">
                            <li>Dùng tệp Data Tháng 1 chạy Quảng Cáo Bám Đuổi. Mồi câu: "Công nợ gối đầu linh hoạt".</li>
                            <li>Telesales hoạt động hết công suất: "Gọi chốt hẹn trực tiếp trong 15 phút".</li>
                            <li>Thiết kế Infographic Báo giá hàng tuần để chạy Ads.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style="color: #d32f2f; margin-bottom: 5px;">Tuần 3-4: Đánh chiếm thị trường cục bộ</h4>
                        <ul style="padding-left: 20px; margin-top: 0;">
                            <li>Cắm Geo-targeting Ads Minigame "Dùng thử VAS" tại Thái Bình, Nam Định, Hải Dương.</li>
                            <li>Tắt các chiến dịch đắt đỏ. Dồn tiền (Scale up) vào chiến dịch ra Lead rẻ nhất.</li>
                        </ul>
                    </div>
                </div>
                <div style="background-color: #fff3cd; padding: 10px; margin-top: 15px; border-radius: 5px;">
                    <p style="margin: 0; color: #856404;"><strong>🎯 KPI Tháng 2:</strong> Thu về ~ 100 Lead (SĐT nhà thầu tiềm năng). Tỉ lệ chuyển đổi ra SĐT kỳ vọng: 20%.</p>
                </div>
            </div>

            <div class="card" style="margin-bottom: 25px; border-left: 4px solid var(--accent-orange);">
                <h3 style="color: var(--primary-navy); font-size: 20px;">🔥 THÁNG 3: "BÙNG NỔ" - TỐI ƯU CPL & MỞ RỘNG</h3>
                <p><strong>Mục tiêu:</strong> Đánh giá hiệu quả, lọc tệp khách hàng trung thành, và phủ sóng thương hiệu VAS tối đa.</p>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 15px;">
                    <div>
                        <h4 style="color: #d32f2f; margin-bottom: 5px;">Tuần 1-2: Lọc Tệp & Tối Ưu Chuyển Đổi</h4>
                        <ul style="padding-left: 20px; margin-top: 0;">
                            <li>Phân tích tỷ lệ chuyển đổi từ Lead sang Hợp Đồng cùng team Sale Nhật Tiến.</li>
                            <li>Dùng tệp "Khách đã ký Hợp Đồng" để chạy Lookalike Audience (Mở rộng tệp đối tượng tương tự).</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style="color: #d32f2f; margin-bottom: 5px;">Tuần 3-4: Đẩy mạnh Branding VAS</h4>
                        <ul style="padding-left: 20px; margin-top: 0;">
                            <li>Phát hành series Video "Thép Xanh & Tiêu chuẩn Quốc Gia" (chiếm 25% ngân sách).</li>
                            <li>Tổ chức "Ưu đãi chiết khấu kép" chốt Quý.</li>
                        </ul>
                    </div>
                </div>
                <div style="background-color: #fff3cd; padding: 10px; margin-top: 15px; border-radius: 5px;">
                    <p style="margin: 0; color: #856404;"><strong>🎯 KPI Tháng 3:</strong> Giảm Cost per Lead (CPL) xuống dưới 150.000đ/SĐT.</p>
                </div>
            </div>"""

budget_content = """            <h1 class="section-title">10. Ngân Sách Dự Kiến (Đề Bài 2)</h1>
            <p>Dự toán ngân sách tập trung vào Tối ưu Chuyển đổi (Performance) và Sản xuất Video ngắn thực chiến. Bảng dưới đây không bao gồm phí Thiết kế Nhận diện (Setup 1 lần).</p>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">I. Bảng Chi Phí Cố Định & Biến Đổi Theo Tháng</h2>
            <div class="card-grid" style="grid-template-columns: 1fr 1fr;">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Chi Phí Cố Định (Fixed Cost)</h3>
                    <ul style="padding-left: 20px;">
                        <li style="margin-bottom: 10px;"><strong>Quản trị Fanpage Vệ Tinh (9.5tr):</strong> Quản trị 3 page ẩn danh, lên bài đều đặn, setup Chatbot báo giá 24/7.</li>
                        <li><strong>Sản xuất Video Thực Chiến (12.5tr):</strong> Quay dựng tại kho bãi hiện trường, edit Video Ads/Reels.</li>
                    </ul>
                    <p style="font-size: 18px; color: #d32f2f; font-weight: bold; margin-top: 15px; text-align: center; border-top: 1px dashed #ccc; padding-top: 10px;">Tổng phí cố định: 22.000.000 VNĐ / tháng</p>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">2. Chi Phí Biến Đổi (Ngân sách Ads)</h3>
                    <ul style="padding-left: 20px;">
                        <li style="margin-bottom: 10px;"><strong>Ngân sách Ads An Toàn (10tr):</strong> Tập trung chạy túc tắc test tệp để gom Custom Audience.</li>
                        <li><strong>Ngân sách Ads Bùng Nổ (20tr):</strong> Dồn tiền vít số mạnh khi đã tìm ra Content Win (Mồi câu ngon).</li>
                    </ul>
                    <p style="font-size: 18px; color: #d32f2f; font-weight: bold; margin-top: 15px; text-align: center; border-top: 1px dashed #ccc; padding-top: 10px;">Ads: 10.000.000 - 20.000.000 VNĐ / tháng</p>
                </div>
            </div>
            
            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 40px;">II. Tổng Mức Đầu Tư Tài Chính (Cố định + Ads 1 Tháng)</h2>
            <div class="card-grid">
                <div class="card" style="background-color: #f8fafc; border: 2px solid #cbd5e1;">
                    <h3 style="color: var(--primary-navy); text-align: center;">Phương án Cơ Bản</h3>
                    <p style="font-size: 26px; color: var(--accent-orange); font-weight: bold; text-align: center; margin: 10px 0;">32.000.000 VNĐ</p>
                    <p style="text-align: center; color: #64748b;">(Gồm Phí duy trì 22tr + Ads cơ bản 10tr)</p>
                </div>
                <div class="card" style="background-color: #fff7ed; border: 2px solid var(--accent-orange);">
                    <h3 style="color: var(--primary-navy); text-align: center;">Phương án Bùng Nổ</h3>
                    <p style="font-size: 26px; color: #d32f2f; font-weight: bold; text-align: center; margin: 10px 0;">42.000.000 VNĐ</p>
                    <p style="text-align: center; color: #64748b;">(Gồm Phí duy trì 22tr + Ads bùng nổ 20tr)</p>
                </div>
            </div>
            <p style="font-style: italic; color: #666; font-size: 14px; text-align: right;">* Lưu ý: Không bao gồm phí mua công cụ, quà tặng minigame, ăn ở, đi lại liên tỉnh cho ekip quay.</p>
"""

html = replace_section(html, "action", action_content)
html = replace_section(html, "budget", budget_content)

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html)
print("Action and Budget updated successfully!")
