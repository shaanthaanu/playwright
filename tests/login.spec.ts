import { test, expect } from "@playwright/test";

test("SauceDemo Login Test", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  // Fill in username and password
  await page.locator('input[name="user-name"]').fill("standard_user");
  await page.locator('input[name="password"]').fill("secret_sauce");

  // Click the login button
  await page.locator('input[type="submit"]').click();

  // Verify that the inventory page is loaded
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});
