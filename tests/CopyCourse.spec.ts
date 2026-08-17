import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { CopyCoursePage } from '../pages/CopyCoursePage';

import { captureScreenshot } from '../utils/screenshotUtils';


test.describe('LMS - Copy Course Module', () => {

    test('Copy Existing Course', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const copyCoursePage = new CopyCoursePage(page);


        // ============================================================
        // TEST START
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('              LMS COPY COURSE MODULE');
        console.log('============================================================');


        // ============================================================
        // STEP 1 - LOGIN
        // ============================================================

        console.log('');
        console.log('STEP 1: LOGIN');
        console.log('------------------------------------------------------------');

        await loginPage.navigateTo();
        await loginPage.login();

        console.log('✓ Login successful');


        // ============================================================
        // STEP 2 - CREATE NEW COURSE
        // ============================================================

        console.log('');
        console.log('STEP 2: CREATE NEW COURSE');
        console.log('------------------------------------------------------------');

        await copyCoursePage.openCreateNewCourse();

        await captureScreenshot(
            page,
            '01_Create_New_Course'
        );

        console.log('✓ Create New Course opened');
        console.log('✓ Screenshot captured');


        // ============================================================
        // STEP 3 - COPY EXISTING COURSE
        // ============================================================

        console.log('');
        console.log('STEP 3: COPY EXISTING COURSE');
        console.log('------------------------------------------------------------');

        await copyCoursePage.selectCopyExistingCourse();

        console.log(
            '✓ Copy one of my existing courses selected'
        );

        //await page.pause();


        // ============================================================
        // STEP 4 - SUBMIT + POPUP OK
        // ============================================================

        console.log('');
        console.log('==========================================');
        console.log('STEP 4: SUBMIT COPY COURSE');
        console.log('==========================================');

        await copyCoursePage.submitCopyCourse();

        await copyCoursePage.waitForCourseDescriptionPage();

        await captureScreenshot(
            page,
            '02_Course_Description'
        );


        // ============================================================
        // STEP 5 - SELECT EXISTING COURSE
        // ============================================================

        console.log('');
        console.log('==========================================');
        console.log('STEP 5: SELECT EXISTING COURSE');
        console.log('==========================================');

        await copyCoursePage.selectExistingCourse(
            'Payroll Accounting (01 Test-01)'
        );

        // ============================================================
        // STEP 6 - ADD NEW CATEGORY
        // ============================================================

        console.log('');
        console.log('STEP 6: ADD NEW CATEGORY');
        console.log('------------------------------------------------------------');

        await copyCoursePage.selectAddNewCategory();

        console.log(
            '✓ Add New category selected'
        );


        // ============================================================
        // STEP 7 - NEW CATEGORY NAME
        // ============================================================

        console.log('');
        console.log('STEP 7: NEW CATEGORY NAME');
        console.log('------------------------------------------------------------');

        await copyCoursePage.enterNewCategoryName(
            'Playwright Automation Category'
        );

        console.log(
            '✓ New Category Name entered'
        );


        // ============================================================
        // STEP 8 - VERIFY COURSE NAME
        // ============================================================

        console.log('');
        console.log('STEP 8: VERIFY COURSE NAME');
        console.log('------------------------------------------------------------');

        await copyCoursePage.verifyCourseName(
            'Payroll Accounting'
        );

        console.log(
            '✓ Course Name auto-populated correctly'
        );


        await captureScreenshot(
            page,
            '03_Course_Details'
        );

        console.log('✓ Screenshot captured');


        // ============================================================
        // TEST COMPLETE
        // ============================================================

        console.log('');
        console.log('============================================================');
        console.log('✓ COPY COURSE TEST COMPLETED');
        console.log('============================================================');
        console.log('');
    });

});