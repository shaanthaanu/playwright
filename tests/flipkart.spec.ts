import {test, expect} from '@playwright/test';

test('flipkart', async({page})=>{
    await page.goto('https://www.flipkart.com/');
    await page.getByPlaceholder('Search for Products, Brands and More').fill('laptop');
    await page.keyboard.press('enter');

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('')
    ])


    const firstProduct = await page.locator('.KzDlHZ').nth(0).click();
    await expect(firstProduct).tobeVisible();



})