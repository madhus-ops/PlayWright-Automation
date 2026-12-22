import { defineConfig, devices } from '@playwright/test';
import { env } from './utils/env';

const browserDevices = {
  chromium: devices['Desktop Chrome'],
  firefox: devices['Desktop Firefox'],
  webkit: devices['Desktop Safari'],
} as const;

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  expect: {
    timeout: 5000,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    [
      './reporters/ExtentReporter.ts',
      {
        outputFile: 'extent-report/index.html',
        title: 'Playwright Extent Report',
      },
    ],
  ],
  use: {
    baseURL: env.baseUrl,
    headless: !!process.env.CI,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    ...env.browsers.map((name) => {
      const device = browserDevices[name as keyof typeof browserDevices];
      if (!device) {
        throw new Error(`Unknown browser "${name}" in BROWSERS. Use chromium, firefox or webkit.`);
      }
      return {
        name,
        use: { ...device },
        dependencies: ['setup'],
        testIgnore: /.*\.setup\.ts/,
      };
    }),
  ],
});
