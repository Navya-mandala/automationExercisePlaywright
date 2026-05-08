import { Page}  from "@playwright/test";
export default class RemoveProduct {
    constructor(private page: Page) {
    }
    async clickViewCart() {
        await this.page.getByText('View Cart').click();
    }

    async removeProduct() {
    const deleteBtn = this.page.locator('.cart_quantity_delete').first();
    await deleteBtn.waitFor({ state: 'visible' });
    await deleteBtn.click();
}
   async verifyProductRemoved() {
    await this.page.waitForTimeout(2000); // allow UI update

    const items = await this.page.locator('.cart_item').count();
    if (items === 0) {
        console.log("Cart is empty ");
    } else {
        throw new Error("Product not removed ");
    }
}
   async verifyCartURL() {
    await this.page.waitForURL('**/view_cart');
    await this.page.waitForSelector('text=Shopping Cart');
}
}

