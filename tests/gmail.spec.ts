import {test, expect } from '@playwright/test';
import { text } from 'stream/consumers';

test('gmail login details', async({page})=>{
    
    await page.goto('https://ecommerce-playground.lambdatest.io');
    await page.getByRole('button', {name: 'My Account'}).click();
    //await myaccount.scrollIntoViewIfNeeded();
    //await myaccount.hover();
    await page.getByRole('button', {name: 'Login'}).click();
    await page.getByPlaceholder('E-Mail Address').fill('shankari');
    await page.getByPlaceholder('Password').fill('Pass1234!');
    await page.getByRole('button', {name: 'Login' }).click();

});
     


