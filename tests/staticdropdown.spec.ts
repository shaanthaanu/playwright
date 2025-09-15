import { test, expect } from "@playwright/test";

test("staticdropdown", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/select-dropdown-demo",
  );
  await page.locator("#select-demo").selectOption("Monday");

  await expect(page.locator("p.selected-value.text-size-14")).toContainText(
    "Monday",
  );
});
