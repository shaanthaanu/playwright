import {test,expect} from '@playwright/test';

test('amazon', async({page, context})=>{
    await page.goto('https://www.amazon.in/');

    await page.getByRole('searchbox', {name:'Search Amazon.in'}).fill('shampoo');

    await page.keyboard.press('Enter');

    const firstProduct = await page.locator("//div[@data-cy='title-recipe']//h2").nth(0);

    const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        firstProduct.click()

    ]);

    await newPage.waitForLoadState();

    await newPage.locator('#add-to-cart-button').nth(0).click();

    await expect(newPage.locator('h1.a-size-medium-plus.a-color-base.sw-atc-text.a-text-bold')).toHaveText(' Added to cart');





})