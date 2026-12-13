import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:3219'

export default defineConfig({
  testDir: './tests/browser',
  use: { baseURL, serviceWorkers: 'block', channel: process.env.PLAYWRIGHT_CHANNEL || undefined },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3219',
    url: baseURL,
    reuseExistingServer: false,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 } } },
  ],
})
