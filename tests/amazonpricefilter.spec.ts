import { test, expect } from "@playwright/test";

test("amazon-pricefilter", async ({ page }) => {
  await page.goto("https://www.amazon.in/");
});
