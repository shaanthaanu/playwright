import { test, expect } from "@playwright/test";
test("Google Search Test", async ({ page }) => {
  await page.goto("https://www.google.com");
  await page.locator('textarea[name="q"]').fill("Playwright automation");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(3000); // Just to observe the search
  await expect(page).toHaveTitle(/Playwright automation/i);
});
