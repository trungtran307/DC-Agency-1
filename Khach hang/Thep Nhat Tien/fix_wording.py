import os

files = [
    r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Master_Proposal_DeBai2.md',
    r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\AppsScript_MasterProposal_DeBai2.js',
    r'G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Website Up Github Phan 2\index.html'
]

for file_path in files:
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Try different variations
    content = content.replace('Cả 3 ông lớn làm Facebook "cho có"', 'Cả 3 đối thủ có làm Facebook "cho có"')
    content = content.replace("Cả 3 ông lớn làm Facebook \"cho có\"", "Cả 3 đối thủ có làm Facebook \"cho có\"")
    content = content.replace('Cả 3 ông lớn làm Facebook \'cho có\'', 'Cả 3 đối thủ có làm Facebook \'cho có\'')
    content = content.replace("Cả 3 ông lớn làm Facebook 'cho có'", "Cả 3 đối thủ có làm Facebook 'cho có'")
    content = content.replace('Cả 3 ông lớn (Thép Miền Bắc NOSCO, Việt Hàn, 190) đều làm Facebook "cho có"', 'Cả 3 đối thủ có làm Facebook "cho có"')
    
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

print('Xong!')
