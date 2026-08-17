import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ENV } from '../config/env';

export class LoginPage extends BasePage {

    // ============================================================
    // LOCATORS
    // ============================================================

    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly logoutButton: Locator;


    // ============================================================
    // CONSTRUCTOR
    // ============================================================

    constructor(page: Page) {
        super(page);

        this.emailInput = page.locator('#strLogin');

        this.passwordInput = page.locator('#strPassword1');

        this.loginButton = page.getByRole('button', {
            name: /sign in/i
        });

        this.logoutButton = page.getByRole('link', {
            name: 'Log Out',
            exact: true
        });
    }


    // ============================================================
    // LOGIN
    // ============================================================

    async login(
        email: string = ENV.EMAIL,
        password: string = ENV.PASSWORD
    ) {

        await expect(
            this.emailInput
        ).toBeVisible({
            timeout: 30000
        });

        await this.fill(
            this.emailInput,
            email
        );

        await this.fill(
            this.passwordInput,
            password
        );

        console.log('✓ Valid credentials entered');

        await this.loginButton.click();

        await this.page.waitForURL(
            /\/cms\/main/,
            {
                timeout: 120000
            }
        );

        console.log('✓ Login successful');
    }


    // ============================================================
    // INVALID LOGIN
    // ============================================================

    async loginWithInvalidCredentials() {

        await expect(
            this.emailInput
        ).toBeVisible({
            timeout: 30000
        });

        await this.fill(
            this.emailInput,
            ENV.INVALID_EMAIL
        );

        await this.fill(
            this.passwordInput,
            ENV.INVALID_PASSWORD
        );

        console.log(
            '✓ Invalid credentials entered'
        );

        await this.loginButton.click();

        console.log(
            '✓ Invalid credentials submitted'
        );
    }


    // ============================================================
    // LOGOUT
    // ============================================================

    async logout() {

        await expect(
            this.logoutButton
        ).toBeVisible({
            timeout: 120000
        });

        await this.logoutButton.click();

        await expect(
            this.emailInput
        ).toBeVisible({
            timeout: 120000
        });

        console.log(
            '✓ Logout successful'
        );
    }

}