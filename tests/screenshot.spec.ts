import { test, expect } from "@playwright/test";
import { timeStamp } from "console";

test("screenshot", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/checkbox-demo",
  );
  await page.check('input[type="checkbox"]');

  await expect(page.locator('p[style*="color: green"]')).toContainText(
    "Checked!",
  );

  const element = page.locator('p[style*="color: green"]');

  const timeStamp = new Date().toISOString().replace(/:./g, "-");

  await element.screenshot({ path: `element-${timeStamp}.png` });

  const loop = page.locator('.flex-wrap input[type="checkbox"]');

  const count = await loop.count();

  for (let i = 0; i < count; i++) {
    await expect(loop.nth(i)).toBeChecked();
  }

  await page.screenshot({ path: `full-page-${timeStamp}.png`, fullPage: true });
});
