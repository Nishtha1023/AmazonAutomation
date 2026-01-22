import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";

const testDir = defineBddConfig({
  features: ["Features/**/*.feature"],
  steps: ["Steps/**/*.ts", "Fixtures/**/*.ts"],
  outputDir: "Tests",
});

export default defineConfig({
  testDir,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 4,
  reporter: [
    [`html`, { open: `never` }],
    [`junit`, { outputFile: `test-results/e2e-junit-results.xml` }],
  ],
  timeout: 15 * 60 * 1000,
  expect: { timeout: 15 * 1000 },
  use: {
    actionTimeout: 60 * 1000,
    navigationTimeout: 3.5 * 60 * 1000,
    launchOptions: {
      args: [`--allow-scripts`, `--start-maximized`],
    },
    permissions: ["microphone", "camera", "clipboard-read", "clipboard-write"],
    ignoreHTTPSErrors: true,
    trace: "on-first-retry",
    video: "retain-on-failure",
    headless: false,
    screenshot: "on",
    
  },
  projects: [
    {
      name: `Google Chrome`,
      use: {
        ...devices[`Desktop Chrome`],
        channel: `chrome`,
      },
    },
  ],
});
 