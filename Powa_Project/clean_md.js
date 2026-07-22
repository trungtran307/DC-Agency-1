const fs = require('fs');
const filePath = 'G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Danh_Sach_Chi_Tiet.md';
let lines = fs.readFileSync(filePath, 'utf8').split('\n');
// Keep only up to line 51 (index 51, since 1-based line 52 is empty)
lines = lines.slice(0, 51);
fs.writeFileSync(filePath, lines.join('\n') + '\n', 'utf8');
console.log('Cleaned up lines 52 onwards');
