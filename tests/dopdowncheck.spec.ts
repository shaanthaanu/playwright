import { test, expect } from "@playwright/test";
import path from "path";
import fs from "fs";

test("drpdowncheck", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/select-dropdown-demo",
  );

  await page.selectOption("#select-demo", "Sunday");

  await expect(page.locator("p.selected-value")).toContainText("Day selected");

  await page.goto(
    "https://www.w3schools.com/howto/howto_html_file_upload_button.asp",
    {
      timeout: 60000,
      waitUntil: "domcontentloaded",
    },
  );

  const filepath = path.resolve(__dirname, "lifestyle-02.jpg");
  console.log(filepath);

  if (!fs.existsSync(filepath)) {
    throw new Error("file not found:" + filepath);
  }

  await page.setInputFiles('input[type="file"]', filepath);
});
