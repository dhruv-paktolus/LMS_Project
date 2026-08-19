import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CourseMenu } from '../pages/CourseMenu';

test.setTimeout(180000);

test.describe('LMS - Course Menu Module', () => {

    test('Gradebook -> Course Menu Validation', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const courseMenu = new CourseMenu(page);


        // ============================================================
        // COMMON SCREENSHOT FUNCTION
        // ============================================================

        async function takeScreenshot(
            name: string
        ) {

            await page.waitForLoadState(
                'domcontentloaded'
            );

            await page.waitForTimeout(1000);

            await page.screenshot({
                path: `screenshots/${name}.png`,
                fullPage: true
            });

            console.log(
                `✓ Screenshot saved: screenshots/${name}.png`
            );
        }


        // ============================================================
        // STEP 1 - LOGIN
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 1: LOGIN'
        );
        console.log(
            '================================================'
        );

        await loginPage.navigateTo();

        await loginPage.login();

        console.log(
            '✓ Login successful'
        );


        // ============================================================
        // STEP 2 - OPEN GRADEBOOK
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 2: OPEN GRADEBOOK'
        );
        console.log(
            '================================================'
        );

        await courseMenu.openGradebook();

        await takeScreenshot(
            '01_Gradebook'
        );


        // ============================================================
        // STEP 3 - ADD COLUMN
        // Popup
        // Click → Wait → Screenshot → Close
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 3: ADD COLUMN'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickAddColumn();

        await courseMenu.closePopupWithScreenshot(
            '02_Add_Column'
        );


        // ============================================================
        // STEP 4 - CONFIGURE CATEGORIES
        // Popup
        // Click → Wait → Screenshot → Close
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 4: CONFIGURE CATEGORIES'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickConfigureCategories();

        await courseMenu.closePopupWithScreenshot(
            '03_Configure_Categories'
        );


        // ============================================================
        // STEP 5 - CONFIGURE FINAL GRADE
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 5: CONFIGURE FINAL GRADE'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickConfigureFinalGrade();

        await takeScreenshot(
            '04_Configure_Final_Grade'
        );


        // ============================================================
        // STEP 6 - DOWNLOAD
        // Popup
        // Click → Wait → Screenshot → Close
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 6: DOWNLOAD'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickDownload();

        await courseMenu.closePopupWithScreenshot(
            '05_Download'
        );


        // ============================================================
        // STEP 7 - STUDENT ACTIVITY REPORT
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 7: STUDENT ACTIVITY REPORT'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickStudentActivityReport();

        await takeScreenshot(
            '06_Student_Activity_Report'
        );


        // ============================================================
        // STEP 8 - PRINT GRADEBOOK
        // Popup
        // Click → Wait → Screenshot → Close
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 8: PRINT GRADEBOOK'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickPrintGradebook();

        await courseMenu.closePopupWithScreenshot(
            '07_Print_Gradebook'
        );


        // ============================================================
        // STEP 9 - ASSIGNMENTS
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 9: ASSIGNMENTS'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickAssignments();

        await takeScreenshot(
            '08_Assignments'
        );


        // ============================================================
        // STEP 10 - TESTS
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 10: TESTS'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickTests();

        await takeScreenshot(
            '09_Tests'
        );


        // ============================================================
        // STEP 11 - MANAGE
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 11: MANAGE'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickManage();

        await takeScreenshot(
            '10_Manage'
        );


        // ============================================================
        // STEP 12 - EDIT COURSE DESCRIPTION
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 12: EDIT COURSE DESCRIPTION'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickEditCourseDescription();

        await takeScreenshot(
            '11_Edit_Course_Description'
        );


        // ============================================================
        // STEP 13 - ENROLLED STUDENTS
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 13: ENROLLED STUDENTS'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickEnrolledStudents();

        await takeScreenshot(
            '12_Enrolled_Students'
        );


        // ============================================================
        // STEP 14 - ADD STUDENT
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 14: ADD STUDENT'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickAddStudent();

        await page.screenshot({
            path: 'screenshots/13_Add_Student.png',
            fullPage: true
        });

        console.log(
            '✓ Add Student popup opened'
        );


        // ============================================================
        // STEP 15 - CONFIRM EMAIL
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 15: CONFIRM EMAIL'
        );
        console.log(
            '================================================'
        );

        await courseMenu.enterConfirmEmail(
            'test99@yopmail.com'
        );

        await page.screenshot({
            path: 'screenshots/14_Confirm_Email.png',
            fullPage: true
        });

        console.log(
            '✓ Confirm email entered'
        );


        // ============================================================
        // STEP 16 - CONTINUE
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 16: CONTINUE TO STUDENT FORM'
        );
        console.log(
            '================================================'
        );

        await courseMenu.continueAddStudent();

        await page.screenshot({
            path: 'screenshots/15_Add_Student_Form.png',
            fullPage: true
        });

        console.log(
            '✓ Full Add Student form opened'
        );


        // ============================================================
        // STEP 17 - ENTER STUDENT DETAILS
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 17: ENTER STUDENT DETAILS'
        );
        console.log(
            '================================================'
        );

        await courseMenu.enterStudentDetails(
            'Test',
            'Student',
            'Test@12345',
            'Indore',
            'AUTO001'
        );

        await page.screenshot({
            path: 'screenshots/16_Student_Details.png',
            fullPage: true
        });

        console.log(
            '✓ Student details entered'
        );

        // ============================================================
        // STEP 18 - TRIAL ACCESS
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 18: TRIAL ACCESS'
        );
        console.log(
            '================================================'
        );

        await courseMenu.selectTrialAccess();

        await page.screenshot({
            path: 'screenshots/17_Trial_Access.png',
            fullPage: true
        });

        console.log(
            '✓ Trial Access selected'
        );


        await courseMenu.clickCreateStudent();


        // ============================================================
        // STEP 19 - COURSE BACKUP
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 19: COURSE BACKUP'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickCourseBackup();

        await takeScreenshot(
            '16_Course_Backup'
        );


        // ============================================================
        // STEP 20 - DELETE / RESET COURSE
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 20: DELETE / RESET COURSE'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickDeleteResetCourse();

        await takeScreenshot(
            '17_Delete_Reset_Course'
        );


        // ============================================================
        // STEP 21 - RESTORE COURSES
        // Only Click
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 21: RESTORE COURSES'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickRestoreCourses();

        await takeScreenshot(
            '18_Restore_Courses'
        );


        // ============================================================
        // STEP 22 - EDIT CONTENT
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 22: EDIT CONTENT'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickEditContent();

        await takeScreenshot(
            '19_Edit_Content'
        );


        // ============================================================
        // STEP 23 - PAYROLL ACCOUNTING CONTENT
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 23: PAYROLL ACCOUNTING CONTENT'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickPayrollAccountingContent();

        await takeScreenshot(
            '20_Payroll_Accounting_Content'
        );


        // ============================================================
        // STEP 24 - CHAPTERS 1-8
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 24: CHAPTERS 1-8'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickChaptersOneToEight();

        await takeScreenshot(
            '21_Chapters_1-8'
        );


        // ============================================================
        // STEP 25 - CHAPTER 1
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            'STEP 25: CHAPTER 1'
        );
        console.log(
            '================================================'
        );

        await courseMenu.clickAllChapters();

        await takeScreenshot(
            '22_All_Chapters'
        );


        // ============================================================
        // COMPLETE
        // ============================================================

        console.log('');
        console.log(
            '================================================'
        );
        console.log(
            '✓ COURSE MENU VALIDATION COMPLETED'
        );
        console.log(
            '================================================'
        );

    });

});