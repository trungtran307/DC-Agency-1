import fs from 'fs';
import path from 'path';

const outDir = path.join(process.cwd(), 'screenshots');
const reportFile = path.join(process.cwd(), 'report.html');

if (!fs.existsSync(outDir)) {
    console.log('Thư mục screenshots chưa tồn tại. Hãy chạy test_runner.js trước.');
    process.exit(1);
}

const files = fs.readdirSync(outDir).filter(f => f.endsWith('.png'));

if (files.length === 0) {
    console.log('Không tìm thấy ảnh chụp nào trong thư mục screenshots.');
    process.exit(1);
}

// Group files by category
const categories = {
    Mobile: files.filter(f => f.startsWith('Mobile_')),
    Tablet: files.filter(f => f.startsWith('Tablet_')),
    Desktop: files.filter(f => f.startsWith('Desktop_'))
};

let htmlContent = `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Báo Cáo Tương Thích Giao Diện</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f5f7fa; margin: 0; padding: 20px; color: #333; }
        h1 { text-align: center; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px; margin-bottom: 30px; }
        h2 { color: #2980b9; margin-top: 40px; border-left: 5px solid #2980b9; padding-left: 10px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; }
        .card { background: white; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); overflow: hidden; display: flex; flex-direction: column; }
        .card-header { background: #34495e; color: white; padding: 12px 15px; font-weight: bold; text-align: center; font-size: 1.1em; word-break: break-all; }
        .card-body { padding: 15px; text-align: center; background: #ecf0f1; flex-grow: 1; }
        .card img { max-width: 100%; height: auto; border: 1px solid #ddd; box-shadow: 0 0 5px rgba(0,0,0,0.1); transition: transform 0.3s; cursor: zoom-in; }
        .card img:hover { transform: scale(1.02); }
    </style>
</head>
<body>
    <h1>Báo Cáo Kiểm Tra Responsive & Cross-Browser</h1>
    <p style="text-align: center; color: #7f8c8d;">Báo cáo được tạo tự động lúc: ${new Date().toLocaleString('vi-VN')}</p>
`;

for (const [catName, catFiles] of Object.entries(categories)) {
    if (catFiles.length > 0) {
        htmlContent += `    <h2>Giao diện trên ${catName}</h2>\n    <div class="grid">\n`;
        for (const file of catFiles) {
            const displayName = file.replace('.png', '').replace(/_/g, ' ');
            htmlContent += `
        <div class="card">
            <div class="card-header">${displayName}</div>
            <div class="card-body">
                <a href="screenshots/${file}" target="_blank">
                    <img src="screenshots/${file}" alt="${displayName}" loading="lazy">
                </a>
                <p style="font-size: 0.85em; color: #7f8c8d; margin-top: 10px;">Click vào ảnh để xem chi tiết</p>
            </div>
        </div>\n`;
        }
        htmlContent += `    </div>\n`;
    }
}

htmlContent += `
</body>
</html>`;

fs.writeFileSync(reportFile, htmlContent, 'utf8');
console.log(`✅ Đã xuất báo cáo tại: ${reportFile}`);
