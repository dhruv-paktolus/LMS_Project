import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { captureScreenshot } from '../utils/screenshotUtils';
import { LeftMenuPage } from '../pages/LeftMenu';

test.describe('LMS - Left Menu Module', () => {

    test('Verify all Left Menu Links', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const leftMenuPage = new LeftMenuPage(page);


        // ============================================================
        // STEP 1 - LOGIN
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 1: LOGIN');
        console.log('============================================================');

        await loginPage.navigateTo();
        await loginPage.login();

        console.log('✓ Login successful');


        // ============================================================
        // GET ALL LEFT MENU LINKS ONCE
        // ============================================================

        const links =
            await leftMenuPage.getLeftMenuLinks();

        console.log(
            `✓ Total Left Menu links found: ${links.length}`
        );


        // ============================================================
        // CLICK EACH LINK ONE BY ONE
        // ============================================================

        for (
            let index = 0;
            index < links.length;
            index++
        ) {

            const link = links[index];

            console.log('');
            console.log('------------------------------------------------------------');
            console.log(
                `STEP ${index + 2}: ${link.text}`
            );
            console.log('------------------------------------------------------------');


            // Click current Left Menu link
            await leftMenuPage.clickLeftMenuLink(
                link.text
            );


            // Take screenshot of destination page
            await captureScreenshot(
                page,
                `${String(index + 1).padStart(2, '0')}_${link.text.replace(/[^a-zA-Z0-9]+/g, '_')}`
            );

            console.log(
                `✓ Screenshot captured for: ${link.text}`
            );
        }

        // ============================================================
        // TEST COMPLETE
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('✓ ALL LEFT MENU LINKS TESTED');
        console.log('============================================================');
        console.log('');
    });

});