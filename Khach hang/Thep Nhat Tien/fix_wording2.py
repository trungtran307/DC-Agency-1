import os

files = [
    r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\PhanTich_DoiThu_NPP_KenhOnline.md',
    r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Website Up Github Phan 2\index.html'
]

for file_path in files:
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Replace variations
        content = content.replace('nên cả 3 "ông lớn" bên dưới đều', 'nên cả 3 đối thủ bên dưới đều')
        content = content.replace('nên cả 3 \\"ông lớn\\" bên dưới đều', 'nên cả 3 đối thủ bên dưới đều')
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)

print('Xong wording 2!')
