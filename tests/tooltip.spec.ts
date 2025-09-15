import { test, expect } from "@playwright/test";

test("tooltip", async ({ page }) => {
  await page.goto("https://getbootstrap.com/docs/4.0/components/tooltips/");

  const button = page.locator('button[title="Tooltip on top"]');

  await button.scrollIntoViewIfNeeded();

  await button.hover();

  const tooltip = await page.locator(".bd-example-tooltips").textContent();

  console.log("Tooltip shows:", tooltip);
});
