import {Page} from '@playwright/test';

export class productPage{
    readonly page : Page;
    readonly addToCart;
    readonly cartIcon;

    constructor (page : Page){
        this.page = page;
        this.addToCart = page.locator("button[data-test='add-to-cart-sauce-labs-bike-light']");
        this.cartIcon = page.locator(".shopping_cart_link");
    }

    async addProductToCart(){
        await this.addToCart.click();
        await this.cartIcon.click();
    }
}