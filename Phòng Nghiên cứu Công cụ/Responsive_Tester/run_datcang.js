import { runTests } from './runner.js';
import { exec } from 'child_process';
import path from 'path';

const targetUrl = 'G:\\Antigravity\\Agent 6.0 By Duy Linh\\Phòng Thiết kế Website\\Website Đất Cảng Agency\\index.html';
const devices = [
    'Mobile_iPhone_14', 'Mobile_Pixel_7', 'Mobile_Galaxy_S22',
    'Tablet_iPad_Pro_11', 'Tablet_Galaxy_Tab_S4', 'Tablet_iPad_Mini',
    'Desktop_1366x768_Edge', 'Desktop_1920x1080_Chrome', 'Desktop_2560x1440_Safari'
];

async function main() {
    console.log('Bắt đầu kiểm tra trang web...');
    await runTests(targetUrl, devices, false); // false để hiển thị browser trực quan
    console.log('Đã chạy xong Playwright.');
    exec('node generate_report.js', (err) => {
        if (err) console.error(err);
        else console.log('SUCCESS');
    });
}

main();
