import {test} from '../fixture/baseFixture';

test("paymenttest", async ({ homePage, productPage, addToCard,setQuantity ,payment,loginPage,userData}) => {
    await homePage.goto();
   await productPage.handleAdIfPresent();

   const email=userData.validUser.email;
   const password=userData.validUser.password;
    await homePage.clickSignupLogin();
    await loginPage.login(email,password);

  await homePage.clickProducts();

  await productPage.verifyProductsPage();

  await productPage.searchProduct("T-Shirt");

  await productPage.clickFirstProduct();

  await addToCard.hoverOverAddToCart();

    await setQuantity.quantity(2);

  await addToCard.addToCard();

  await productPage.handleAdIfPresent();

 await addToCard.clickViewCart();

 await payment.proceedToCheckout();

 await payment.placeOrder();
await payment.addPaymentDetails("John Doe","4111111111111111","123","12","2025");
    await payment.confirmOrder();
    await payment.verifyOrderPlaced();


});