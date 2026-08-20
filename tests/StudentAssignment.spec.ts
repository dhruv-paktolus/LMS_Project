import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CourseMenu } from '../pages/CourseMenu';
import { StudentAssignmentPage } from '../pages/StudentAssignmentPage';

test.setTimeout(180000);

test.describe('Student Assignment Submission', () => {

	test('View As Student - Submit Payroll Accounting assignment', async ({ page }) => {

		const loginPage = new LoginPage(page);
		const courseMenu = new CourseMenu(page);

		// ============================================================
		// STEP 1 - LOGIN AND OPEN THE TARGET COURSE
		// ============================================================

		console.log('');
		console.log('================================================');
		console.log('STEP 1: LOGIN AND OPEN PAYROLL ACCOUNTING');
		console.log('================================================');

		await loginPage.navigateTo();
		await loginPage.login();
		await courseMenu.openGradebook();

		// ============================================================
		// STEP 2 - OPEN VIEW AS STUDENT IN A NEW TAB
		// ============================================================

		console.log('');
		console.log('================================================');
		console.log('STEP 2: VIEW AS STUDENT');
		console.log('================================================');

		// View As Student opens a new browser tab.
		const studentPage = await new StudentAssignmentPage(page)
			.clickViewAsStudent();
		const assignmentPage = new StudentAssignmentPage(studentPage);

		// ============================================================
		// STEP 3 - OPEN CT 1-1 EXAMINE THE E-VERIFY SYSTEM (TESTING)
		// ============================================================

		console.log('');
		console.log('================================================');
		console.log(
			'STEP 3: OPEN CT 1-1 EXAMINE THE E-VERIFY SYSTEM (TESTING)'
		);
		console.log('================================================');

		await assignmentPage.clickAssignments();
		const assignmentStarted = await assignmentPage.openAssignment();

		// A submitted attempt opens View Submission instead of the editor.
		if (!assignmentStarted) {
			return;
		}

		// ============================================================
		// STEP 4 - ENTER THE ASSIGNMENT RESPONSE
		// ============================================================

		console.log('');
		console.log('================================================');
		console.log('STEP 4: ENTER ASSIGNMENT DESCRIPTION');
		console.log('================================================');

		// The page object handles the TinyMCE iframe editor.
		await assignmentPage.enterDescription(
			'Playwright automation testing'
		);

		// ============================================================
		// STEP 5 - SUBMIT AND CONFIRM
		// ============================================================

		console.log('');
		console.log('================================================');
		console.log('STEP 5: SUBMIT ASSIGNMENT');
		console.log('================================================');

		// The first click opens the confirmation popup.
		await assignmentPage.submitAssignment();

		// The second click confirms the final submission.
		await assignmentPage.confirmSubmission();
	});
});

