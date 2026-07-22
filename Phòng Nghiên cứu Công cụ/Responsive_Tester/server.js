import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { runTests, setCancelled } from './runner.js';
import { exec } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/screenshots', express.static(path.join(__dirname, 'screenshots')));

app.post('/api/run', async (req, res) => {
    try {
        const { targetUrl, devices, isHeadless } = req.body;
        if (!targetUrl || !devices || devices.length === 0) {
            return res.status(400).json({ success: false, error: 'Thiếu URL hoặc thiết bị.' });
        }

        // Run tests
        await runTests(targetUrl, devices, isHeadless);
        
        // Run generate report
        exec('node generate_report.js', (error, stdout, stderr) => {
            if (error) {
                console.error(`Lỗi tạo báo cáo: ${error.message}`);
            }
        });

        res.json({ success: true, message: 'Kiểm tra hoàn tất.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
});

app.post('/api/cancel', (req, res) => {
    setCancelled(true);
    res.json({ success: true, message: 'Đã phát tín hiệu hủy tiến trình.' });
});

app.post('/api/shutdown', (req, res) => {
    setCancelled(true);
    res.json({ success: true, message: 'Đang tắt hệ thống...' });
    setTimeout(() => {
        process.exit(0);
    }, 1000);
});

app.get('/api/report', (req, res) => {
    const reportPath = path.join(__dirname, 'report.html');
    if (fs.existsSync(reportPath)) {
        res.sendFile(reportPath);
    } else {
        res.status(404).send('Báo cáo chưa được tạo.');
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server đã khởi động tại: http://localhost:${PORT}`);
});
