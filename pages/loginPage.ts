import {test, Locator, Page, expect} from "@playwright/test"

export class LoginPge{

    readonly page: Page;
    readonly userName: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly logo: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page){
        this.page = page;
        this.userName = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {name:'Login'});
        this.logo = page.locator('.app_logo');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async nativateToSauceLabs(): Promise<void>{
        await this.page.goto('https://www.saucedemo.com')
    }

    async verifLandingPage(title: string): Promise<void>{
        await expect(this.page).toHaveTitle(title);
    }

    async login(username: string, password: string): Promise<void>{
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async verifyLogin(logoText: string): Promise<void>{
        await expect(this.logo).toHaveText(logoText)
    }

    async verifyLoginErrorMessage(erroMessage: string): Promise<void>{
        await expect(this.errorMessage).toHaveText(erroMessage);
    }
}