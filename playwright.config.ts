import { defineConfig, devices } from '@playwright/test';


export default defineConfig( {
  // Global timeout for the entire test suite (in milliseconds)
  globalTimeout: 30 * 60 * 1000, // 30 minutes
  /* Maximum time one test can run for. */
  timeout: 5 * 60 * 1000, //this is five minutes
 
  testDir: './tests',
  testMatch: ["*spec.ts"],
  //testIgnore:'testFileName.spec.ts',   //ignore the test file


  /* Run tests in files in parallel */
  fullyParallel: true,
 
  // Add workers configuration to run multiple browsers in parallel
  workers: 1, // This will run 2 browser instances simultaneously


  // Retry logic (CI: 2 retries, local: no retries)
  //retries:  2 : 0,
 
  reporter: 'html',


  // Folder for test artifacts such as screenshots, video, traces, etc.
  outputDir: `test-results/`,


  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'https://staging.app/',


    headless: true,   // Confirming headless mode is enabled
    //headless: false,   //Browser will show.


    //browserName: "chromium",
    actionTimeout: 20000,
    ignoreHTTPSErrors: true,
    //firefoxUserPrefs: 'true',


    // Updated screenshot configuration for full page on failure
    screenshot: {
      mode: 'only-on-failure',
      fullPage: true
    },


    // Record video only on failure
    video: 'retain-on-failure',


    // Set default viewport size
    viewport: { width: 1280, height: 720 },
    //viewport: null,


    launchOptions: {
      slowMo: 800,
      //args: ["--start-maximized"]
      //args: ["--start-fullscreen"]
    },


    // Geolocation (if needed)
    geolocation: { latitude: 37.7749, longitude: -122.4194 },
    // Locale and timezone
    locale: 'en-US',
    timezoneId: 'America/Los_Angeles',


    trace: 'on-first-retry',
 
  },


  /* Configure projects for major browsers */
  projects: [
    {
      name: 'Chromium Desktop',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'WebKit Desktop',
      use: {
        ...devices['Desktop Safari'],
      },
    },
    {
      name: 'Chromium Mobile',
      use: {
        ...devices['Pixel 5'],
      },
    },
    {
      name: 'WebKit Mobile',
      use: {
        ...devices['iPhone 12'],
      },
    },
  ],
});

