import { test, expect } from "@playwright/test";

test("official-link-open", async ({ page }) => {
  await page.goto("https:\\duckduckgo.com");
  await page.fill('input[name="q"]', "playwright testing");
  await page.press('input[name="q"]', "Enter");
  await page.waitForTimeout(3000);
  //await page.waitForSelector("#links")

  const officialLink = page.locator('a[href*="playwright.dev"]');
  await officialLink.first().click({ force: true });
  await expect(page).toHaveURL(/playwright.dev/);
});
