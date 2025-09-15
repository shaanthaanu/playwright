import {test, expect} from '@playwright/test';

test('popup dialog', async({page})=>{

    await page.goto('');
    page.once("dialog", async(dialog)=>{
        console.log("message", dialog.message());
        await dialog.accept();
    })
})