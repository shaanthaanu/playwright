import { test, expect } from "@playwright/test";

test("confirmalert", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/javascript-alert-box-demo",
  );

  page.once("dialog", async (dialog) => {
    console.log("message: ", dialog.message());
    await dialog.accept("hi from shaan");
  });

  await page.locator("button.btn-dark", { hasText: "Click Me" }).nth(2).click();

  await page.waitForTimeout(2000);
});
