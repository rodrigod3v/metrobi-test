import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Audits', () => {
    test('login page should be accessible', async ({ page }) => {
        await page.goto('/login');
        await page.waitForLoadState('networkidle');

        // Inject axe and check for violations
        const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

        expect(accessibilityScanResults.violations).toEqual([]);
    });

    test('signup page should be accessible', async ({ page }) => {
        await page.goto('/signup');
        await page.waitForLoadState('networkidle');

        const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

        expect(accessibilityScanResults.violations).toEqual([]);
    });
});
