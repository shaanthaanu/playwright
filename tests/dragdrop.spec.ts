import { test, expect } from "@playwright/test";

test("dragdropmethod", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/drag_and_drop");

  const source = page.locator("#column-a");
  const dest = page.locator("#column-b");

  await source.dragTo(dest);

  await expect(source).toHaveText("B");

  await page.goto("https://www.globalsqa.com/demo-site/draganddrop/");

  await page.getByRole("tab", { name: "Photo Manager" }).click();

  const frame = page.frameLocator("iframe.demo-frame").nth(0);

  await page.waitForSelector("iframe.demo-frame");

  const source1 = frame.locator('img[alt="High Tatras 2"]');
  const target = frame.locator('div[id="trash"]');

  await source1.waitFor({ state: "visible" });
  await target.waitFor({ state: "visible" });

  await source1.dragTo(target);
});
