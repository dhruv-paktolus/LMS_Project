import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { CreateCoursePage } from '../pages/CreateCoursePage';

import { captureScreenshot } from '../utils/screenshotUtils';


test.describe('LMS - Create New Course Module', () => {

    test('Create New Course', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const createCoursePage = new CreateCoursePage(page);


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
        // STEP 2 - CREATE NEW COURSE
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 2: CREATE NEW COURSE');
        console.log('============================================================');

        await createCoursePage.openCreateNewCourse();

        console.log('✓ Create New Course page opened');

        await captureScreenshot(
            page,
            '01_Create_New_Course'
        );

        console.log('✓ Screenshot captured');


        // ============================================================
        // STEP 3 - SUBMIT CREATE COURSE
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 3: SUBMIT CREATE COURSE');
        console.log('============================================================');

        await createCoursePage.submitCreateCourse();

        console.log('✓ Submit button clicked');
        console.log('✓ Course Description page loaded');

        await captureScreenshot(
            page,
            '02_Course_Description'
        );

        console.log('✓ Screenshot captured');


        // ============================================================
        // STEP 4 - SELECT PRE-BUILT COURSE
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 4: SELECT PRE-BUILT COURSE');
        console.log('============================================================');

        await createCoursePage.selectPreBuiltCourse(
            'Payroll Accounting 9th Edition'
        );

        console.log(
            '✓ Payroll Accounting 9th Edition selected'
        );


        // ============================================================
        // STEP 5 - COURSE NAME
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 5: COURSE NAME');
        console.log('============================================================');

        await createCoursePage.enterCourseName(
            'Payroll Accounting Automation Test'
        );

        console.log(
            '✓ Course Name entered'
        );


        // ============================================================
        // STEP 6 - COURSE ID
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 6: COURSE ID');
        console.log('============================================================');

        await createCoursePage.enterCourseId(
            'AUTO01'
        );

        console.log(
            '✓ Course ID entered'
        );


        // ============================================================
        // STEP 7 - COURSE SECTION
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 7: COURSE SECTION');
        console.log('============================================================');

        await createCoursePage.enterCourseSection(
            'AUTO'
        );

        console.log(
            '✓ Course Section entered'
        );


        // ============================================================
        // STEP 8 - ADD NEW CATEGORY
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 8: ADD NEW CATEGORY');
        console.log('============================================================');

        await createCoursePage.selectAddNewCategory();

        await createCoursePage.enterNewCategoryName(
            'Playwright Automation Category'
        );

        console.log(
            '✓ New Category Name entered'
        );

        // ============================================================
        // STEP 9 - COURSE DESCRIPTION
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 9: COURSE DESCRIPTION');
        console.log('============================================================');

        await createCoursePage.enterCourseDescription(
            'Course created through Playwright automation.'
        );

        console.log(
            '✓ Course Description entered'
        );


        // ============================================================
        // COURSE DETAILS SCREENSHOT
        // ============================================================

        await captureScreenshot(
            page,
            '03_Course_Details'
        );

        console.log(
            '✓ Course Details screenshot captured'
        );


        // ============================================================
        // STEP 10 - NEXT
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 10: REVIEW COURSE');
        console.log('============================================================');

        await createCoursePage.clickNext();

        console.log(
            '✓ Next button clicked'
        );

        await captureScreenshot(
            page,
            '04_Review_Course'
        );

        console.log(
            '✓ Review Course screenshot captured'
        );


        // ============================================================
        // STEP 11 - SAVE
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('STEP 11: SAVE COURSE');
        console.log('============================================================');

        await createCoursePage.clickSave();

        console.log(
            '✓ Save button clicked'
        );

        await captureScreenshot(
            page,
            '05_Course_Created'
        );

        console.log(
            '✓ Course Created screenshot captured'
        );


        // ============================================================
        // TEST COMPLETE
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('✓ LMS CREATE NEW COURSE TEST COMPLETED');
        console.log('============================================================');
        console.log('');
    });

});