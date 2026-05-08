import { Page, expect } from "@playwright/test";

export default class AddToCard {
  constructor(private page: Page) {}

  async hoverOverAddToCart() {
    await this.page.locator('text=Add to cart').first().hover();
  }

  async addToCard() {
    await this.page.locator('text=Add to cart').first().click();
  }

  async clickContinueShopping() {

    await this.page.locator('text=Continue Shopping').click();
  }

 async clickViewCart() {  
    await this.page.getByText('View Cart').click();
 }

  async verifyCartURL() {
    await this.page.waitForURL('https://automationexercise.com/view_cart');
  }


  
  
}