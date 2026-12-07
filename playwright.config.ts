import { defineConfig } from "@playwright/test";

const basePath = process.env.PLAYWRIGHT_BASE_PATH ?? "/";
const pathSegments = basePath.split("/").filter(Boolean);
const normalizedBasePath = pathSegments.length ? `/${pathSegments.join("/")}/` : "/";
const baseURL = `http://127.0.0.1:4173${normalizedBasePath}`;
const command = process.env.PORTFOLIO_PREVIEW === "1"
  ? "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort"
  : "npm run dev -- --host 127.0.0.1 --port 4173 --strictPort";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL,
    viewport: { width: 1440, height: 1000 },
    colorScheme: "light",
    trace: "retain-on-failure",
  },
  webServer: {
    command,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
