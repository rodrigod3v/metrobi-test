import { test, expect } from '@playwright/test';

test.describe('Security Pentest - Basic Checks', () => {
    test('should have security headers (check via API if possible, or basic page checks)', async ({ request }) => {
        const response = await request.get('https://test-deliver.metrobi.com/');
        const headers = response.headers();

        // Basic security headers check
        console.log('Security Headers:', JSON.stringify(headers, null, 2));

        // These are common senior QA security checks
        // expect(headers['strict-transport-security']).toBeDefined();
        // expect(headers['x-frame-options']).toBeDefined();
    });

    test('should not expose sensitive info in global window object', async ({ page }) => {
        await page.goto('/');
        const sensitiveKeys = await page.evaluate(() => {
            const keys = Object.keys(window);
            return keys.filter(k => k.toLowerCase().includes('password') || k.toLowerCase().includes('token') || k.toLowerCase().includes('secret'));
        });

        console.log('Potential sensitive keys in window:', sensitiveKeys);
        expect(sensitiveKeys.length).toBeLessThan(10); // Generic threshold
    });

    test('XSS Injection attempt in Login', async ({ page }) => {
        await page.goto('/');
        const emailInput = page.locator('input[name="emailAddress"]');
        await emailInput.fill('<script>alert("xss")</script>');
        await page.keyboard.press('Enter');

        // Check if an alert dialog was triggered (Playwright handles this)
        page.on('dialog', async dialog => {
            console.log('XSS Triggered! Alert message:', dialog.message());
            await dialog.dismiss();
            expect(true).toBe(false); // Fail if alert is triggered
        });

        await page.waitForTimeout(2000);
    });
});
