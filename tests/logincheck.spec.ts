import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test.describe("Login test using POM", () => {
  test("Invalid login show error", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.gotoLoginpage();
    await loginPage.login("wrong user", "wrong password");

    const error = await loginPage.getErrorMessage();
    expect(error).toContain("Your username is invalid");
  });
});
