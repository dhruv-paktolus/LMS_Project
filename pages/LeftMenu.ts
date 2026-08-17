import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LeftMenuPage extends BasePage {

    readonly leftMenuLinks: Locator;

    constructor(page: Page) {
        super(page);

        // All links inside Left Menu
        this.leftMenuLinks = page.locator(
            '.left-cont a'
        );
    }


    // ============================================================
    // GET LEFT MENU LINKS
    // ============================================================

    async getLeftMenuLinks() {

        await expect(
            this.leftMenuLinks.first()
        ).toBeVisible({
            timeout: 30000
        });

        const links = await this.leftMenuLinks.evaluateAll(
            elements =>
                elements
                    .map(element => ({
                        text: (element.textContent || '').trim(),
                        href: (element as HTMLAnchorElement).href
                    }))
                    .filter(link => link.text.length > 0)
        );

        return links;
    }


    // ============================================================
    // CLICK LEFT MENU LINK
    // ============================================================

    async clickLeftMenuLink(
        linkText: string
    ) {

        const link = this.page
            .locator('.left-cont a')
            .filter({
                hasText: linkText
            })
            .first();

        await expect(
            link
        ).toBeVisible({
            timeout: 60000
        });

        await link.click();

        console.log(
            `✓ Left Menu clicked: ${linkText}`
        );

        await this.page.waitForLoadState(
            'domcontentloaded'
        );
    }
}