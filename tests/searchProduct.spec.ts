
import {test,expect} from "../fixture/baseFixture";

test.describe('Search Product', () => {
   test.beforeEach(async ({ homePage }) => {
        await homePage.goto();
         await homePage.clickProducts();
    });


  test('search product', async ({ productPage, userData, homePage }) => {

  const category = userData.product.searchItem;

  await productPage.handleAdIfPresent();

  await productPage.verifyProductsPage();
  await productPage.searchProduct(category);
  await productPage.clickFirstProduct();

 
});
    

});
