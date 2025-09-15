import {Page} from '@playwright/test';

export class cartPage{
     readonly page: Page;
     readonly checkoutButton;

     constructor(page: Page){
        this.page = page;
        this.checkoutButton = page.locator('button[data-test="checkout"]');
     }

     async proceedToPayment(){
        await this.checkoutButton.click();
     }
}