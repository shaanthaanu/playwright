import{test, expect} from '@playwright/test';

test('handling alert& frames', async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');


    page.once('dialog', async dialog => {
        console.log(`dialog type:${dialog.type()}`);
        console.log(`dialog message:${dialog.message()}`);
        await dialog.accept();
    })
    await page.locator('button', {hasText: 'Click for JS Alert'}).click();

    page.once('dialog', async dialog => {
        console.log(`dialog type:${dialog.type()}`);
        console.log(`dialog message:${dialog.message()}`);
        await dialog.dismiss();
    })

    await page.getByRole('button', {name: 'Click for JS Confirm'}).click();

    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

    await page.once('dialog', async dialog =>{
        console.log(`dialog type: ${dialog.type()}`);
        console.log(`dialog message: ${dialog.message()}`);
        await dialog.accept('Playwright Rocks');
    })

    await page.getByRole('button', {name: 'Click for JS Prompt'}).click();

    await expect(page.locator('#result')).toHaveText('You entered: Playwright Rocks');




})