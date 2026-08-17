import { expect, Locator, Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';

export class BasePage {

    constructor(protected page: Page) {}

    async navigateTo(url: string = '/') {
        await this.page.goto(url);
    }

    async click(locator: Locator) {
        await locator.click();
    }

    async fill(locator: Locator, value: string) {
        await locator.fill(value);
    }

    async clear(locator: Locator) {
        await locator.clear();
    }

    async getText(locator: Locator): Promise<string> {
        return await locator.innerText();
    }

    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async waitForElement(locator: Locator) {
        await locator.waitFor({
            state: 'visible'
        });
    }

    async expectVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }

    async expectText(locator: Locator, text: string) {
        await expect(locator).toContainText(text);
    }

    async expectUrl(url: string | RegExp) {
        await expect(this.page).toHaveURL(url);
    }

    async screenshot(name: string) {

        const screenshotFolder = path.resolve(
            'screenshots'
        );

        if (!fs.existsSync(screenshotFolder)) {
            fs.mkdirSync(screenshotFolder, {
                recursive: true
            });
        }

        await this.page.screenshot({
            path: path.join(
                screenshotFolder,
                `${name}.png`
            ),
            fullPage: true
        });

        console.log(`Screenshot saved: screenshots/${name}.png`);
    }
}