import { Page ,expect} from "@playwright/test";

export default class SetQuantity {
    constructor(private page: Page) {}
    async quantity(qty:number) {
          const quantityInput = this.page.locator('#quantity');

            await quantityInput.waitFor({ state: 'visible' });
            await quantityInput.fill(qty.toString());
    }
    async verifypriceUpdated() {
       const cost=await this.page.locator('.disabled')
       await expect(cost).toHaveText('Rs. 400');
    }


}