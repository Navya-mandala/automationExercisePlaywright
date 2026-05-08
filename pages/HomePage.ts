import { Page } from "@playwright/test";
export default class HomePage {
    //readonly page: Page;
    constructor(private page: Page) {
        this.page = page;
    }

    //home page
    async goto() {
        await this.page.goto('https://automationexercise.com/');
    }

    //signup login page
    async clickSignupLogin(){
        await this.page.getByText(' Signup / Login').click();

    }

    //logout
    async logout(){
        await this.page.getByText('Logout').click();
    }

    //login page

    async verifyRedirectToLogin(){
        await this.page.waitForURL('https://automationexercise.com/login');
    }

    //products page
    async clickProducts() {
        const productsLink = this.page.locator('a[href="/products"]');
        for (let i = 0; i < 2; i++) {
            await productsLink.waitFor({ state: 'visible', timeout: 10000 });
            await productsLink.click();
            // Wait for either navigation or the All Products text
            try {
                await Promise.race([
                    this.page.waitForURL(/products/, { timeout: 5000 }),
                    this.page.locator('text=All Products').waitFor({ state: 'visible', timeout: 5000 })
                ]);
                return;
            } catch (e) {
                // If an ad or modal appears, try to close it and retry
                const closeAd = this.page.locator('iframe, .modal, .close, .adsbygoogle');
                if (await closeAd.isVisible().catch(() => false)) {
                    try { await closeAd.click({ timeout: 1000 }); } catch {}
                }
            }
        }
        throw new Error('Failed to navigate to Products page');
    }



}