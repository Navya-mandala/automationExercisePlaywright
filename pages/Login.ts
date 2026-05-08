import {expect, Locator, Page} from "@playwright/test";
export default class LoginPage {
    private readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginBtn: Locator;
    readonly loginErrorMsg: Locator;
    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('input[data-qa="login-email"]');
        this.passwordInput = page.locator('input[data-qa="login-password"]');
        this.loginBtn = page.locator('button[data-qa="login-button"]');
        this.loginErrorMsg = page.locator('text=Your email or password is incorrect!');
    }

    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginBtn.click();
    }

    async verifyLoginError() {
        await expect(this.loginErrorMsg).toBeVisible();
        await expect(this.loginErrorMsg).toHaveText('Your email or password is incorrect!');
    }  
    
    async verifySuccessfulLogin() {
        const loggedInUser = this.page.locator('text=Logged in as');
        await expect(loggedInUser).toBeVisible();
    }


}

