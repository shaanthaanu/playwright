import { test, expect } from "@playwright/test";
test("dynamicdropdown", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/jquery-dropdown-search-demo",
  );

  await page
    .locator('span[aria-labelledby="select2-country-container"]')
    .click();

  await page.locator("input.select2-search__field").nth(0).type("Denmark");

  await page.locator(".select2-results", { hasText: "Denmark" }).click();

  await expect(page.locator("#select2-country-container")).toHaveText(
    "Denmark",
  );

  await page
    .locator("span.select2-selection.select2-selection--multiple")
    .click();

  const statesToSelect = ["California", "Florida", "New York"];

  for (const state of statesToSelect) {
    await page.locator("input.select2-search__field").first().type(state);
    await page
      .locator("li.select2-results__option", { hasText: state })
      .click();

    if (state !== statesToSelect[statesToSelect.length - 1]) {
      await page
        .locator("span.select2-selection.select2-selection--multiple")
        .click();
    }
  }
});
