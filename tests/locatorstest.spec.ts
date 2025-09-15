import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/");
});

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await page.screenshot({
      path: `screenshots/${testInfo.title}.png`,
      fullPage: true,
    });
  }
});

test("locatorstest", async ({ page }) => {
  await page.locator("#username").fill("student");
  await page.getByLabel("Password").fill("Password123");
  await page.click("#submit");
  await expect(page).toHaveURL(/.*logged-in-successfully/);
  await expect(
    page.getByText("Congratulations student. You successfully logged in!"),
  ).toBeVisible();
});
