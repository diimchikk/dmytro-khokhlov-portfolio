import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("presents anonymous capability stories with larger readable copy", async ({ page }) => {
  await page.goto("./");

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("heading", { level: 1, name: "Systems that keep their promises." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Money movement, with a ledger that holds" })).toBeVisible();
  await expect(page.locator("[data-engineering-case]")).toHaveCount(4);
  await expect(page.locator("[data-project-card]")).toHaveCount(0);
  const main = page.locator("main");
  for (const name of ["ApeDex", "Digwex", "Evoverse", "DrumN", "Fireblocks", "CCPayment", "PayControl", "Meld", "Mesh", "DK—", "Designed and built with care in Vilnius."]) {
    await expect(main).not.toContainText(name);
  }
  await expect(page.locator(".site-footer")).not.toContainText("DK—");
  await expect(page.locator(".case-capabilities li").first()).toHaveCSS("font-size", "14px");
});

test("scenario controls advance the event, ledger, and balance together", async ({ page }) => {
  await page.goto("./");

  const next = page.getByRole("button", { name: "Next event" });
  await next.click();
  await next.click();
  await next.click();
  await next.click();
  await expect(page.getByTestId("current-event")).toContainText("Ledger credit posted");
  await expect(page.getByTestId("balance")).toHaveText("USD 1,264.99");
  await expect(page.locator('[data-testid="ledger-entries"] [data-ledger-kind="credit"]')).toHaveCount(1);
  await next.click();
  await expect(page.getByTestId("current-event")).toContainText("User balance updated");

  await page.getByTestId("payment-demo").getByRole("button", { name: "Replay", exact: true }).click();
  await expect(page.getByTestId("event-log").locator("li")).toHaveCount(1);
  await expect(page.getByTestId("current-event")).toContainText("Deposit initiated");
});

test("duplicate webhook leaves one credit and an unchanged balance", async ({ page }) => {
  await page.goto("./");

  await page.getByRole("button", { name: "Duplicate webhook" }).click();
  const next = page.getByRole("button", { name: "Next event" });
  for (let index = 0; index < 9; index += 1) await next.click();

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

test("viewport playback starts on entry, pauses offscreen, and resumes on re-entry", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 650 });
  await page.goto("./");
  const demo = page.getByTestId("payment-demo");
  const currentEvent = page.getByTestId("current-event");
  await expect(demo.getByRole("button", { name: "Play", exact: true })).toBeVisible();

  await demo.scrollIntoViewIfNeeded();
  await expect(demo.getByRole("button", { name: "Pause" })).toBeVisible();
  await expect.poll(async () => Number(await currentEvent.getAttribute("data-step-index"))).toBeGreaterThan(0);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(demo.getByRole("button", { name: "Play", exact: true })).toBeVisible();
  const pausedAt = Number(await currentEvent.getAttribute("data-step-index"));
  await page.waitForTimeout(1650);
  await expect(currentEvent).toHaveAttribute("data-step-index", String(pausedAt));

  await demo.scrollIntoViewIfNeeded();
  await expect(demo.getByRole("button", { name: "Pause" })).toBeVisible();
  await expect.poll(async () => Number(await currentEvent.getAttribute("data-step-index"))).toBeGreaterThan(pausedAt);
});

test("manual pause takes ownership and keeps playback paused after re-entry", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 650 });
  await page.goto("./");
  const demo = page.getByTestId("payment-demo");
  const currentEvent = page.getByTestId("current-event");
  await demo.scrollIntoViewIfNeeded();
  await demo.getByRole("button", { name: "Pause" }).click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await demo.scrollIntoViewIfNeeded();
  await expect(demo.getByRole("button", { name: "Play", exact: true })).toBeVisible();

  const pausedAt = Number(await currentEvent.getAttribute("data-step-index"));
  await page.waitForTimeout(1650);
  await expect(currentEvent).toHaveAttribute("data-step-index", String(pausedAt));
  await demo.getByRole("button", { name: "Play", exact: true }).click();
  await expect(demo.getByRole("button", { name: "Pause" })).toBeVisible();
  await expect.poll(async () => Number(await currentEvent.getAttribute("data-step-index"))).toBeGreaterThan(pausedAt);
});

test("partner event trace demonstrates tenant-scoped deduplication", async ({ page }) => {
  await page.goto("./");
  const demo = page.locator('[data-story="partner-events"]');
  await demo.scrollIntoViewIfNeeded();
  await expect(demo.getByRole("button", { name: /Redelivery is skipped/ })).toBeVisible();
  await demo.getByRole("button", { name: /Redelivery is skipped/ }).click();
  const next = demo.getByRole("button", { name: "Next step" });
  await next.click();
  await next.click();
  await expect(demo.getByTestId("process-current-event")).toContainText("Claim is already done");
  await next.click();
  await expect(demo.getByTestId("process-current-event")).toContainText("No second insert");
  await expect(demo.getByTestId("trace-state").locator(".trace-state-row").nth(0)).toContainText("1");
});

test("trade trace shows the configured regular RPC fallback", async ({ page }) => {
  await page.goto("./");
  const demo = page.locator('[data-story="trade-execution"]');
  await demo.scrollIntoViewIfNeeded();
  const fallback = demo.getByRole("button", { name: /Bundle error/ });
  await expect(fallback).toBeVisible();
  await fallback.click();
  const next = demo.getByRole("button", { name: "Next step" });
  for (let index = 0; index < 4; index += 1) await next.click();
  await expect(demo.getByTestId("process-current-event")).toContainText("Caller sees the fallback result");
  await expect(demo.getByTestId("trace-state")).toContainText("FALLBACK USED");
  await expect(demo.getByTestId("trace-state")).toContainText("Yes");
});

test("map trace expands a cluster into an individual profile preview", async ({ page }) => {
  await page.goto("./");
  const demo = page.getByTestId("map-demo");
  await demo.scrollIntoViewIfNeeded();
  await demo.getByRole("button", { name: "Select cluster" }).first().click();
  await expect(demo.getByTestId("map-current-event")).toContainText("Cluster bounds fitted");
  await expect(demo.getByTestId("map-state")).toContainText("18");
  await demo.getByRole("button", { name: "Open profile preview" }).click();
  await expect(demo.getByTestId("map-profile-preview")).toBeVisible();
  await expect(demo.getByTestId("map-current-event")).toContainText("Profile preview opened");
});

test("language and theme choices persist after reload", async ({ page }) => {
  await page.goto("./");

  await page.getByRole("button", { name: "Use light theme" }).click();
  await page.getByRole("button", { name: "Switch language to Ukrainian" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await expect(page.getByRole("heading", { level: 1, name: /Системи, що виконують/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Успішний депозит" })).toBeVisible();
  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await expect(page.getByRole("heading", { level: 1, name: /Системи, що виконують/ })).toBeVisible();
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
  await expect(page.getByTestId("current-event")).toContainText("Deposit webhook received");
});
