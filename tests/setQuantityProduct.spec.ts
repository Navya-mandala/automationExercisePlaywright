import {test} from '../fixture/baseFixture';

test.describe('Set Quantity Test', () => {
test('should set the quantity of a product in the cart', async ({ homePage, productPage, addToCard, setQuantity }) => {
    await homePage.goto();
   await productPage.handleAdIfPresent();

  await homePage.clickProducts();

  await productPage.verifyProductsPage();

  await productPage.searchProduct("T-Shirt");

  await productPage.clickFirstProduct();

  await addToCard.hoverOverAddToCart();

    await setQuantity.quantity(2);

  await addToCard.addToCard();

  await productPage.handleAdIfPresent();

 await addToCard.clickViewCart();


 await addToCard.verifyCartURL();




    });
});
