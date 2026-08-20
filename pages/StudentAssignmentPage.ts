import { Page, Locator, FrameLocator, expect } from '@playwright/test';
import { captureScreenshot } from '../utils/screenshotUtils';

export class StudentAssignmentPage {

    // ============================================================
    // PAGE STATE
    // ============================================================

    private readonly page: Page;

    // ============================================================
    // COURSE NAVIGATION
    // ============================================================

    private readonly viewAsStudentControl: Locator;
    private readonly assignmentsLink: Locator;

    // ============================================================
    // ASSIGNMENT
    // ============================================================

    private readonly assignmentRow: Locator;
    private readonly startAssignmentLink: Locator;
    private readonly viewSubmissionLink: Locator;

    // ============================================================
    // SUBMISSION FORM
    // ============================================================

    private readonly descriptionFrame: FrameLocator;
    private readonly submitAssignmentButton: Locator;
    private readonly submitConfirmationButton: Locator;

    // ============================================================
    // CONSTRUCTOR
    // ============================================================

    constructor(page: Page) {
        this.page = page;

        // View As Student is available from the instructor course menu.
        this.viewAsStudentControl = this.page.getByRole('link', {
            name: 'View as Student',
            exact: true
        });

        // Scope Assignments to the Payroll Accounting course navigation.
        this.assignmentsLink = this.page
            .getByRole('heading', {
                name: 'Payroll Accounting 9th Edition (AUTO01-AUTO)',
                exact: true
            })
            .first()
            .locator('xpath=ancestor::*[.//a[normalize-space()="Assignments"]][1]')
            .getByRole('link', {
                name: 'Assignments',
                exact: true
            });

        // Use the exact testing title because the page also contains another
        // CT 1-1 assignment without the "(Testing)" suffix.
        this.assignmentRow = this.page
            .getByRole('link', {
                name: 'CT 1-1 Examine the E-Verify System (Testing)',
                exact: true
            })
            .locator('xpath=ancestor::tr[1]');

        // The LMS can label the action Start, Submit, or Resubmit.
        this.startAssignmentLink = this.assignmentRow.getByRole('link', {
            name: /^(Start|Submit|Resubmit) Assignment$/
        });

        this.viewSubmissionLink = this.assignmentRow.getByRole('link', {
            name: 'View Submission',
            exact: true
        });

        // TinyMCE renders the response editor inside an iframe.
        this.descriptionFrame = this.page.frameLocator('#editor1_ifr');

        // The page contains duplicate legacy submit inputs; use the visible one.
        this.submitAssignmentButton = this.page
            .locator('input[name="submitAssinment"]:visible')
            .first();

        // The final confirmation is rendered as a dialog button.
        this.submitConfirmationButton = this.page.getByRole('button', {
            name: 'Submit',
            exact: true
        });
    }

    // ============================================================
    // STEP 1 - VIEW AS STUDENT
    // ============================================================

    async clickViewAsStudent(): Promise<Page> {
        // Clicking View As Student opens a separate browser tab.
        const popupPromise = this.page.waitForEvent('popup');

        await expect(this.viewAsStudentControl).toBeVisible({
            timeout: 30000
        });

        await this.viewAsStudentControl.click();

        const studentPage = await popupPromise;

        await studentPage.waitForLoadState('domcontentloaded');
        await captureScreenshot(studentPage, '01_View_As_Student');

        return studentPage;
    }

    // ============================================================
    // STEP 2 - OPEN ASSIGNMENTS
    // ============================================================

    async clickAssignments(): Promise<void> {
        await expect(this.assignmentsLink).toBeVisible({ timeout: 30000 });
        await this.assignmentsLink.click();
        await this.page.waitForLoadState('domcontentloaded');
        await captureScreenshot(this.page, '02_Assignments');
    }

    // ============================================================
    // STEP 3 - OPEN ASSIGNMENT
    // ============================================================

    async openAssignment(): Promise<boolean> {
        await expect(this.assignmentRow).toBeVisible({ timeout: 30000 });

        if (await this.viewSubmissionLink.isVisible().catch(() => false)) {
            await this.viewSubmissionLink.click();
            await captureScreenshot(this.page, '03_Assignment_Already_Submitted');
            return false;
        }

        await expect(this.startAssignmentLink).toBeVisible({ timeout: 30000 });
        await this.startAssignmentLink.click();
        await this.page.waitForLoadState('domcontentloaded');
        await captureScreenshot(this.page, '03_Start_Assignment');
        return true;
    }

    // ============================================================
    // STEP 4 - ENTER DESCRIPTION
    // ============================================================

    async enterDescription(description: string): Promise<void> {
        const editorBody = this.descriptionFrame.locator('body#tinymce');
        await expect(editorBody).toBeVisible({ timeout: 30000 });
        await editorBody.fill(description);
        await expect(editorBody).toContainText(description);
        await captureScreenshot(this.page, '04_Assignment_Description');
    }

    // ============================================================
    // STEP 5 - OPEN SUBMIT CONFIRMATION
    // ============================================================

    async submitAssignment(): Promise<void> {
        await expect(this.submitAssignmentButton).toBeVisible({ timeout: 30000 });
        await this.submitAssignmentButton.click();
        await expect(this.submitConfirmationButton).toBeVisible({ timeout: 30000 });
        await captureScreenshot(this.page, '05_Submit_Confirmation_Popup');
    }

    // ============================================================
    // STEP 6 - CONFIRM SUBMISSION
    // ============================================================

    async confirmSubmission(): Promise<void> {
        await expect(this.submitConfirmationButton).toBeEnabled({ timeout: 30000 });
        await this.submitConfirmationButton.click();
        await this.page.waitForLoadState('domcontentloaded');
        await captureScreenshot(this.page, '06_Assignment_Submitted');
    }
}