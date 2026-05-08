import { Page, expect } from "@playwright/test";

export default class ProductPage {
  constructor(private page: Page) {}


  async handleAdIfPresent() {
    // Handle URL-based ad redirect
    if (this.page.url().includes('google_vignette')) {
      await this.page.goBack();
    }
    // Attempt to hide ad iframes/overlays that block pointer events
    const adFrames = await this.page.$$('iframe[title="Advertisement"], iframe[id^="aswift_"], ins.adsbygoogle');
    for (const ad of adFrames) {
      try {
        await this.page.evaluate((el) => {
          el.style.display = 'none';
        }, ad);
      } catch (e) {
        // Ignore errors if element is detached
      }
    }
    // Optionally, wait a short moment for overlay to disappear
    await this.page.waitForTimeout(200);
  }

  async verifyProductsPage() {
    await this.handleAdIfPresent();
    await this.page.waitForURL(/products/, { timeout: 10000 });
    await expect(this.page.locator('text=All Products')).toBeVisible({ timeout: 10000 });
  }




  //  search
  async searchProduct(productName: string) {
    await this.page.locator('#search_product').fill(productName);
    await this.page.locator('button[id="submit_search"]').click();
  }



  async clickFirstProduct() {
    await this.page.locator('text=View Product').first().click();
  }

async clickProducts() {
  await this.page.locator('a[href="/products"]').first().click();
  await this.page.waitForURL(/products/);
}



  
}


