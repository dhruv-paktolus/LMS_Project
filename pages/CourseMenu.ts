import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CourseMenu extends BasePage {

    // ============================================================
    // MAIN COURSE MENU
    // ============================================================

    readonly gradebookLink: Locator;

    // Gradebook menu
    readonly addColumnLink: Locator;
    readonly configureCategoriesLink: Locator;
    readonly configureFinalGradeLink: Locator;
    readonly downloadLink: Locator;
    readonly studentActivityReportLink: Locator;
    readonly printGradebookLink: Locator;

    // Course tabs
    readonly assignmentsLink: Locator;
    readonly testsLink: Locator;
    readonly manageLink: Locator;
    readonly editCourseDescriptionLink: Locator;
    readonly enrolledStudentsLink: Locator;

    // Student
    readonly addStudentButton: Locator;
    readonly confirmEmailInput: Locator;
    //readonly closeStudentButton: Locator;
    readonly continueStudentButton: Locator;

    // Full Add Student form
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly cityInput: Locator;
    readonly studentIdInput: Locator;
    readonly notifyEmailCheckbox: Locator;
    readonly licenseKeyInput: Locator;
    readonly trialAccessRadio: Locator;

    // Buttons
    readonly createStudentButton: Locator;
    //readonly closeStudentButton: Locator;

    // Course management
    readonly courseBackupLink: Locator;
    readonly deleteResetCourseLink: Locator;
    readonly restoreCoursesLink: Locator;
    readonly editContentLink: Locator;
    readonly payrollAccountingContentLink: Locator;
    readonly chaptersOneToEightLink: Locator;
    readonly chapterOneLink: Locator;
    readonly chapterLinks: Locator[];


    constructor(page: Page) {
        super(page);

        // ========================================================
        // GRADEBOOK
        // Playwright Automation Category
        //       ↓
        // Payroll Accounting 9th Edition (AUTO01-AUTO)
        //       ↓
        // Gradebook
        // ========================================================

        this.gradebookLink = page
            .locator('div.widget-header')
            .filter({
                hasText: 'Playwright Automation Category'
            })
            .locator(
                'xpath=following-sibling::div[contains(@class,"widget-content")][1]'
            )
            .locator('div.course-details')
            .filter({
                hasText: 'Payroll Accounting 9th Edition (AUTO01-AUTO)'
            })
            .first()
            .getByRole('link', {
                name: 'Gradebook',
                exact: true
            });


        // ========================================================
        // GRADEBOOK MENU
        // ========================================================

        this.addColumnLink = page.getByRole('link', {
            name: 'Add Column',
            exact: true
        });

        this.configureCategoriesLink = page.getByRole('link', {
            name: 'Configure Categories',
            exact: true
        });

        this.configureFinalGradeLink = page.getByRole('link', {
            name: 'Configure Final Grade',
            exact: true
        });

        this.downloadLink = page.getByRole('link', {
            name: 'Download',
            exact: true
        });

        this.studentActivityReportLink = page.getByRole('link', {
            name: 'Student Activity Report',
            exact: true
        });

        this.printGradebookLink = page.getByRole('link', {
            name: 'Print Gradebook',
            exact: true
        });


        // ========================================================
        // COURSE TABS
        // ========================================================

        this.assignmentsLink = page.getByRole('link', {
            name: 'Assignments',
            exact: true
        });

        this.testsLink = page.getByRole('link', {
            name: 'Tests',
            exact: true
        });

        this.manageLink = page.getByRole('link', {
            name: 'Manage',
            exact: true
        });

        this.editCourseDescriptionLink = page.locator(
            '#coursedesc'
        );

        this.enrolledStudentsLink = page.locator(
            '#studentManageCourse'
        );


        // ========================================================
        // ADD STUDENT
        // ========================================================

        this.addStudentButton = page.getByRole('button', {
            name: 'Add Student',
            exact: true
        });

        this.confirmEmailInput = page.locator(
            '#confirmemail'
        );

        // this.closeStudentButton = page.locator(
        //     '#learnerCancel'
        // );

        // Continue button in first popup
        this.continueStudentButton = page.locator(
            '#createaccount'
        );

        // Full Add Student form
        this.firstNameInput = page.locator(
            '#fname'
        );

        this.lastNameInput = page.locator(
            '#lname'
        );

        this.passwordInput = page.locator(
            '#password'
        );

        this.confirmPasswordInput = page.locator(
            '#cpassword'
        );

        this.cityInput = page.locator(
            '#city'
        );

        this.studentIdInput = page.locator(
            '#studentid'
        );

        this.notifyEmailCheckbox = page.locator(
            '#notifyemail'
        );

        this.licenseKeyInput = page.locator(
            '#licensekey'
        );

        this.trialAccessRadio = page.locator(
            '#trial_key'
        );

        // Final buttons
        this.createStudentButton = page.locator(
            '#createaccount'
        );

        // this.closeStudentButton = page.locator(
        //     '#learnerCancel'
        // );

        // ========================================================
        // COURSE MANAGEMENT
        // ========================================================

        this.courseBackupLink = page.locator(
            '#backupCourse'
        );

        this.deleteResetCourseLink = page.locator(
            '#deleteCourse'
        );

        this.restoreCoursesLink = page.locator(
            '#showDeletedCourse'
        );

        this.editContentLink = page.getByRole('link', {
            name: 'Edit Content',
            exact: true
        });

        this.payrollAccountingContentLink = page.locator(
            '#leftMenu span[id^="U"]'
        ).filter({
            hasText: 'Payroll Accounting, 9th Edition'
        });

        this.chaptersOneToEightLink = page.locator(
            'h3'
        ).filter({
            hasText: 'Chapters 1-8'
        });

        this.chapterOneLink = page.locator(
            'a'
        ).filter({
            hasText: 'Chapter 1:'
        }).first();

        this.chapterLinks = Array.from(
            { length: 8 },
            (_, index) => page.locator('a').filter({
                hasText: `Chapter ${index + 1}:`
            }).first()
        );
    }

    // ============================================================
    // OPEN GRADEBOOK
    // ============================================================

    async openGradebook() {

        await expect(
            this.gradebookLink
        ).toBeVisible({
            timeout: 30000
        });

        console.log(
            '✓ Payroll Accounting 9th Edition Gradebook found'
        );

        await this.gradebookLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Gradebook opened'
        );
    }


    // ============================================================
    // POPUP HELPER
    // CLICK → WAIT → SCREENSHOT → CLOSE
    // ============================================================

    async closePopupWithScreenshot(screenshotName: string) {

        console.log('Waiting for popup...');

        const popup = this.page
            .locator('.dhtmlx_window_active')
            .last();

        // 1. Wait for popup to appear
        await expect(popup).toBeVisible({
            timeout: 30000
        });

        console.log('✓ Popup loaded');

        // 2. Give popup time to completely render
        await this.page.waitForTimeout(1500);

        // 3. Take screenshot BEFORE closing
        await this.page.screenshot({
            path: `screenshots/${screenshotName}.png`,
            fullPage: true
        });

        console.log(
            `✓ Screenshot saved: screenshots/${screenshotName}.png`
        );

        // 4. Find CLOSE button inside current popup
        const closeButton = popup.locator(
            '.dhtmlx_wins_btns_button.dhtmlx_button_close_default'
        );

        await expect(closeButton).toBeVisible({
            timeout: 30000
        });

        console.log('✓ Popup close button visible');

        // 5. Click close
        await closeButton.click();

        console.log('✓ Popup close clicked');

        // 6. IMPORTANT:
        // Do NOT wait for .dhtmlx_window_active to become hidden.
        // This application keeps the empty dhtmlx container in DOM.
        await this.page.waitForTimeout(1000);

        // 7. Verify the CLOSE button is no longer visible
        await expect(closeButton).toBeHidden({
            timeout: 10000
        });

        console.log('✓ Popup closed');
    }


    // ============================================================
    // 1. ADD COLUMN
    // ============================================================

    async clickAddColumn() {

        await expect(
            this.addColumnLink
        ).toBeVisible({
            timeout: 40000
        });

        await this.addColumnLink.click();

        console.log(
            '✓ Add Column clicked'
        );
    }


    // ============================================================
    // 2. CONFIGURE CATEGORIES
    // ============================================================

    async clickConfigureCategories() {

        await expect(
            this.configureCategoriesLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.configureCategoriesLink.click();

        console.log(
            '✓ Configure Categories clicked'
        );
    }


    // ============================================================
    // 3. CONFIGURE FINAL GRADE
    // ============================================================

    async clickConfigureFinalGrade() {

        await expect(
            this.configureFinalGradeLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.configureFinalGradeLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Configure Final Grade clicked'
        );
    }


    // ============================================================
    // 4. DOWNLOAD
    // ============================================================

    async clickDownload() {

        await expect(
            this.downloadLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.downloadLink.click();

        console.log(
            '✓ Download clicked'
        );
    }


    // ============================================================
    // 5. STUDENT ACTIVITY REPORT
    // ============================================================

    async clickStudentActivityReport() {

        await expect(
            this.studentActivityReportLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.studentActivityReportLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Student Activity Report clicked'
        );
    }


    // ============================================================
    // 6. PRINT GRADEBOOK
    // ============================================================

    async clickPrintGradebook() {

        await expect(
            this.printGradebookLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.printGradebookLink.click();

        console.log(
            '✓ Print Gradebook clicked'
        );
    }


    // ============================================================
    // 7. ASSIGNMENTS
    // ============================================================

    async clickAssignments() {

        await expect(
            this.assignmentsLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.assignmentsLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Assignments clicked'
        );
    }


    // ============================================================
    // 8. TESTS
    // ============================================================

    async clickTests() {

        await expect(
            this.testsLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.testsLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Tests clicked'
        );
    }


    // ============================================================
    // 9. MANAGE
    // ============================================================

    async clickManage() {

        await expect(
            this.manageLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.manageLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Manage clicked'
        );
    }


    // ============================================================
    // 10. EDIT COURSE DESCRIPTION
    // ============================================================

    async clickEditCourseDescription() {

        await expect(
            this.editCourseDescriptionLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.editCourseDescriptionLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Edit Course Description clicked'
        );
    }


    // ============================================================
    // 11. ENROLLED STUDENTS
    // ============================================================

    async clickEnrolledStudents() {

        await expect(
            this.enrolledStudentsLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.enrolledStudentsLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Enrolled Students clicked'
        );
    }


    // ============================================================
    // 12. ADD STUDENT
    // ============================================================

    async clickAddStudent() {

        await expect(
            this.addStudentButton
        ).toBeVisible({
            timeout: 30000
        });

        await this.addStudentButton.click();

        await expect(
            this.confirmEmailInput
        ).toBeVisible({
            timeout: 30000
        });

        console.log(
            '✓ Add Student email popup opened'
        );
    }


    // ============================================================
    // 13. ENTER CONFIRM EMAIL
    // ============================================================

    async enterConfirmEmail(
        email: string
    ) {

        await expect(
            this.confirmEmailInput
        ).toBeVisible({
            timeout: 30000
        });

        await this.confirmEmailInput.fill(
            email
        );

        console.log(
            `✓ Email entered: ${email}`
        );
    }


    // ============================================================
    // 14. CONTINUE TO ADD STUDENT FORM
    // ============================================================

    async continueAddStudent() {

        await expect(
            this.continueStudentButton
        ).toBeVisible({
            timeout: 30000
        });

        await this.continueStudentButton.click();

        await expect(
            this.firstNameInput
        ).toBeVisible({
            timeout: 30000
        });

        console.log(
            '✓ Full Add Student form opened'
        );
    }


    // ============================================================
    // 15. ENTER STUDENT DETAILS
    // ============================================================

    async enterStudentDetails(
        firstName: string,
        lastName: string,
        password: string,
        city: string,
        studentId: string = ''
    ) {

        await expect(
            this.firstNameInput
        ).toBeVisible({
            timeout: 30000
        });

        await this.firstNameInput.fill(
            firstName
        );

        await this.lastNameInput.fill(
            lastName
        );

        await this.passwordInput.fill(
            password
        );

        await this.confirmPasswordInput.fill(
            password
        );

        await this.cityInput.fill(
            city
        );

        if (studentId) {
            await this.studentIdInput.fill(
                studentId
            );
        }

        console.log(
            '✓ Student details entered'
        );
    }


    // ============================================================
    // 16. SELECT TRIAL ACCESS
    // ============================================================

    async selectTrialAccess() {

        await expect(
            this.trialAccessRadio
        ).toBeVisible({
            timeout: 30000
        });

        await this.trialAccessRadio.check();

        console.log(
            '✓ 14 Day Full Trial Access selected'
        );
    }


    // ============================================================
    // 17. ENTER LICENSE KEY
    // ============================================================

    async enterLicenseKey(
        licenseKey: string
    ) {

        await expect(
            this.licenseKeyInput
        ).toBeVisible({
            timeout: 30000
        });

        await this.licenseKeyInput.fill(
            licenseKey
        );

        console.log(
            '✓ License Key entered'
        );
    }


    // ============================================================
    // 18. ENABLE NOTIFY BY EMAIL
    // ============================================================

    async enableNotifyByEmail() {

        await expect(
            this.notifyEmailCheckbox
        ).toBeVisible({
            timeout: 30000
        });

        if (
            !(await this.notifyEmailCheckbox.isChecked())
        ) {
            await this.notifyEmailCheckbox.check();
        }

        console.log(
            '✓ Notify by Email selected'
        );
    }


    // ============================================================
    // 19. CREATE STUDENT
    // ============================================================

    async clickCreateStudent() {

        await expect(
            this.createStudentButton
        ).toBeVisible({
            timeout: 30000
        });

        await this.createStudentButton.click();

        console.log(
            '✓ Create Student clicked'
        );
    }


    // ============================================================
    // 20. COURSE BACKUP
    // ============================================================

    async clickCourseBackup() {

        await expect(
            this.courseBackupLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.courseBackupLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Course Backup clicked'
        );
    }


    // ============================================================
    // 21. DELETE / RESET COURSE
    // ============================================================

    async clickDeleteResetCourse() {

        await expect(
            this.deleteResetCourseLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.deleteResetCourseLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Delete/Reset Course clicked'
        );
    }


    // ============================================================
    // 22. RESTORE COURSES
    // ============================================================

    async clickRestoreCourses() {

        await expect(
            this.restoreCoursesLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.restoreCoursesLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Restore Courses clicked'
        );
    }


    // ============================================================
    // 23. EDIT CONTENT
    // ============================================================

    async clickEditContent() {

        await expect(
            this.editContentLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.editContentLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Edit Content clicked'
        );
    }


    // ============================================================
    // 24. PAYROLL ACCOUNTING CONTENT
    // ============================================================

    async clickPayrollAccountingContent() {

        await expect(
            this.payrollAccountingContentLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.payrollAccountingContentLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Payroll Accounting, 9th Edition clicked'
        );
    }


    // ============================================================
    // 25. CHAPTERS 1-8
    // ============================================================

    async clickChaptersOneToEight() {

        await expect(
            this.chaptersOneToEightLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.chaptersOneToEightLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Chapters 1-8 clicked'
        );
    }


    // ============================================================
    // 26. CHAPTER 1
    // ============================================================

    async clickChapterOne() {

        await expect(
            this.chapterOneLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.chapterOneLink.click();

        await this.page.waitForLoadState(
            'domcontentloaded'
        );

        await this.page.waitForTimeout(1000);

        console.log(
            '✓ Chapter 1 clicked'
        );
    }


    // ============================================================
    // 27. ALL CHAPTERS
    // ============================================================

    async clickAllChapters() {

        for (let index = 0; index < this.chapterLinks.length; index++) {

            const chapterLink = this.chapterLinks[index];

            await expect(
                chapterLink
            ).toBeVisible({
                timeout: 30000
            });

            await chapterLink.click();

            await this.page.waitForTimeout(1000);

            console.log(
                `✓ Chapter ${index + 1} clicked`
            );
        }
    }

}












