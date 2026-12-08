import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("renders the portfolio hero and selected work", async ({ page }) => {
  await page.goto("./");

  await expect(page.getByRole("heading", { level: 1, name: "Systems that move money, markets, and real-time data." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Different products. Similar engineering questions." })).toBeVisible();
  await expect(page.locator("[data-project-card]")).toHaveCount(4);
});

test("language and theme choices persist after reload", async ({ page }) => {
  await page.goto("./");

  await page.getByRole("button", { name: "Use dark theme" }).click();
  await page.getByRole("button", { name: "Switch language to Ukrainian" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Системи для платежів, ринків і даних у реальному часі." })).toBeVisible();
  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await expect(page.getByRole("heading", { level: 1, name: "Системи для платежів, ринків і даних у реальному часі." })).toBeVisible();
});

test("search and category filters narrow project cards and show an empty state", async ({ page }) => {
  await page.goto("./");

  const search = page.getByRole("searchbox", { name: "Search projects, technologies, or outcomes" });
  await search.fill("jItO");
  await expect(page.locator("[data-project-card]")).toHaveCount(1);
  await expect(page.locator('[data-project-card="apedex"]')).toBeVisible();

  await search.fill("");
  await page.getByRole("button", { name: "Trading" }).click();
  await expect(page.locator('[data-project-card="apedex"]')).toBeVisible();
  await expect(page.locator("[data-project-card]")).toHaveCount(1);
  await page.getByRole("button", { name: "All work" }).click();
  await expect(page.locator("[data-project-card]")).toHaveCount(4);
  await search.fill("not-in-the-portfolio");
  await expect(page.getByRole("heading", { name: "No matching projects" })).toBeVisible();
  await search.fill("");
  await expect(page.locator("[data-project-card]")).toHaveCount(4);
});

test("case studies support deep links, focus return, and browser history", async ({ page }) => {
  await page.goto("./");

  const card = page.locator('[data-project-card="apedex"]');
  const openButton = card.getByRole("button", { name: "Read case study" });
  await openButton.click();
  await expect(page).toHaveURL(/#project-apedex$/);
  await expect(page.locator("#project-detail")).toBeVisible();
  await expect(page.locator("#project-detail").getByRole("heading", { name: "A real-time Solana exchange" })).toBeFocused();

  await page.goBack();
  await expect(page.locator("#project-detail")).toHaveCount(0);
  await expect(openButton).toBeFocused();
  await page.goForward();
  await expect(page.locator("#project-detail")).toBeVisible();
});

test("Download CV returns the exact original CV attachment", async ({ page }) => {
  await page.goto("./");

  const cvLink = page.getByRole("link", { name: "Download CV" }).first();
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    cvLink.click(),
  ]);
  expect(download.suggestedFilename()).toBe("Dmytro-Khokhlov-CV.pdf");

  const downloadedPath = await download.path();
  expect(downloadedPath).toBeTruthy();
  const downloadedBytes = await readFile(downloadedPath!);
  expect(downloadedBytes.subarray(0, 4).toString()).toBe("%PDF");
  expect(createHash("sha256").update(downloadedBytes).digest("hex")).toBe(
    "6c4b6cd9317cca5267c9afdd58051ba880cff0c55e3f31cf8186f49a8bd6d19e",
  );
});

test("the public CV attributes ApeDex to Digwex", async ({ page }) => {
  await page.goto("cv.html");

  await expect(page.getByRole("heading", { level: 1, name: "Dmytro Khokhlov" })).toBeVisible();
  const exchangeRole = page.locator('[data-cv-employer="Digwex"]');
  await expect(exchangeRole).toHaveCount(1);
  await expect(exchangeRole).toContainText("Digwex");
  await expect(exchangeRole).toContainText("ApeDex");
});

test("desktop, tablet, and mobile layouts avoid horizontal overflow", async ({ page }, testInfo) => {
  await page.goto("./");

  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
    await expect(page.locator("main")).toBeVisible();
    const sizes = await page.evaluate(() => ({
      body: document.body.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(sizes.body).toBeLessThanOrEqual(sizes.viewport);
    await page.screenshot({ path: testInfo.outputPath(`portfolio-${width}.png`), fullPage: true });
  }
});

test("mobile navigation opens and closes after an anchor is selected", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");

  await expect(page.locator(".cv-short")).toBeVisible();
  const menu = page.locator(".menu-toggle");
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation").getByRole("link", { name: "Work" }).click();
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
});
