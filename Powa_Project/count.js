const fs = require('fs');
const content = fs.readFileSync('g:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Danh_Sach_Chi_Tiet.md', 'utf8');

const lines = content.split('\n');
let mapsCount = 0;
let fbCount = 0;

for (let line of lines) {
    if (line.includes('- **Google Maps:**') && line.match(/Chưa có|Không có|không tìm thấy/i)) {
        mapsCount++;
    }
    if (line.match(/- \*\*(Fanpage|Facebook|Fanpage\/Facebook):\*\*/) && line.match(/Chưa có|Không có|không tìm thấy/i)) {
        fbCount++;
    }
}

console.log('Maps:', mapsCount);
console.log('FB:', fbCount);
