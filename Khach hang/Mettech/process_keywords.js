const fs = require('fs');
const path = require('path');

const dir = 'g:/Antigravity/Agent 6.0 By Duy Linh/Khach hang/Mettech/Key word';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.csv'));

const keywordMap = new Map();

for (const file of files) {
  const content = fs.readFileSync(path.join(dir, file), 'utf8');
  const lines = content.split(/\r?\n/);
  
  let isData = false;
  let keywordIdx = 0;
  let searchVolIdx = 2; // Usually 2

  for (const line of lines) {
    if (!line.trim()) continue;
    
    // Parse CSV line safely
    const row = [];
    let cur = '';
    let inQuotes = false;
    for (let i=0; i<line.length; i++) {
      if (line[i] === '"') {
        inQuotes = !inQuotes;
      } else if (line[i] === ',' && !inQuotes) {
        row.push(cur);
        cur = '';
      } else {
        cur += line[i];
      }
    }
    row.push(cur);
    
    if (row[0] === 'Keyword') {
      isData = true;
      keywordIdx = row.indexOf('Keyword');
      searchVolIdx = row.indexOf('Avg. monthly searches');
      continue;
    }
    
    if (isData && row.length > searchVolIdx) {
      const kw = row[keywordIdx].trim();
      if (!kw || kw.includes('Keyword')) continue;
      
      const volStr = row[searchVolIdx].replace(/[^0-9]/g, '');
      const vol = parseInt(volStr, 10) || 0;
      
      if (!keywordMap.has(kw) || keywordMap.get(kw) < vol) {
        keywordMap.set(kw, vol);
      }
    }
  }
}

const sortedKeywords = Array.from(keywordMap.entries()).sort((a, b) => b[1] - a[1]);

// Truncate to top 200 for MD and JS to avoid huge files, or keep all? The prompt said "lập 1 bảng keywword tổng hợp". I'll keep all but if it's too huge, it might crash Apps Script. Let's keep top 300 keywords.
const topKeywords = sortedKeywords.slice(0, 300);

let mdContent = '# Bảng Keyword SEO & Quảng Cáo Tổng Hợp Khách Hàng: Mettech\n\n';
mdContent += 'Tổng hợp và lọc trùng từ các đối thủ: Martech, Nồi Hơi Đông Anh, Divi Group.\n\n';
mdContent += '| STT | Từ khóa (Keyword) | Lượng tìm kiếm TB/tháng |\n';
mdContent += '|---|---|---|\n';
topKeywords.forEach((kv, idx) => {
  mdContent += '| ' + (idx+1) + ' | ' + kv[0] + ' | ' + kv[1] + ' |\n';
});

fs.writeFileSync('g:/Antigravity/Agent 6.0 By Duy Linh/Khach hang/Mettech/mettech_keyword_analysis.md', mdContent);

let jsContent = '/**\n * Apps Script: Danh sách Keyword tổng hợp cho Mettech\n */\n\n';
jsContent += 'function createMettechKeywordSheet() {\n';
jsContent += '  var ss = SpreadsheetApp.getActiveSpreadsheet();\n';
jsContent += '  var sheetName = "Bộ Keyword Mettech";\n';
jsContent += '  var sheet = ss.getSheetByName(sheetName);\n';
jsContent += '  if (!sheet) { sheet = ss.insertSheet(sheetName); } else { sheet.clear(); }\n\n';
jsContent += '  sheet.getRange("A1:C1").merge().setValue("BỘ TỪ KHÓA SEO/ADS TỔNG HỢP: METTECH")\n';
jsContent += '       .setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center")\n';
jsContent += '       .setBackground("#21618C").setFontColor("white");\n\n';

jsContent += '  var data = [\n    ["STT", "Từ khóa (Keyword)", "Search Volume (Lượt tìm kiếm/tháng)"],\n';
topKeywords.forEach((kv, idx) => {
  const safeKw = kv[0].replace(/"/g, '\\"');
  jsContent += '    [' + (idx+1) + ', "' + safeKw + '", ' + kv[1] + ']';
  if (idx < topKeywords.length - 1) jsContent += ',\n';
});
jsContent += '\n  ];\n\n';

jsContent += '  var range = sheet.getRange(2, 1, data.length, 3);\n';
jsContent += '  range.setValues(data);\n';
jsContent += '  sheet.getRange(2, 1, 1, 3).setFontWeight("bold").setBackground("#F2F3F5").setHorizontalAlignment("center");\n';
jsContent += '  sheet.setColumnWidth(1, 80);\n';
jsContent += '  sheet.setColumnWidth(2, 400);\n';
jsContent += '  sheet.setColumnWidth(3, 250);\n';
jsContent += '  sheet.getRange(1, 1, data.length + 1, 3).setBorder(true, true, true, true, true, true);\n';
jsContent += '  Browser.msgBox("Đã tạo sheet Bộ Keyword Mettech thành công!");\n';
jsContent += '}\n';

fs.writeFileSync('g:/Antigravity/Agent 6.0 By Duy Linh/Khach hang/Mettech/mettech_keyword_analysis_apps_script.js', jsContent);

console.log('Processed ' + keywordMap.size + ' total unique keywords. Wrote top 300.');
