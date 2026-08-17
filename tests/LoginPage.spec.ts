import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { captureScreenshot } from '../utils/screenshotUtils';


test.describe('LMS - Login Module', () => {

    test('Login → Logout → Invalid Login', async ({ page }) => {

        const loginPage = new LoginPage(page);


        // ============================================================
        // STEP 1 - LOGIN PAGE
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 1: OPEN LMS LOGIN PAGE');
        console.log('============================================================');

        await loginPage.navigateTo();

        await expect(
            loginPage.emailInput
        ).toBeVisible({
            timeout: 30000
        });

        console.log('✓ LMS Login Page opened');
        console.log('✓ Login page verified');

        await captureScreenshot(
            page,
            '01_Login_Page'
        );

        console.log('✓ Screenshot captured');


        // ============================================================
        // STEP 2 - VALID LOGIN
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 2: VALID LOGIN');
        console.log('============================================================');

        await loginPage.login();

        await expect(
            loginPage.logoutButton
        ).toBeVisible({
            timeout: 120000
        });

        await expect(
            page
        ).toHaveURL(
            /\/cms\/main/,
            {
                timeout: 120000
            }
        );

        console.log('✓ Valid credentials entered');
        console.log('✓ Login successful');
        console.log('✓ Dashboard URL verified');

        await captureScreenshot(
            page,
            '02_Valid_Login'
        );

        console.log('✓ Screenshot captured');


        // ============================================================
        // STEP 3 - LOGOUT
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 3: LOGOUT');
        console.log('============================================================');

        await loginPage.logout();

        await expect(
            loginPage.emailInput
        ).toBeVisible({
            timeout: 120000
        });

        console.log('✓ Logout successful');
        console.log('✓ Login page displayed after logout');

        await captureScreenshot(
            page,
            '03_After_Logout'
        );

        console.log('✓ Screenshot captured');


        // ============================================================
        // STEP 4 - INVALID LOGIN
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 4: INVALID LOGIN');
        console.log('============================================================');

        await loginPage.loginWithInvalidCredentials();

        console.log('✓ Invalid credentials entered');

        await captureScreenshot(
            page,
            '04_Invalid_Login'
        );

        console.log('✓ Screenshot captured');


        // ============================================================
        // STEP 5 - VERIFY INVALID LOGIN
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 5: VERIFY INVALID LOGIN');
        console.log('============================================================');

        await expect(
            loginPage.emailInput
        ).toBeVisible({
            timeout: 120000
        });

        console.log('✓ User remains on login page');
        console.log('✓ Invalid login handled successfully');


        // ============================================================
        // TEST COMPLETED
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('✓ LMS LOGIN TEST COMPLETED SUCCESSFULLY');
        console.log('============================================================');
        console.log('');

    });

});