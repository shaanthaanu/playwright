import { test, expect } from "@playwright/test";
import { beforeEach } from "node:test";

test.beforeEach(async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/checkbox-demo",
  );
});

test("checkall", async ({ page }) => {
  await page.getByRole("button", { name: "Check All" }).click();

  const checkboxes = page.locator(
    '.flex.gap-30.flex-wrap input[type="checkbox"]',
  );

  const count = await checkboxes.count();

  for (let i = 0; i < count; i++) {
    await expect(checkboxes.nth(i)).toBeChecked();
  }
});
