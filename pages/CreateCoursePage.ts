import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CreateCoursePage extends BasePage {

    // ============================================================
    // LOCATORS
    // ============================================================

    readonly createNewCourseLink: Locator;
    readonly submitButton: Locator;

    readonly existingCourseDropdown: Locator;
    readonly courseNameInput: Locator;
    readonly newCategoryNameInput: Locator;
    readonly courseIdInput: Locator;
    readonly courseSectionInput: Locator;
    readonly categoryDropdown: Locator;
    readonly courseDescriptionInput: Locator;

    readonly nextButton: Locator;
    readonly saveButton: Locator;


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

        // Submit
        this.submitButton = page.locator(
            'input[type="button"][value="Submit"]'
        );

        // Choose a Course
        this.existingCourseDropdown = page.getByLabel(
            'Choose a Course: *'
        );

        // Course Name
        this.courseNameInput = page.getByRole('textbox', {
            name: 'Course Name:'
        });

        this.categoryDropdown = page.locator(
            '#course_category'
        );

        this.newCategoryNameInput = page.locator(
            '#section_category_name'
        );

        // Course ID
        this.courseIdInput = page.getByRole('textbox', {
            name: 'Course ID:'
        });

        // Course Section
        this.courseSectionInput = page.getByRole('textbox', {
            name: 'Course Section:'
        });

        // Category
        this.categoryDropdown = page.getByRole('combobox', {
            name: 'Choose a Category:'
        });

        // Course Description
        this.courseDescriptionInput = page.getByRole('textbox', {
            name: 'Course Description:'
        });

        // Next
        this.nextButton = page.getByRole('button', {
            name: 'Next >>',
            exact: true
        });

        // Save
        this.saveButton = page.locator(
            'input[type="button"]#postData'
        );
    }


    // ============================================================
    // CREATE NEW COURSE
    // ============================================================

    async openCreateNewCourse() {

        await expect(
            this.createNewCourseLink
        ).toBeVisible({
            timeout: 30000
        });

        await this.createNewCourseLink.click();

        console.log('✓ Create New Course clicked');
    }


    // ============================================================
    // SUBMIT
    // ============================================================

    async submitCreateCourse() {

        await expect(
            this.submitButton
        ).toBeVisible({
            timeout: 30000
        });

        await this.submitButton.click();

        console.log('✓ Submit button clicked');

        await expect(
            this.existingCourseDropdown
        ).toBeVisible({
            timeout: 120000
        });

        console.log(
            '✓ Course Description page loaded'
        );
    }


    // ============================================================
    // SELECT PRE-BUILT COURSE
    // ============================================================

    async selectPreBuiltCourse(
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
            `✓ Course selected: ${courseName}`
        );
    }

    // ============================================================
    // SELECT ADD NEW CATEGORY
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
    // ENTER NEW CATEGORY NAME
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
    // COURSE NAME
    // ============================================================

    async enterCourseName(
        courseName: string
    ) {

        await this.courseNameInput.fill(
            courseName
        );

        console.log(
            `✓ Course Name entered: ${courseName}`
        );
    }


    // ============================================================
    // COURSE ID
    // ============================================================

    async enterCourseId(courseId: string) {

        await expect(
            this.courseIdInput
        ).toBeVisible({
            timeout: 30000
        });

        await this.courseIdInput.click();

        await this.courseIdInput.press('Control+A');

        await this.courseIdInput.fill(courseId);

        await expect(
            this.courseIdInput
        ).toHaveValue(courseId);

        console.log(
            `✓ Course ID entered: ${courseId}`
        );
    }


    // ============================================================
    // COURSE SECTION
    // ============================================================

    async enterCourseSection(section: string) {

        await expect(
            this.courseSectionInput
        ).toBeVisible({
            timeout: 30000
        });

        await this.courseSectionInput.click();

        await this.courseSectionInput.press('Control+A');

        await this.courseSectionInput.fill(section);

        await expect(
            this.courseSectionInput
        ).toHaveValue(section);

        console.log(
            `✓ Course Section entered: ${section}`
        );
    }


    // ============================================================
    // CATEGORY
    // ============================================================

    async selectCategory(
        category: string
    ) {

        await this.categoryDropdown.selectOption({
            label: category
        });

        console.log(
            `✓ Category selected: ${category}`
        );
    }


    // ============================================================
    // COURSE DESCRIPTION
    // ============================================================

    async enterCourseDescription(
        description: string
    ) {

        await this.courseDescriptionInput.fill(
            description
        );

        console.log(
            '✓ Course Description entered'
        );
    }


    // ============================================================
    // NEXT
    // ============================================================

    async clickNext() {

        await expect(
            this.nextButton
        ).toBeVisible({
            timeout: 30000
        });

        await this.nextButton.scrollIntoViewIfNeeded();

        await this.nextButton.click();

        console.log('✓ Next button clicked');

        await expect(
            this.saveButton
        ).toBeVisible({
            timeout: 60000
        });

        console.log('✓ Review Course page loaded');
    }


    // ============================================================
    // SAVE
    // ============================================================

    async clickSave() {

        await expect(
            this.saveButton
        ).toBeVisible({
            timeout: 30000
        });

        await this.saveButton.click();

        console.log(
            '✓ Save button clicked'
        );
    }
}