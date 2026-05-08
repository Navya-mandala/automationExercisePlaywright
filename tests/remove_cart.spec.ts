import {test} from "../fixture/baseFixture";


test("Remove from cart test", async ({ homePage, productPage, addToCard, removeProduct }) => {

    await homePage.goto();
    await productPage.handleAdIfPresent();
    await homePage.clickProducts();
    await productPage.verifyProductsPage();
    await productPage.searchProduct("T-Shirt");
    await productPage.clickFirstProduct();
    await addToCard.addToCard();
    await productPage.handleAdIfPresent();
    await addToCard.clickViewCart();
    await removeProduct.verifyCartURL();
    await removeProduct.removeProduct();
    await removeProduct.verifyProductRemoved();
});