import {expect, Page} from '@playwright/test';

export class CheckoutPage{
    readonly page: Page;
    readonly firstName;
    readonly lastName;
    readonly zipCode;
    readonly continueButton;
    readonly finishButton;
    readonly successMessage;

    constructor(page: Page){
        this.page = page;
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.zipCode = page.locator('#postal-code');
        this.continueButton = page.locator('input[data-test="continue"]');
        this.finishButton = page.locator('button[data-test="finish"]');
        this.successMessage = page.locator('.complete-header');

    }
    async fillForm(firstName: string, lastName: string, zipCode: string){
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.zipCode.fill(zipCode);
        await this.continueButton.click();

    }

    async finishButtonClick(){
        await this.finishButton.click();
    }

    async successMessageCheck(){
        await this.successMessage.waitFor();
        return await this.page.locator(".complete-header").textContent(); 
    }



}