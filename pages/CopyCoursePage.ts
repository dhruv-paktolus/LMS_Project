import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CopyCoursePage extends BasePage {

    // ============================================================
    // LOCATORS
    // ============================================================

    readonly createNewCourseLink: Locator;
    readonly copyExistingCourseRadio: Locator;
    readonly submitButton: Locator;
    readonly popupOkButton: Locator;

    // Course Description
    readonly existingCourseDropdown: Locator;
    readonly categoryDropdown: Locator;
    readonly newCategoryNameInput: Locator;
    readonly courseNameInput: Locator;


    // ============================================================
    // CONSTRUCTOR
    // ============================================================

    constructor(page: Page) {
        super(page);

        // Create New Course
        this.createNewCourseLink = page.getByRole('link', {
            name: 'Create New Course',
            exact: true
        });

        // Copy one of my existing courses
        this.copyExistingCourseRadio = page.locator(
            '#type_existing'
        );

        // Submit
        this.submitButton = page.locator(
            'input[type="button"][value="Submit"]'
        );

        // Popup OK
        this.popupOkButton = page.getByRole('button', {
            name: 'Ok',
            exact: true
        });

        // IMPORTANT:
        // Actual locator from your Inspector
        // Spelling is "exstingCourse"
        this.existingCourseDropdown = page.locator(
            '#exstingCourse'
        );

        // Choose a Category
        this.categoryDropdown = page.locator(
            '#course_category'
        );

        // New Category Name
        this.newCategoryNameInput = page.locator(
            '#section_category_name'
        );

        // Course Name
        this.courseNameInput = page.getByRole('textbox', {
            name: 'Course Name:'
        });
    }


    // ============================================================
    // STEP 1 - OPEN CREATE NEW COURSE
    // ============================================================

    async openCreateNewCourse() {

        await expect(
            this.createNewCourseLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.createNewCourseLink.click();

        console.log(
            '✓ Create New Course clicked'
        );
    }


    // ============================================================
    // STEP 2 - SELECT COPY EXISTING COURSE
    // ============================================================

    async selectCopyExistingCourse() {

        await expect(
            this.copyExistingCourseRadio
        ).toBeVisible({
            timeout: 30000
        });

        await this.copyExistingCourseRadio.check();

        console.log(
            '✓ Copy existing course selected'
        );
    }


    // ============================================================
    // STEP 3 - SUBMIT + POPUP OK
    // ============================================================

    async submitCopyCourse() {

        await expect(
            this.submitButton
        ).toBeVisible({
            timeout: 30000
        });

        await this.submitButton.click();

        console.log(
            '✓ Submit button clicked'
        );

        await expect(
            this.popupOkButton
        ).toBeVisible({
            timeout: 30000
        });

        console.log(
            '✓ Copy course popup displayed'
        );

        await this.popupOkButton.click();

        console.log(
            '✓ Popup OK clicked'
        );
    }


    // ============================================================
    // STEP 4 - WAIT FOR COURSE DESCRIPTION
    // ============================================================

    async waitForCourseDescriptionPage() {

        await expect(
            this.existingCourseDropdown
        ).toBeVisible({
            timeout: 120000
        });

        console.log(
            '✓ Course Description page loaded'
        );

        console.log(
            '✓ Choose a Course dropdown loaded'
        );
    }


    // ============================================================
    // STEP 5 - SELECT EXISTING COURSE
    // ============================================================

    async selectExistingCourse(
        courseName: string
    ) {

        await expect(
            this.existingCourseDropdown
        ).toBeVisible({
            timeout: 120000
        });

        await this.existingCourseDropdown.selectOption({
            label: courseName
        });

        console.log(
            `✓ Existing course selected: ${courseName}`
        );
    }


    // ============================================================
    // STEP 6 - SELECT ADD NEW CATEGORY
    // ============================================================

    async selectAddNewCategory() {

        await expect(
            this.categoryDropdown
        ).toBeVisible({
            timeout: 30000
        });

        await this.categoryDropdown.selectOption({
            label: 'Add New...'
        });

        console.log(
            '✓ Add New category selected'
        );
    }


    // ============================================================
    // STEP 7 - ENTER NEW CATEGORY NAME
    // ============================================================

    async enterNewCategoryName(
        categoryName: string
    ) {

        await expect(
            this.newCategoryNameInput
        ).toBeVisible({
            timeout: 30000
        });

        await this.newCategoryNameInput.fill(
            categoryName
        );

        console.log(
            `✓ New Category Name entered: ${categoryName}`
        );
    }


    // ============================================================
    // STEP 8 - VERIFY COURSE NAME
    // ============================================================

    async verifyCourseName(expectedCourseName: string) {

        await expect(
            this.courseNameInput
        ).toBeVisible({
            timeout: 30000
        });

        await expect(
            this.courseNameInput
        ).toHaveValue(
            expectedCourseName,
            {
                timeout: 30000
            }
        );

        console.log(
            `✓ Course Name verified: ${expectedCourseName}`
        );
    }
}