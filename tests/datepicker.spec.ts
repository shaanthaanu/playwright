import { test, expect } from "@playwright/test";

test("datepicker", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/bootstrap-date-picker-demo",
  );

  await page.fill("#birthday", "2025-08-10");

  await expect(page.locator("#birthday")).toHaveValue("2025-08-10");
});
