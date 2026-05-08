import { test, expect } from "../fixture/baseFixture";
test("Add to cart test", async ({ homePage, productPage, addToCard }) => {
  await homePage.goto();
   await productPage.handleAdIfPresent();

  await homePage.clickProducts();

  await productPage.verifyProductsPage();

  await productPage.searchProduct("T-Shirt");

  await productPage.clickFirstProduct();

  await addToCard.hoverOverAddToCart();

  await addToCard.addToCard();

  await productPage.handleAdIfPresent();

 await addToCard.clickViewCart();


 await addToCard.verifyCartURL();

});