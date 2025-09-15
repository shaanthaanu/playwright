import { test, expect } from "@playwright/test";

test("alerthandle", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/javascript-alert-box-demo",
  );

  page.once("dialog", async (dialog) => {
    console.log("alert message: ", dialog.message());
    await dialog.accept();
  });

  await page.locator("button.btn-dark", { hasText: "Click Me" }).nth(0).click();
  await page.waitForTimeout(2000);
});
