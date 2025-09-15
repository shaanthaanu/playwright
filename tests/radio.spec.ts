import { test, expect } from "@playwright/test";

test("radio", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/radiobutton-demo",
  );

  await page.waitForTimeout(5000);

  await page.check('input[name="optradio"][value="Female"]');
  await expect(
    page.locator('input[name="optradio"][value="Female"]'),
  ).toBeChecked();

  await page.click("#buttoncheck");

  await expect(page.locator("p.radiobutton")).toContainText("is checked");
});
