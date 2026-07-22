import { chromium, webkit, devices as playwrightDevices } from 'playwright';
import fs from 'fs';
import path from 'path';

// Define predefined configs mapping
const DEVICE_MAP = {
    'Mobile_iPhone_14': { browserType: webkit, device: playwrightDevices['iPhone 14'] },
    'Mobile_Pixel_7': { browserType: chromium, device: playwrightDevices['Pixel 7'] },
    'Mobile_Galaxy_S22': { browserType: chromium, device: playwrightDevices['Galaxy S9+'] },
    'Tablet_iPad_Pro_11': { browserType: webkit, device: playwrightDevices['iPad Pro 11'] },
    'Tablet_Galaxy_Tab_S4': { browserType: chromium, device: playwrightDevices['Galaxy Tab S4'] },
    'Tablet_iPad_Mini': { browserType: webkit, device: playwrightDevices['iPad Mini'] },
    'Desktop_1366x768_Edge': { browserType: chromium, launchOptions: { channel: 'msedge' }, viewport: { width: 1366, height: 768 } },
    'Desktop_1920x1080_Chrome': { browserType: chromium, viewport: { width: 1920, height: 1080 } },
    'Desktop_2560x1440_Safari': { browserType: webkit, viewport: { width: 2560, height: 1440 } }
};

export let activeBrowser = null;
export let isCancelled = false;

export function setCancelled(value) {
    isCancelled = value;
    if (value && activeBrowser) {
        try {
            activeBrowser.close();
        } catch (e) {}
    }
}

export async function runTests(targetUrl, selectedDeviceNames, isHeadless) {
    isCancelled = false;
    const outDir = path.join(process.cwd(), 'screenshots');
    
    // Xóa ảnh cũ
    if (fs.existsSync(outDir)) {
        fs.readdirSync(outDir).forEach(f => {
            try { fs.unlinkSync(path.join(outDir, f)); } catch(e){}
        });
    } else {
        fs.mkdirSync(outDir, { recursive: true });
    }

    let finalUrl = targetUrl;
    if (targetUrl.match(/^[a-zA-Z]:\\/)) { 
        finalUrl = 'file:///' + targetUrl.replace(/\\/g, '/');
    }

    for (const dName of selectedDeviceNames) {
        if (isCancelled) {
            console.log('Tiến trình đã bị hủy bởi người dùng.');
            break;
        }

        const config = DEVICE_MAP[dName];
        if (!config) continue;

        console.log(`[TESTING] Môi trường: ${dName}...`);
        try {
            const launchOptions = config.launchOptions || {};
            launchOptions.headless = isHeadless; 
            activeBrowser = await config.browserType.launch(launchOptions);
            
            const contextOptions = config.device ? { ...config.device } : { viewport: config.viewport };
            contextOptions.ignoreHTTPSErrors = true;

            const context = await activeBrowser.newContext(contextOptions);
            const page = await context.newPage();

            await page.goto(finalUrl, { waitUntil: 'networkidle', timeout: 60000 });
            
            if (isCancelled) break;

            await page.evaluate(async () => {
                await new Promise((resolve) => {
                    let totalHeight = 0;
                    const distance = 400;
                    const timer = setInterval(() => {
                        const scrollHeight = document.body.scrollHeight;
                        window.scrollBy(0, distance);
                        totalHeight += distance;

                        if (totalHeight >= scrollHeight) {
                            clearInterval(timer);
                            window.scrollTo(0, 0); 
                            setTimeout(resolve, 800); 
                        }
                    }, 150);
                });
            });

            if (!isCancelled) {
                const screenshotPath = path.join(outDir, `${dName}.png`);
                await page.screenshot({ path: screenshotPath, fullPage: true });
            }
            
            await activeBrowser.close();
            activeBrowser = null;
        } catch (error) {
            if (!isCancelled) console.error(`❌ Lỗi khi test môi trường ${dName}: ${error.message}`);
        }
    }
    activeBrowser = null;
}
