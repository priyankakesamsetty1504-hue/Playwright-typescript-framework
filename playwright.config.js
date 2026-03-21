"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const dotenv_1 = __importDefault(require("dotenv"));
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
dotenv_1.default.config({
    path: process.env.ENV_NAME ? `./env-files/.env.${process.env.ENV_NAME}` : `./env-files/.env.demo`
});
//console.log("ENV FILE:", envFile);
//console.log("DOTENV PARSED:", result.parsed);
//console.log("BASE_URL:", process.env.BASE_URL);
/**
 * See https://playwright.dev/docs/test-configuration.
 */
exports.default = (0, test_1.defineConfig)({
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
    reporter: [['html', ({ open: 'always' })]],
    /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
    use: {
        /* Base URL to use in actions like `await page.goto('')`. */
        baseURL: process.env.API_BASE_URL,
        extraHTTPHeaders: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="
        },
        actionTimeout: 60000,
        navigationTimeout: 60000,
        locale: 'en-US', // ← forces English
        timezoneId: 'Asia/Kolkata',
        /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        video: 'on-first-retry'
    },
    timeout: 90000,
    expect: {
        timeout: 90000, // ← ADD THIS
    },
    /* Configure projects for major browsers */
    projects: [
        {
            name: 'Setup',
            testMatch: 'global.setup.ts',
            retries: 0,
        },
        {
            name: 'chromium',
            dependencies: ['Setup'],
            use: Object.assign(Object.assign({}, test_1.devices['Desktop Chrome']), { storageState: './playwright/.auth/auth.json' }),
        },
        {
            name: 'firefox',
            dependencies: ['Setup'],
            use: Object.assign(Object.assign({}, test_1.devices['Desktop Firefox']), { storageState: './playwright/.auth/auth.json' }),
        },
        {
            name: 'webkit',
            dependencies: ['Setup'],
            use: Object.assign(Object.assign({}, test_1.devices['Desktop Safari']), { storageState: './playwright/.auth/auth.json' }),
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
