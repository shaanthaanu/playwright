import {Page} from "@playwright/test";

export class LoginPage{
    private page: Page;

    private usernameInput= '#username';
    private passwordInput= '#password';
    private loginButtonRole= 'button[type="submit"]';
    private errorMessage= '#flash';

    constructor (page:Page){
        this.page = page;
    
    }
    async gotoLoginpage(){
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }
    async login(username: string, password: string){
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.getByRole('button', {name: this.loginButtonRole}).click();
    }
    async getErrorMessage(){
        return await this.page.textContent(this.errorMessage);
    }
}