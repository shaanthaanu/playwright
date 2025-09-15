import { test, expect } from "@playwright/test";

test("eventzillalogin", async ({ page }) => {
  await page.goto("https://app-stg-rel.eventxpress.net/us/login");
  await page
    .locator("#ctl00_cph_newtheme_main_UserName")
    .fill("indhuja2821@gmail.com");
  await page.locator("#ctl00_cph_newtheme_main_Password").fill("Pass1234!");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/admin\/events/);
  await expect(page).toHaveTitle("Eventzilla Administration");
});
