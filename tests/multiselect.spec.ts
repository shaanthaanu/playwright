import { test, expect } from "@playwright/test";

test("multiselect", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/select-dropdown-demo",
  );
  await page.selectOption("#multi-select", ["Ohio", "Texas"]);
  await page.click("#printMe");
  await expect(page.getByText("First selected option is :")).toBeVisible();
  await page.click("#printAll");
  await expect(page.getByText("Last selected option is :")).toBeVisible();
});
