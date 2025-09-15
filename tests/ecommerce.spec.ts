import {test, expect} from '@playwright/test';
import { loginEcommercePage } from '../pages/LoginEcommerce';
import { CheckoutPage} from '../pages/checkoutPage';
import { cartPage } from '../pages/CartPage';
import { profileEnd } from 'console';
import { productPage } from '../pages/productPage';
import * as data from '../test-data/ecommercelogin.json';


test('ecommerce site checking', async({page})=>{
    const LoginEcommercePage = new loginEcommercePage(page);
    const ProductPage = new productPage(page);
    const CartPage = new cartPage(page);
    const CheckoutPagenew = new CheckoutPage(page);

//step1 : login

await LoginEcommercePage.goto();
await LoginEcommercePage.login(data.username, data.password);

// step2 : add product to cart

await ProductPage.addProductToCart();

// step 3 : checkout

await CartPage.proceedToPayment();
await CheckoutPagenew.fillForm("shankari", "periyasamy", "EK56236");
await CheckoutPagenew.finishButtonClick();

//step 4 : verify 

const success = await CheckoutPagenew.successMessageCheck();
expect (success).toContain("Thank you for your order!");
})

