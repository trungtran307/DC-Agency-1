import { chromium, webkit, devices } from 'playwright';
import fs from 'fs';
import path from 'path';

// Parse command line arguments for the URL
const args = process.argv.slice(2);
const targetUrl = args[0] || 'https://datcanggroup.vn';

console.log(`Bắt đầu tiến trình kiểm tra tương thích cho URL: ${targetUrl}`);

// Define output directory
const outDir = path.join(process.cwd(), 'screenshots');
if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

// Define environments to test
const configs = [
    // Mobile
    { name: 'Mobile_iPhone_14', browserType: webkit, device: devices['iPhone 14'] },
    { name: 'Mobile_Pixel_7', browserType: chromium, device: devices['Pixel 7'] },
    { name: 'Mobile_Galaxy_S22', browserType: chromium, device: devices['Galaxy S9+'] }, // fallback if S22 not in preset

    // Tablet
    { name: 'Tablet_iPad_Pro_11', browserType: webkit, device: devices['iPad Pro 11'] },
    { name: 'Tablet_Galaxy_Tab_S4', browserType: chromium, device: devices['Galaxy Tab S4'] },
    { name: 'Tablet_iPad_Mini', browserType: webkit, device: devices['iPad Mini'] },

    // Desktop
    { name: 'Desktop_1366x768_Edge', browserType: chromium, launchOptions: { channel: 'msedge' }, viewport: { width: 1366, height: 768 } },
    { name: 'Desktop_1920x1080_Chrome', browserType: chromium, viewport: { width: 1920, height: 1080 } },
    { name: 'Desktop_2560x1440_Safari', browserType: webkit, viewport: { width: 2560, height: 1440 } }
];

async function runTests() {
    for (const config of configs) {
        console.log(`[TESTING] Môi trường: ${config.name}...`);
        try {
            const launchOptions = config.launchOptions || {};
            launchOptions.headless = false; // Mở trình duyệt lên để xem trực quan
            const browser = await config.browserType.launch(launchOptions);
            
            // Setup context with device emulation if present, otherwise just viewport
            const contextOptions = config.device ? { ...config.device } : { viewport: config.viewport };
            // Ignore HTTPS errors for testing locally or staging
            contextOptions.ignoreHTTPSErrors = true;

            const context = await browser.newContext(contextOptions);
            const page = await context.newPage();

            await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 60000 });
            
            // Scroll down and up to trigger lazy loading and animations
            await page.evaluate(async () => {
                await new Promise((resolve) => {
                    let totalHeight = 0;
                    const distance = 500;
                    const timer = setInterval(() => {
                        const scrollHeight = document.body.scrollHeight;
                        window.scrollBy(0, distance);
                        totalHeight += distance;

                        if (totalHeight >= scrollHeight) {
                            clearInterval(timer);
                            window.scrollTo(0, 0); // Scroll back to top
                            setTimeout(resolve, 1000); // Wait for animations
                        }
                    }, 200);
                });
            });

            // Take full page screenshot
            const screenshotPath = path.join(outDir, `${config.name}.png`);
            await page.screenshot({ path: screenshotPath, fullPage: true });
            
            console.log(`✅ Đã chụp: ${screenshotPath}`);

            await browser.close();
        } catch (error) {
            console.error(`❌ Lỗi khi test môi trường ${config.name}: ${error.message}`);
        }
    }
    console.log('🎉 Đã hoàn tất quá trình kiểm tra tương thích!');
}

runTests();
