import {test, expect, chromium} from '@playwright/test';

test('sample', async()=>{
    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://app-stg-rel.eventxpress.net/us/login');

    await page.getByRole('textbox', {name: 'Username'}).fill('indhuja2821@gmail.com');
    await page.getByRole('textbox', {name:'Password'}).fill('Pass1234!');
    await page.getByRole('button', {name:'Signin'}).click();

    await context.storageState({path: 'auth.json'});
    console.log('Auth file created successfully!');
    await browser.close();







})