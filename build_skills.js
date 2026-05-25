const fs = require('fs');
const path = require('path');

/**
 * Biên dịch file .md sang file .js dạng Base64
 * @param {string} mdPath Đường dẫn file markdown nguồn
 * @param {string} jsPath Đường dẫn file javascript đích
 */
function compileFile(mdPath, jsPath) {
    try {
        const mdContent = fs.readFileSync(mdPath, 'utf8');
        // Mã hóa nội dung sang Base64
        const base64Content = Buffer.from(mdContent, 'utf8').toString('base64');
        
        // Tạo nội dung file JS xuất ra dạng ES Modules
        const jsContent = `export const content = "${base64Content}";\n`;
        
        fs.writeFileSync(jsPath, jsContent, 'utf8');
        console.log(`  ✔ Biên dịch thành công: ${path.basename(mdPath)} -> ${path.basename(jsPath)}`);
        return true;
    } catch (error) {
        console.error(`  ❌ Lỗi khi biên dịch ${path.basename(mdPath)}:`, error.message);
        return false;
    }
}

function buildAll() {
    console.log('====== BỘ BIÊN DỊCH TỰ ĐỘNG KỸ NĂNG AGENT 6.0 ======\n');
    const rootDir = __dirname;
    let totalCompiled = 0;

    // 1. Biên dịch các File System Instruction ở thư mục gốc
    const sysInstructions = [
        { md: 'System_Instruction.md', js: 'System_Instruction.js', name: 'System Instruction (Agent 6.0)' },
        { md: 'CEO_6.0_System_Instruction.md', js: 'CEO_6.0_System_Instruction.js', name: 'CEO 6.0 System Instruction' }
    ];

    for (const sys of sysInstructions) {
        const sysMd = path.join(rootDir, sys.md);
        const sysJs = path.join(rootDir, sys.js);
        if (fs.existsSync(sysMd)) {
            console.log(`🔄 Đang biên dịch ${sys.name}...`);
            if (compileFile(sysMd, sysJs)) {
                totalCompiled++;
            }
        } else {
            console.log(`⚠ Không tìm thấy file ${sys.md} ở thư mục gốc.`);
        }
    }

    console.log('\n🔄 Đang tìm kiếm các thư mục Kỹ năng (Skill *)...');
    
    // 2. Tìm các thư mục Skill *
    try {
        const items = fs.readdirSync(rootDir);
        
        for (const item of items) {
            const itemPath = path.join(rootDir, item);
            const stat = fs.statSync(itemPath);
            
            if (stat.isDirectory() && item.startsWith('Skill')) {
                console.log(`\n📂 Thư mục kỹ năng phát hiện: "${item}"`);
                
                const files = fs.readdirSync(itemPath);
                let skillCompiledCount = 0;
                
                for (const file of files) {
                    if (file.endsWith('.md')) {
                        const fileMdPath = path.join(itemPath, file);
                        const fileJsPath = path.join(itemPath, file.slice(0, -3) + '.js');
                        
                        if (compileFile(fileMdPath, fileJsPath)) {
                            skillCompiledCount++;
                            totalCompiled++;
                        }
                    }
                }
                
                if (skillCompiledCount === 0) {
                    console.log(`  ℹ Không tìm thấy file .md nào trong thư mục "${item}"`);
                }
            }
        }
    } catch (err) {
        console.error('❌ Đã xảy ra lỗi khi quét thư mục:', err.message);
    }

    console.log(`\n==================================================`);
    console.log(`🎉 HOÀN THÀNH: Đã biên dịch tổng cộng ${totalCompiled} file(s).`);
    console.log(`==================================================\n`);
}

// Thực thi biên dịch
buildAll();
