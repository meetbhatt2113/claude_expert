import { defineConfig } from '@playwright/test';
import { fileURLToPath } from 'url';
import { resolve, dirname } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));
const ROOT  = resolve(__dir, '..', '..', '..');   // clude_proj/

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,   // share one server; tests clear localStorage independently
  retries: 1,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: 'http://localhost:7430',
    viewport: { width: 1280, height: 800 },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  webServer: {
    command: 'python -m http.server 7430',
    port: 7430,
    reuseExistingServer: true,
    cwd: ROOT,
  },
});
