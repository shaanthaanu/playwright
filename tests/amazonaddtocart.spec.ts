import { test, expect } from "@playwright/test";

test("amazonaddtocart", async ({ page }) => {
  await page.goto("https://www.amazon.in");
  await page.fill('input[name="field-keywords"]', "Iphone 15");
  await page.locator('input[id="nav-search-submit-button"]').click();
  await page.waitForSelector(".s-result-item");
  const firstProduct = page
    .locator(".s-result-item a.a-link-normal.s-no-outline")
    .nth(1);
  await firstProduct.click();

  await page.waitForLoadState();

  const addtocart = page.locator("#add-to-cart-button").nth(1);

  if (await addtocart.isVisible()) {
    await addtocart.scrollIntoViewIfNeeded(); // scroll into view
    await addtocart.waitFor({ state: "visible", timeout: 8000 }); // wait to be visible
    await addtocart.click(); // click the button

    // Confirm success message
    const confirmation = page.locator("#NATC_SMART_WAGON_CONF_MSG_SUCCESS");
    //const text = await confirmation.textContent();
    //console.log('Confirmation message:', text);
    await confirmation.waitFor({ state: "visible", timeout: 8000 });
    await expect(confirmation).toContainText(["Added to cart"]);
    console.log("Product added to cart.");
  } else {
    console.log("Add to Cart button not visible.");
  }
});
