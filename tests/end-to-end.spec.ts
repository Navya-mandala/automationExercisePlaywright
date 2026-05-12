import {test} from "../fixture/baseFixture"
test.describe("end to end",()=>{

    test("register",async({homePage,signupPage,userData,loginPage,productPage,addToCard,setQuantity,payment})=>{

        await homePage.goto();
       // await homePage.clickSignupLogin();
       /*
        await signupPage.fillSignupForm(userData.registerUser.name,userData.registerUser.email,
            userData.registerUser.password,userData.registerUser.firstName,userData.registerUser.lastName,userData.registerUser.address,
            userData.registerUser.city,userData.registerUser.state,userData.registerUser.zipcode,userData.registerUser.mobile
        );

        */

        //await signupPage.verifyAccountCreated();

        
        //await homePage.logout();

        await homePage.clickSignupLogin();

        await loginPage.login(userData.validUser.email,userData.validUser.password);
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

        




    })


})