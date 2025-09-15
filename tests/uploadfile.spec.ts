import {test,expect} from '@playwright/test';

test('upload file', async({page})=>{
    await page.goto('');
    await page.setInputFiles('input[type="file"]','./path/file.png');
    await page.click('');

    const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.click('')



    ]);

    const filePath = "download/sample.pdf";
    await download.saveAs(filePath);

    console.log(await download.suggestedFilename())


});