import { test, expect } from "@playwright/test";

test("checkboxclick", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/checkbox-demo",
  );
  await page.check("input[type='checkbox']");

  await expect(
    page.locator('p[style*="color: green"]:has-text("Checked")'),
  ).toBeVisible();

  const checkboxes = page.locator(
    '.flex.gap-30.flex-wrap input[type="checkbox"]',
  );

  const count = await checkboxes.count();
  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).check();
    await expect(checkboxes.nth(i)).toBeChecked();
  }
});
