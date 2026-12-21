import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3210';
export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL, screenshot: 'on' },
  webServer: { command: 'npm start -- -H 127.0.0.1 -p 3210', url: baseURL },
});
