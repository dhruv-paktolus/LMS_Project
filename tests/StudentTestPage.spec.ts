import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { CourseMenu } from '../pages/CourseMenu';
import {
    StudentTestPage,
    ViewAsStudentPage
} from '../pages/ViewAsStudentPage';

test.setTimeout(180000);

test(
    'View As Student - Complete Test Flow',
    async ({ page }) => {

        // ============================================================
        // STEP 1 - COURSE MENU
        // ============================================================

        const loginPage = new LoginPage(page);
        const courseMenu = new CourseMenu(page);

        console.log('');
        console.log('========================================');
        console.log('STEP 1 - COURSE MENU');
        console.log('========================================');

        await loginPage.navigateTo();
        await loginPage.login();
        await courseMenu.openGradebook();

        // ============================================================
        // STEP 2 - VIEW AS STUDENT
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 2 - VIEW AS STUDENT');
        console.log('========================================');

        const viewAsStudentPage =
            new ViewAsStudentPage(page);

        /*
         * IMPORTANT:
         *
         * View As Student opens a NEW TAB.
         *
         * clickViewAsStudent() returns the new Page object.
         */

        const studentPage =
            await viewAsStudentPage.clickViewAsStudent();

        // ============================================================
        // STEP 3 - STUDENT TEST PAGE
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 3 - STUDENT TEST PAGE');
        console.log('========================================');

        /*
         * The StudentTestPage is created using the NEW TAB.
         *
         * From this point onward all automation runs on studentPage.
         */

        const studentTestPage =
            new StudentTestPage(studentPage);

        // ============================================================
        // STEP 4 - OPEN TEST
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 4 - OPEN TEST');
        console.log('========================================');

        await studentTestPage.clickTests();

        await studentTestPage.clickStart();

        // ============================================================
        // STEP 5 - START TEST
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 5 - START TEST');
        console.log('========================================');

        await studentTestPage.clickStartTest();

        // ============================================================
        // STEP 6 - Prior year's gross wages 
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 6 - Prior year\'s gross wages ');
        console.log('========================================');

        await studentTestPage.selectBit();

        await studentTestPage.clickNext(
            '06_Next_After_Prior year\'s gross wages .png'
        );

        // ============================================================
        // STEP 7 - State government workers 
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 7 - State government workers ');
        console.log('========================================');

        await studentTestPage.selectIncentivePlan();

        await studentTestPage.clickNext(
            '08_Next_After_State_government_workers.png'
        );

        // ============================================================
        // STEP 8 - 150%
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 8 - 150%');
        console.log('========================================');

        await studentTestPage.selectSickPay();

        await studentTestPage.clickNext(
            '10_Next_After_150%.png'
        );

        // ============================================================
        // STEP 9 - Landscaper (bagging leaves) 
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 9 - Landscaper (bagging leaves) ');
        console.log('========================================');

        await studentTestPage.selectNondiscretionary();

        await studentTestPage.clickNext(
            '12_Next_After_Landscaper_(bagging_leaves).png'
        );

        // ============================================================
        // STEP 10 - SUBMIT
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 10 - SUBMIT');
        console.log('========================================');

        await studentTestPage.clickSubmit();

        // ============================================================
        // STEP 11 - VIEW RESULT
        // ============================================================

        console.log('');
        console.log('========================================');
        console.log('STEP 11 - VIEW RESULT');
        console.log('========================================');

        const score =
            await studentTestPage.clickViewResult();

        console.log('');
        console.log('========================================');
        console.log(`TEST RESULT SCORE: ${score ?? 'NOT FOUND'}`);
        console.log('========================================');
        console.log('');
    }
);