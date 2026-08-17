import { defineConfig } from '@playwright/test';
import { ENV } from './config/env';

export default defineConfig({

  testDir: './tests',

  timeout: 180000,

  fullyParallel: false,

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  use: {
    baseURL: ENV.BASE_URL,

    viewport: null,

    actionTimeout: 120000,

    navigationTimeout: 120000,

    trace: 'retain-on-failure',

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',

      use: {
        browserName: 'chromium',

        launchOptions: {
          args: [
            '--start-maximized'
          ]
        }
      }
    }
  ]
});