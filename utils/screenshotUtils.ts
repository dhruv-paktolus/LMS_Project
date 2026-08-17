import { Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';

export async function captureScreenshot(
    page: Page,
    screenshotName: string
) {
    const screenshotDir = path.resolve('screenshots');

    if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, {
            recursive: true
        });
    }

    await page.screenshot({
        path: path.join(
            screenshotDir,
            `${screenshotName}.png`
        ),
        fullPage: true
    });

    console.log(
        `✓ Screenshot saved: screenshots/${screenshotName}.png`
    );
}