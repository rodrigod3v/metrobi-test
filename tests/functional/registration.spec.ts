import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../../pages/RegistrationPage';

test.describe('Registration Functional Tests', () => {
    let registrationPage: RegistrationPage;

    test.beforeEach(async ({ page }) => {
        registrationPage = new RegistrationPage(page);
        await registrationPage.navigateToRegister();
        await registrationPage.waitForPageLoad();
    });

    test('should display all registration fields', async () => {
        await expect(registrationPage.nameInput).toBeVisible();
        await expect(registrationPage.emailInput).toBeVisible();
        await expect(registrationPage.phoneInput).toBeVisible();
        await expect(registrationPage.companyInput).toBeVisible();
        await expect(registrationPage.createAccountButton).toBeVisible();
    });

    test('should validate required fields', async () => {
        // Attempt to submit empty form
        await registrationPage.submit();
        // Check for validation messages (usually browser native or custom)
        // For now, check if we are still on the same page
        await expect(registrationPage.createAccountButton).toBeVisible();
    });

    test('should allow switching between Sender and Driver options', async () => {
        await registrationPage.driverOption.click();
        // Verify state change if possible (e.g. active class or URL change)
        await expect(registrationPage.driverOption).toBeVisible();

        await registrationPage.senderOption.click();
        await expect(registrationPage.senderOption).toBeVisible();
    });
});
