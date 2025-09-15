import { defineConfig } from '@playwright/test';


export default defineConfig({
  use: {
    baseURL: 'https://dev.myapp.com',
    headless: false,
  },
  reporter: [['list'], ['html']],
});
