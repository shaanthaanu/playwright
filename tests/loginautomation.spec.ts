import { test, expect } from "@playwright/test";

test("login", async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/");
  console.log("page opened");

  await page.fill('input[id="username"]', "student");
  await page.fill('input[id="password"]', "Password123");

  await page.click('button[id="submit"]');

  await expect(page).toHaveURL(
    /.*practicetestautomation\.com\/logged-in-successfully\//,
  );

  await expect(page.locator("body")).toContainText(
    /Congratulations|successfully logged in/i,
  );

  const logoutButton = page.locator(
    'a[href="https://practicetestautomation.com/practice-test-login/"]',
  );
  await expect(logoutButton).toBeVisible();
});
