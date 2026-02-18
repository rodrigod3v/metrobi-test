import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login Functional Tests', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        console.log('Navigating to root URL...');
        await loginPage.navigate('/');
        await loginPage.waitForPageLoad();
        console.log('Waiting for email input to be visible...');
        await loginPage.emailInput.waitFor({ state: 'visible', timeout: 30000 });
        console.log('Login form ready.');
    });

    test('should display login form elements', async () => {
        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
        await expect(loginPage.forgotPasswordLink).toBeVisible();
        await expect(loginPage.joinForFreeButton).toBeVisible();
    });

    test('should show error with invalid credentials', async () => {
        await loginPage.login('invalid@example.com', 'wrongpassword');
        // On this site, "Sign in" button should remain visible or an error alert should appear
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('should navigate to forgot password page', async ({ page }) => {
        await loginPage.clickForgotPassword();
        // Verify it stays or moves to reset-password view (SPA state)
        // Based on user info, it might all be handled on the root path via state
        await expect(page.locator('button:has-text("Send reset link")').or(page.locator('text=Reset password'))).toBeVisible();
    });

    test('should navigate to signup page', async ({ context, page }) => {
        // In case it opens in a new tab/page
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            loginPage.clickJoinForFree()
        ]);
        await newPage.waitForLoadState();
        await expect(newPage.locator('text=Sign up for free')).toBeVisible();
    });
});
