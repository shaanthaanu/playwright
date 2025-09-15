import {test, expect } from '@playwright/test';
import { TestDataGenerator } from '../utils/testdata';
import { takeScreenshotOnFailure } from '../utils/screenshot';

test.use({
    viewport: {width: 1280, height: 720}
});

test.afterEach(async({page}, testInfo)=>{
    await takeScreenshotOnFailure({page}, testInfo);
});

test('Sucessfull user registration', async ({page})=>{

    const userEmail = TestDataGenerator.getRandomEmail();
    const userFirstName = TestDataGenerator.getRandomFirstName();
    const userLastName = TestDataGenerator.getRandomLastName();
    const userPassword  = TestDataGenerator.getRandomPassword();

    console.log(`Testing with user: ${userEmail}`);  //see unique email in terminal 

    await page.goto('https://app-stg-rel.eventxpress.net/us/signup');
    
    await page.locator('#ctl00_cph_newtheme_main_txtFirstName').fill(userFirstName);
    await page.locator('#ctl00_cph_newtheme_main_txtLastName').fill(userLastName);
    await page.locator('#ctl00_cph_newtheme_main_txtUserName').fill(userEmail);
    await page.locator('#ctl00_cph_newtheme_main_txtPassword').fill(userPassword);


    await page.getByRole('button', { name: 'Sign Up now' }).click();

    await page.waitForURL('https://app-stg-rel.eventxpress.net/us/signup?next=confirm');

    await expect(page).toHaveURL('https://app-stg-rel.eventxpress.net/us/signup?next=confirm');;

})