import { test, expect } from "@playwright/test";

test("disabledradio", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/radiobutton-demo",
  );

  //const disabledradio= page.locator('input[name="prop"][value="RadioButton3"]');

  await expect(
    page.locator('input[name="prop"][value="RadioButton3"]'),
  ).toBeDisabled();

  try {
    await page.check('input[name="prop"][value="RadioButton3"]');
  } catch (error) {
    console.log("radio button is disabled");
  }
});
