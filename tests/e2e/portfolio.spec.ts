import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("presents one attributed engineering case and the six provider integrations", async ({ page }) => {
  await page.goto("./");

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("heading", { level: 1, name: "One payment path. One ledger behind every balance change." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Transactional Ledger & Payment Orchestration" })).toBeVisible();
  await expect(page.locator("[data-engineering-case]")).toHaveCount(1);
  await expect(page.locator("[data-project-card]")).toHaveCount(0);
  await expect(page.getByText("ApeDex", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Digwex", { exact: true }).first()).toBeVisible();

  for (const provider of ["Fireblocks", "CCPayment", "PayControl", "Skinify", "Meld", "Mesh"]) {
    await expect(page.locator(".provider-list")).toContainText(provider);
  }
});

test("scenario controls advance the event, ledger, and balance together", async ({ page }) => {
  await page.goto("./");

  const next = page.getByRole("button", { name: "Next event" });
  await next.click();
  await next.click();
  await next.click();
  await expect(page.getByTestId("current-event")).toContainText("Ledger credit posted");
  await expect(page.getByTestId("balance")).toHaveText("USD 1,264.99");
  await expect(page.locator('[data-testid="ledger-entries"] [data-ledger-kind="credit"]')).toHaveCount(1);
  await next.click();
  await expect(page.getByTestId("current-event")).toContainText("User balance updated");

  await page.getByRole("button", { name: "Replay" }).click();
  await expect(page.getByTestId("event-log").locator("li")).toHaveCount(1);
  await expect(page.getByTestId("current-event")).toContainText("Deposit webhook received");
});

test("duplicate webhook leaves one credit and an unchanged balance", async ({ page }) => {
  await page.goto("./");

  await page.getByRole("button", { name: "Duplicate webhook" }).click();
  const next = page.getByRole("button", { name: "Next event" });
  for (let index = 0; index < 8; index += 1) await next.click();

  await expect(page.getByTestId("current-event")).toContainText("Balance unchanged at USD 1,264.99");
  await expect(page.getByTestId("balance")).toHaveText("USD 1,264.99");
  await expect(page.locator('[data-testid="ledger-entries"] [data-ledger-kind="credit"]')).toHaveCount(1);
  await expect(page.getByTestId("event-log").locator('[data-event-id="duplicate-detected"]')).toBeVisible();
});

test("fiat on-ramp waits for txHash correlation before crediting", async ({ page }) => {
  await page.goto("./");

  await page.getByRole("button", { name: "Fiat-to-crypto on-ramp" }).click();
  const next = page.getByRole("button", { name: "Next event" });
  await next.click();
  await next.click();
  await expect(page.getByTestId("current-event")).toContainText("Waiting for crypto deposit");
  await expect(page.getByTestId("balance")).toHaveText("USD 1,240.00");
  await expect(page.getByTestId("ledger-empty")).toBeVisible();

  await next.click();
  await expect(page.getByTestId("current-event")).toContainText("Current event · Crypto provider");
  await expect(page.getByTestId("balance")).toHaveText("USD 1,240.00");
  for (let index = 0; index < 4; index += 1) await next.click();
  await expect(page.getByTestId("current-event")).toContainText("User balance updated");
  await expect(page.getByTestId("balance")).toHaveText("USD 1,360.00");
  await expect(page.locator('[data-testid="ledger-entries"] [data-ledger-kind="credit"]')).toHaveCount(1);
});

test("withdrawal verifies, reserves, pays once, and ignores a duplicate payout", async ({ page }) => {
  await page.goto("./");

  await page.getByRole("button", { name: "Protected withdrawal" }).click();
  const next = page.getByRole("button", { name: "Next event" });
  await expect(page.getByTestId("current-event")).toContainText("Current event · User");
  await next.click();
  await expect(page.getByTestId("current-event")).toContainText("Current event · OTP verification");
  await expect(page.getByTestId("current-event")).toContainText("OTP verified");
  await expect(page.getByTestId("reserved-balance")).toHaveText("USD 0.00");
  await next.click();
  await expect(page.getByTestId("current-event")).toContainText("USD 180.00 reserved");
  await expect(page.getByTestId("balance")).toHaveText("USD 1,240.00");
  await expect(page.getByTestId("available-balance")).toHaveText("USD 1,060.00");
  await expect(page.getByTestId("reserved-balance")).toHaveText("USD 180.00");

  for (let index = 0; index < 7; index += 1) await next.click();
  await expect(page.getByTestId("current-event")).toContainText("Duplicate payout ignored");
  await expect(page.getByTestId("balance")).toHaveText("USD 1,060.00");
  await expect(page.locator('[data-testid="ledger-entries"] [data-ledger-kind="debit"]')).toHaveCount(1);
});

test("language and theme choices persist after reload", async ({ page }) => {
  await page.goto("./");

  await page.getByRole("button", { name: "Use light theme" }).click();
  await page.getByRole("button", { name: "Switch language to Ukrainian" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await expect(page.getByRole("heading", { level: 1, name: /Єдиний платіжний потік/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Успішний депозит" })).toBeVisible();
  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await expect(page.getByRole("heading", { level: 1, name: /Єдиний платіжний потік/ })).toBeVisible();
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

test("desktop, tablet, and mobile layouts avoid horizontal overflow", async ({ page }, testInfo) => {
  await page.goto("./");

  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
    await expect(page.locator("main")).toBeVisible();
    const sizes = await page.evaluate(() => ({
      body: document.body.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(sizes.body).toBeLessThanOrEqual(sizes.viewport);
    await page.screenshot({ path: testInfo.outputPath("portfolio-" + width + ".png"), fullPage: true });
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

test("reduced-motion mode keeps payment controls usable without animated transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");

  const transitionDuration = await page.locator(".flow-node-mark").first().evaluate((element) => {
    const duration = getComputedStyle(element).transitionDuration.split(",")[0].trim();
    return duration.endsWith("ms") ? Number.parseFloat(duration) / 1000 : Number.parseFloat(duration);
  });
  expect(transitionDuration).toBeLessThan(0.001);
  await page.getByRole("button", { name: "Next event" }).click();
  await expect(page.getByTestId("current-event")).toContainText("Provider event normalized");
});
