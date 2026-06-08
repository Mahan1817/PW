import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: 'https://www.saucedemo.com',

    headless: false,

    screenshot: 'only-on-failure',

    trace: 'on-first-retry',

    video: 'retain-on-failure'
  },

  reporter: [
    ['html'],
    ['list']
  ]
});