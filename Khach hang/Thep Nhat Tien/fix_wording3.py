import os

files = [
    r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\PhanTich_DoiThu_NPP_KenhOnline.md',
    r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Website Up Github Phan 2\index.html'
]

for file_path in files:
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # 1. Ống Thép Việt Hàn (Opportunity gap)
        # Original: Né thế mạnh ống hộp của họ, tập trung đánh mạnh vào Thép Xây Dựng (Thép thanh vằn làm móng). Dùng Facebook Ads bám đuổi hớt tay trên tệp Chủ đầu tư.
        content = content.replace(
            "Né thế mạnh ống hộp của họ, tập trung đánh mạnh vào Thép Xây Dựng (Thép thanh vằn làm móng).",
            "Tập trung đánh mạnh vào Thép Xây Dựng."
        )
        content = content.replace(
            "Đồng thời dùng Facebook Ads bám đuổi để hớt tay trên tập khách hàng Chủ đầu tư.",
            "Đồng thời dùng Facebook Ads bám đuổi tiếp cận sớm với tệp Chủ đầu tư."
        )
        content = content.replace(
            "Dùng Facebook Ads bám đuổi hớt tay trên tệp Chủ đầu tư.",
            "Dùng Facebook Ads bám đuổi tiếp cận sớm với tệp Chủ đầu tư."
        )

        # 2. Ống Thép 190 (Opportunity gap)
        # Original: Đối thủ là nhà máy nên chính sách bán hàng cứng nhắc
        content = content.replace(
            "Đối thủ là nhà máy nên chính sách bán hàng cứng nhắc",
            "Đối thủ có cơ chế, chính sách bán hàng cứng nhắc"
        )
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)

print('Xong wording 3!')
