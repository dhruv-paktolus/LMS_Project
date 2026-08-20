import { Page, Locator, expect } from '@playwright/test';

export class ViewAsStudentPage {

    private readonly page: Page;

    private readonly viewAsStudentControl: Locator;

    constructor(page: Page) {
        this.page = page;

        this.viewAsStudentControl = this.page
            .locator('a, button')
            .filter({
                hasText: /View As Student/i
            })
            .first();
    }

    async clickViewAsStudent(): Promise<Page> {
        const popupPromise = this.page.waitForEvent('popup');

        await expect(this.viewAsStudentControl).toBeVisible({
            timeout: 30000
        });

        await this.viewAsStudentControl.click();

        const studentPage = await popupPromise;

        await studentPage.waitForLoadState('domcontentloaded');

        return studentPage;
    }
}

export class StudentTestPage {

    readonly page: Page;

    // ============================================================
    // LOCATORS
    // ============================================================

    private readonly testsLink: Locator;

    private readonly startLink: Locator;

    private readonly viewAttemptsLink: Locator;

    private readonly startTestButton: Locator;

    private readonly bitRadio: Locator;

    private readonly incentivePlanRadio: Locator;

    private readonly sickPayRadio: Locator;

    private readonly nondiscretionaryRadio: Locator;

    private readonly nextButton: Locator;

    private readonly submitButton: Locator;

    private readonly confirmSubmitButton: Locator;

    private readonly viewResultButton: Locator;

    // ============================================================
    // CONSTRUCTOR
    // ============================================================

    constructor(page: Page) {

        this.page = page;

        // ========================================================
        // TESTS
        // ========================================================

        this.testsLink = this.page
            .getByRole('heading', {
                name: 'Payroll Accounting 9th Edition (AUTO01-AUTO)',
                exact: true
            })
            .first()
            .locator('xpath=ancestor::*[.//a[normalize-space()="Tests"]][1]')
            .getByRole('link', {
                name: 'Tests',
                exact: true
            });

        // ========================================================
        // START
        // ========================================================

        this.startLink = this.page.getByRole('link', {
            name: 'Start',
            exact: true
        });

        this.viewAttemptsLink = this.page.getByRole('link', {
            name: 'View Attempts',
            exact: true
        });

        // ========================================================
        // START TEST BUTTON
        // ========================================================

        this.startTestButton = this.page.getByRole('button', {
            name: 'Start',
            exact: true
        });

        // ========================================================
        // BIT
        // ========================================================

        this.bitRadio = this.page.getByRole('radio', {
            name: 'Prior year\'s gross wages ',
            exact: true
        });

        // ========================================================
        // INCENTIVE PLAN
        // ========================================================

        this.incentivePlanRadio = this.page.getByRole('radio', {
            name: 'State government workers',
            exact: true
        });

        // ========================================================
        // SICK PAY
        // ========================================================

        this.sickPayRadio = this.page.getByRole('radio', {
            name: '150%',
            exact: true
        });

        // ========================================================
        // NONDISCRETIONARY
        // ========================================================

        this.nondiscretionaryRadio = this.page.getByRole('radio', {
            name: 'Landscaper (bagging leaves) ',
            exact: true
        });

        // ========================================================
        // NEXT
        // ========================================================

        this.nextButton = this.page.getByRole('button', {
            name: 'Go to next question',
            exact: true
        });

        // ========================================================
        // SUBMIT
        // ========================================================

        this.submitButton = this.page.getByRole('button', {
            name: 'Submit Test',
            exact: true
        });

        this.confirmSubmitButton = this.page
            .locator('.ui-dialog')
            .getByRole('button', {
                name: 'Submit',
                exact: true
            });

        // ========================================================
        // VIEW RESULT
        // ========================================================

        this.viewResultButton = this.page.getByRole('button', {
            name: 'View Result',
            exact: true
        });
    }

    // ============================================================
    // COMMON SCREENSHOT
    // ============================================================

    private async takeScreenshot(fileName: string): Promise<void> {

        await this.page.screenshot({
            path: `screenshots/${fileName}`,
            fullPage: true
        });

        console.log(
            `✓ Screenshot saved: screenshots/${fileName}`
        );
    }

    // ============================================================
    // COMMON PAGE WAIT
    // ============================================================

    private async waitForPageReady(): Promise<void> {

        await this.page.waitForLoadState('domcontentloaded');

        await expect(this.page.locator('body')).toBeVisible({
            timeout: 30000
        });
    }

    // ============================================================
    // STEP 1 - TESTS
    // ============================================================

    async clickTests(): Promise<void> {

        await expect(this.testsLink).toBeVisible({
            timeout: 30000
        });

        await this.testsLink.click();

        await this.waitForPageReady();

        await this.takeScreenshot('02_Tests.png');

        console.log('✓ Tests clicked');
    }

    // ============================================================
    // STEP 2 - START
    // ============================================================

    async clickStart(): Promise<void> {

        if (await this.startLink.isVisible({ timeout: 5000 }).catch(() => false)) {
            await expect(this.startLink).toBeEnabled({
                timeout: 30000
            });

            await this.startLink.click();
        } else {
            await expect(this.viewAttemptsLink).toBeVisible({
                timeout: 30000
            });

            await this.viewAttemptsLink.click();
        }

        await this.waitForPageReady();

        await this.takeScreenshot('03_Start.png');

        console.log('✓ Start clicked');
    }

    // ============================================================
    // STEP 3 - START TEST
    // ============================================================

    async clickStartTest(): Promise<void> {

        await expect(this.startTestButton).toBeVisible({
            timeout: 30000
        });

        await expect(this.startTestButton).toBeEnabled({
            timeout: 30000
        });

        await this.startTestButton.click();

        await expect(this.bitRadio).toBeVisible({
            timeout: 30000
        });

        await this.takeScreenshot('04_Start_Test.png');

        console.log('✓ Start Test clicked');
    }

    // ============================================================
    // STEP 4 - BIT
    // ============================================================

    async selectBit(): Promise<void> {

        await expect(this.bitRadio).toBeVisible({
            timeout: 30000
        });

        await this.bitRadio.check();

        await expect(this.bitRadio).toBeChecked({
            timeout: 30000
        });

        await this.takeScreenshot('05_Bit.png');

        console.log('✓ Bit selected');
    }

    // ============================================================
    // STEP 5 - NEXT
    // ============================================================

    async clickNext(
        screenshotName: string = 'Next.png'
    ): Promise<void> {

        await expect(this.nextButton).toBeVisible({
            timeout: 30000
        });

        await expect(this.nextButton).toBeEnabled({
            timeout: 30000
        });

        await this.nextButton.click();

        await this.takeScreenshot(screenshotName);

        console.log('✓ Next clicked');
    }

    // ============================================================
    // STEP 6 - INCENTIVE PLAN
    // ============================================================

    async selectIncentivePlan(): Promise<void> {

        await expect(this.incentivePlanRadio).toBeVisible({
            timeout: 30000
        });

        await this.incentivePlanRadio.check();

        await expect(this.incentivePlanRadio).toBeChecked({
            timeout: 30000
        });

        await this.takeScreenshot('07_Incentive_Plan.png');

        console.log('✓ Incentive plan selected');
    }

    // ============================================================
    // STEP 7 - SICK PAY
    // ============================================================

    async selectSickPay(): Promise<void> {

        await expect(this.sickPayRadio).toBeVisible({
            timeout: 30000
        });

        await this.sickPayRadio.check();

        await expect(this.sickPayRadio).toBeChecked({
            timeout: 30000
        });

        await this.takeScreenshot('09_Sick_Pay.png');

        console.log('✓ Sick pay selected');
    }

    // ============================================================
    // STEP 8 - NONDISCRETIONARY
    // ============================================================

    async selectNondiscretionary(): Promise<void> {

        await expect(this.nondiscretionaryRadio).toBeVisible({
            timeout: 30000
        });

        await this.nondiscretionaryRadio.check();

        await expect(this.nondiscretionaryRadio).toBeChecked({
            timeout: 30000
        });

        await this.takeScreenshot('11_Nondiscretionary.png');

        console.log('✓ Nondiscretionary selected');
    }

    // ============================================================
    // STEP 9 - SUBMIT
    // ============================================================

    async clickSubmit(): Promise<void> {

        if (await this.confirmSubmitButton.isVisible({ timeout: 5000 }).catch(() => false)) {
            await this.confirmSubmitButton.click();
        } else {
            await expect(this.submitButton).toBeVisible({
                timeout: 30000
            });

            await expect(this.submitButton).toBeEnabled({
                timeout: 30000
            });

            await this.submitButton.click();
        }

        await expect(this.viewResultButton).toBeVisible({
            timeout: 30000
        });

        await this.takeScreenshot('13_Submit.png');

        console.log('✓ Submit clicked');
    }

    // ============================================================
    // STEP 10 - VIEW RESULT
    // ============================================================

    async clickViewResult(): Promise<string | null> {

        await expect(this.viewResultButton).toBeVisible({
            timeout: 30000
        });

        await expect(this.viewResultButton).toBeEnabled({
            timeout: 30000
        });

        await this.viewResultButton.click();

        await this.waitForPageReady();

        await this.takeScreenshot('14_View_Result.png');

        console.log('✓ View Result clicked');

        // ========================================================
        // GET RESULT PAGE TEXT
        // ========================================================

        const bodyText = await this.page
            .locator('body')
            .innerText();

        console.log('');
        console.log('================================================');
        console.log('                TEST RESULT');
        console.log('================================================');

        // ========================================================
        // EXTRACT SCORE
        // ========================================================

        const scoreMatch = bodyText.match(
            /(?:Score|Result|Points)\s*:?\s*([0-9]+(?:\.[0-9]+)?%?)/i
        );

        let score: string | null = null;

        if (scoreMatch) {

            score = scoreMatch[1];

            console.log(`SCORE: ${score}`);

        } else {

            console.log(
                'Score text could not be isolated.'
            );

            console.log('');
            console.log('Result page text:');
            console.log(bodyText);
        }

        console.log('================================================');
        console.log('');

        return score;
    }
}