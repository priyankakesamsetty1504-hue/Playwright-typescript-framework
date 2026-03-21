import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { env } from 'process';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });
// const envFile = process.env.ENV_NAME
//   ? `env-files/.env.${process.env.ENV_NAME}`
//   : 'env-files/.env.dev';

// const result = dotenv.config({
//   path: path.join(process.cwd(), envFile)
// });

// console.log("Loaded ENV:", envFile);
// console.log("SECRET_KEY:", process.env.SECRET_KEY);
dotenv.config({
  path: process.env.ENV_NAME ?`./env-files/.env.${process.env.ENV_NAME}` : `./env-files/.env.demo`

})

//console.log("ENV FILE:", envFile);
//console.log("DOTENV PARSED:", result.parsed);
//console.log("BASE_URL:", process.env.BASE_URL);
/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html',({ open: 'always' })]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: process.env.API_BASE_URL,
    // extraHTTPHeaders: {
    //   'Accept': 'application/json',
    //   'Content-Type': 'application/json',
    //   Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="
    // },
    actionTimeout: 60000,
    navigationTimeout: 60_000,
  locale: 'en-US',           // ← forces English
  timezoneId: 'Asia/Kolkata',

  /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'on-first-retry'
  },
  timeout: 90_000,
  expect: {
    timeout: 90_000,   // ← ADD THIS
  },

  /* Configure projects for major browsers */
  projects: [
    {
     name:'Setup',
     testMatch: 'global.setup.ts',
     retries: 0,
    },
    {
      name: 'chromium',
      dependencies: ['Setup'],
      use: { ...devices['Desktop Chrome'], storageState: './playwright/.auth/auth.json' },
    },

    {
      name: 'firefox',
      dependencies: ['Setup'],
      use: { ...devices['Desktop Firefox'], storageState: './playwright/.auth/auth.json' },
    },

    {
      name: 'webkit',
      dependencies: ['Setup'],
      use: { ...devices['Desktop Safari'], storageState: './playwright/.auth/auth.json' },
    },
    {
      name: 'apiTest',
      testDir: './tests/api-tests',
    }

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
