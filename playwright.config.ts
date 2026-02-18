import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: 'html',
    use: {
        baseURL: 'https://test-deliver.metrobi.com',
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'on-first-retry',
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'functional',
            testDir: './tests/functional',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'performance',
            testDir: './tests/non-functional',
            testMatch: /.*performance\.spec\.ts/,
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'accessibility',
            testDir: './tests/non-functional',
            testMatch: /.*a11y\.spec\.ts/,
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});
