import {expect, Locator, Page} from "@playwright/test";
export default class SignupPage {
    private readonly page: Page;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupBtn: Locator;
    readonly genderRadio: Locator;
    readonly passwordInput: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly addressInput: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly zipInput: Locator;
    readonly mobileInput: Locator;
    readonly createAccountBtn: Locator;
    readonly accountCreatedMsg: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.locator('input[data-qa="signup-name"]');
        this.emailInput = page.locator('input[data-qa="signup-email"]');
        this.signupBtn = page.locator('button[data-qa="signup-button"]');   
        this.genderRadio = page.locator('#id_gender1');    
        this.passwordInput = page.locator('input[data-qa="password"]');
        this.firstNameInput = page.locator('input[data-qa="first_name"]');
        this.lastNameInput = page.locator('input[data-qa="last_name"]');
        this.addressInput = page.locator('input[data-qa="address"]');
        this.cityInput = page.locator('input[data-qa="city"]');
        this.stateInput = page.locator('input[data-qa="state"]');
        this.zipInput = page.locator('#zipcode');
        this.mobileInput = page.locator('input[data-qa="mobile_number"]');
        this.createAccountBtn = page.locator('button[data-qa="create-account"]');
        this.accountCreatedMsg = page.locator('text=Account Created!');   
    }




    async fillSignupForm(name: string, email: string, password: string, firstName: string, lastName: string, address: string, city: string, state: string, zipcode: string, mobile: string) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.signupBtn.click();   
        await this.genderRadio.first().check();
        await this.passwordInput.fill(password);
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.addressInput.fill(address);
        await this.cityInput.fill(city);
        await this.stateInput.fill(state);
        await this.zipInput.fill(zipcode);
        await this.mobileInput.fill(mobile);
        await this.createAccountBtn.click();
    }

   async verifyAccountCreated() {
    await expect(this.accountCreatedMsg).toBeVisible();
    await expect(this.accountCreatedMsg).toHaveText('Account Created!');

    const continueBtn = this.page.locator('a[data-qa="continue-button"]');
    await continueBtn.click();
}
}