import { test, expect } from '@playwright/test';

test.describe('Performance Benchmarks', () => {
    test('login page load time', async ({ page }) => {
        const start = Date.now();
        await page.goto('/login');
        await page.waitForLoadState('load');
        const end = Date.now();

        const duration = end - start;
        console.log(`Login page load duration: ${duration}ms`);

        // Threshold of 3 seconds for initial load
        expect(duration).toBeLessThan(3000);
    });

    test('measure navigation timing', async ({ page }) => {
        await page.goto('/login');
        const navigationTiming = await page.evaluate(() => JSON.stringify(window.performance.timing));
        const timing = JSON.parse(navigationTiming);

        const pageLoadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`Page Load Time (Performance API): ${pageLoadTime}ms`);

        expect(pageLoadTime).toBeLessThan(3000);
    });
});
