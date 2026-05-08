import { Page,expect } from "@playwright/test";


export default class Payment {
    constructor(private page: Page) {}
    async proceedToCheckout() {
        const checkoutButton = this.page.locator('.btn.btn-default.check_out');
        await checkoutButton.click();
    }
  async placeOrder() {
    const placeOrderButton = this.page.locator('.btn.btn-default.check_out');
    await placeOrderButton.click();
  }
  async addPaymentDetails(
  name: string,
  cardNumber: string,
  cvc: string,
  expiryMonth: string,
  expiryYear: string
) {
  await this.page.locator('input[name="name_on_card"]').waitFor();

  await this.page.locator('input[name="name_on_card"]').fill(name);
  await this.page.locator('input[name="card_number"]').fill(cardNumber);
  await this.page.locator('input[name="cvc"]').fill(cvc);
  await this.page.locator('input[name="expiry_month"]').fill(expiryMonth);
  await this.page.locator('input[name="expiry_year"]').fill(expiryYear);
}
    async confirmOrder() {
        const confirmOrderButton = this.page.locator('#submit');
        await confirmOrderButton.click();
    }
    async verifyOrderPlaced() {
        
        const successMessage = this.page.getByText("Congratulations! Your order has been confirmed!");
        await expect(successMessage).toBeVisible();
    }

}