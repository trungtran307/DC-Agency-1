import re

html_path = r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Website Up Github Phan 2\index.html'

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

# Thay thế khối #master
master_html = """        <div id="master" class="section-container">
            <h1 class="section-title">8. Bản Đề Xuất Chiến Lược Performance Ads & Branding VAS (Master Proposal)</h1>
            <p>Bản phác thảo chiến lược tổng thể đập tan rào cản nhận diện, dùng Performance Marketing để lấy số trực tiếp từ Nhà Thầu và Chủ Đầu Tư.</p>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">I. Lỗ Hổng Đối Thủ & Nỗi Đau Khách Hàng</h2>
            <div class="card-grid">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Lỗ hổng kênh Digital của Đối thủ</h3>
                    <p><strong>Thực trạng:</strong> 3 ông lớn (Thép Miền Bắc NOSCO, Việt Hàn, 190) làm Facebook 'cho có'. Tần suất đăng bài thấp, không chạy Ads thu Lead, nội dung khoe mẽ kho bãi khô khan.</p>
                    <p><strong>Hành động:</strong> Tuần 1 chạy Ads phễu Video kho bãi Nhật Tiến (bán kính 50km). Tuần 2 trích xuất tệp >15s chạy Ads Remarketing bám đuổi tặng báo giá.</p>
                </div>
                <div class="card" style="border-left: 4px solid var(--accent-orange);">
                    <h3 style="color: var(--primary-navy);">2. Nỗi đau của Nhà Thầu B2B</h3>
                    <p><strong>Giá cả & Tiến độ:</strong> Sợ nhất giá mập mờ, đứt gãy tiến độ cấp hàng làm chậm tiến độ thi công.</p>
                    <p><strong>Dòng tiền:</strong> Ngành xây dựng luôn khát vốn, cần chính sách công nợ linh hoạt.</p>
                    <p><strong>Hành động:</strong> Xây dựng Chatbot báo giá tự động, quay Video xe tải bốc hàng đêm, chạy Form thu Lead "Công nợ gối đầu".</p>
                </div>
            </div>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 40px;">II. Chiến Lược Bao Vây Phễu Vệ Tinh (Funnel Architecture)</h2>
            <div class="card-grid" style="grid-template-columns: 1fr;">
                <div class="card" style="background-color: var(--primary-navy); color: white;">
                    <h3 style="color: var(--accent-orange); font-size: 20px;">Tuyên Ngôn Chiến Lược</h3>
                    <p class="highlight" style="font-size: 20px; margin: 15px 0; text-align: center; color: white;">"Nhật Tiến bán giải pháp gỡ rối dòng tiền & tiến độ, không chỉ bán thép."</p>
                    <p style="text-align: center; font-size: 16px; color: #E0E0E0;">Dùng danh tính "Tổng kho / Nhà máy" thay vì Đại lý để khách tự nguyện xin báo giá.</p>
                </div>
            </div>
            
            <div class="card-grid" style="margin-top: 20px;">
                <div class="card">
                    <h3 style="color: var(--primary-navy);">1. Mạng lưới Fanpage Vệ tinh</h3>
                    <ul style="padding-left: 20px;">
                        <li><strong>Tạo 3 Page Ẩn danh:</strong> Tổng kho Thép Xây Dựng Miền Bắc, Thép Xây Dựng Giá Tốt, Nhà Máy Thép VAS Hải Phòng.</li>
                        <li><strong>A/B Testing Content:</strong> Chạy Ads đồng loạt trên 3 page bằng 3 mồi câu khác nhau (Báo giá, Công nợ, Chất lượng VAS).</li>
                    </ul>
                </div>
                <div class="card">
                    <h3 style="color: var(--primary-navy);">2. Quy về 1 mối Telesales</h3>
                    <ul style="padding-left: 20px;">
                        <li>Tích hợp cả 3 page vào phần mềm Pancake/Pancake V2.</li>
                        <li>Quy tắc gọi nóng: Bốc máy chốt lịch hẹn trực tiếp trong vòng 15 phút từ lúc khách để lại SĐT.</li>
                    </ul>
                </div>
            </div>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 40px;">III. Ngân Sách & Đo Lường (KPI)</h2>
            <table>
                <tr>
                    <th width="33%">Phân bổ Ngân sách (20-40M)</th>
                    <th width="33%">Tối ưu & Scale up</th>
                    <th width="33%">KPI Đo lường Thực tế</th>
                </tr>
                <tr>
                    <td>
                        <strong>50% Performance Ads:</strong> Chạy thu Lead/Tin nhắn.<br><br>
                        <strong>25% Branding Ads:</strong> Chạy phủ sóng Video Views (VAS).<br><br>
                        <strong>25% Production:</strong> Quay dựng video thực tế tại kho.
                    </td>
                    <td>
                        <strong>A/B Testing:</strong> Tắt các mẫu Ads giá đắt sau 3 ngày.<br><br>
                        <strong>Dồn tiền (Scale up):</strong> Vít ngân sách thẳng vào chiến dịch ra số rẻ nhất, chất lượng nhất.
                    </td>
                    <td>
                        <strong>Cost Per Message (CPM):</strong> < 50.000đ/Tin nhắn.<br><br>
                        <strong>Cost Per Qualified Lead (CPL):</strong> < 200.000đ/SĐT nhà thầu.
                    </td>
                </tr>
            </table>
        </div>"""

# Thay thế khối #action
action_html = """        <div id="action" class="section-container">
            <h1 class="section-title">9. Action Plan 3 Tháng (Chi tiết Triển khai)</h1>
            <p>Lộ trình thực chiến từ lúc "Phá Băng" tâm lý thị trường đến lúc "Bùng Nổ" số lượng Lead B2B.</p>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">THÁNG 1: "PHÁ BĂNG" & XÂY DỰNG MẠNG LƯỚI BẮT LEAD</h2>
            <div class="card" style="margin-bottom: 20px;">
                <p><strong>Mục tiêu cốt lõi:</strong> Thiết lập hạ tầng kỹ thuật số hoàn chỉnh, khởi động chiến dịch mồi thu thập data.</p>
                <ul style="padding-left: 20px;">
                    <li><strong>Tuần 1-2 (Setup Hạ Tầng):</strong> Khởi tạo 3 Fanpage vệ tinh ẩn danh. Cài đặt Chatbot tự động báo giá. Quay dựng Video thực tế bốc xếp hàng ban đêm.</li>
                    <li><strong>Tuần 3-4 (Chạy Ads 'Nhử Mồi'):</strong> Chạy Video Views phủ sóng bán kính 50km (Hải Phòng, Hải Dương, Thái Bình, Nam Định). Chạy Performance Ads đợt 1 với mồi câu Bảng giá thép.</li>
                </ul>
                <p style="color: var(--accent-orange); font-weight: bold;">KPI Tháng 1: Đạt 100,000 Reach. Thu thập tệp Custom Audience (Xem video > 15s). CPM test duy trì < 100.000đ/tin.</p>
            </div>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">THÁNG 2: "TĂNG TỐC" - VÍT NGÂN SÁCH RA SỐ</h2>
            <div class="card" style="margin-bottom: 20px;">
                <p><strong>Mục tiêu cốt lõi:</strong> Dồn ngân sách vào các chiến dịch Performance Ads hiệu quả nhất. Đẩy mạnh thu Lead (SĐT) nhà thầu.</p>
                <ul style="padding-left: 20px;">
                    <li><strong>Tuần 1-2 (Remarketing):</strong> Dùng tệp Data Tháng 1 chạy quảng cáo bám đuổi với mồi câu "Chính sách công nợ gối đầu linh hoạt". Kích hoạt quy tắc Telesales gọi nóng 15 phút.</li>
                    <li><strong>Tuần 3-4 (Đánh chiếm cục bộ):</strong> Cắm Geo-targeting Ads Minigame "Dùng thử VAS" tại Thái Bình, Nam Định, Hải Dương. Dồn ngân sách (Scale up) vào chiến dịch rẻ.</li>
                </ul>
                <p style="color: var(--accent-orange); font-weight: bold;">KPI Tháng 2: Thu về ~ 100 Lead (SĐT nhà thầu tiềm năng). Tỉ lệ chuyển đổi ra SĐT kỳ vọng: 20%.</p>
            </div>

            <h2 style="color: var(--secondary-navy); border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">THÁNG 3: "BÙNG NỔ" - TỐI ƯU CPL & MỞ RỘNG</h2>
            <div class="card" style="margin-bottom: 20px;">
                <p><strong>Mục tiêu cốt lõi:</strong> Lọc tệp khách hàng trung thành, chốt Hợp đồng và phủ sóng VAS tối đa.</p>
                <ul style="padding-left: 20px;">
                    <li><strong>Tuần 1-2 (Lọc tệp & Mở rộng):</strong> Tải tệp "Khách đã ký hợp đồng" lên Facebook để chạy thuật toán Lookalike Audience (Khách hàng tương tự).</li>
                    <li><strong>Tuần 3-4 (Chốt chặng):</strong> Đẩy mạnh 25% ngân sách Branding cho series "Thép Xanh & Tiêu chuẩn Quốc gia". Tổ chức "Ưu đãi chiết khấu kép" chốt Quý.</li>
                </ul>
                <p style="color: var(--accent-orange); font-weight: bold;">KPI Tháng 3: Giảm mức Cost per Lead (CPL) xuống dưới 150.000đ/SĐT.</p>
            </div>
        </div>"""

# Dùng regex để thay thế div #master và #action
new_html = re.sub(r'<div id="master" class="section-container">.*?</div>\s*<div id="action"', master_html + '\n\n' + '        <div id="action"', html, flags=re.DOTALL)
new_html = re.sub(r'<div id="action" class="section-container">.*?</div>\s*<div id="team"', action_html + '\n\n' + '        <div id="team"', new_html, flags=re.DOTALL)

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(new_html)

print("Updated HTML successfully!")
