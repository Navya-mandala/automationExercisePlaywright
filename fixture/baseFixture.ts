import {test as base} from '@playwright/test';
import HomePage from '../pages/HomePage';
import SignupPage from '../pages/SignupPage';
import LoginPage from '../pages/Login';
import ProductPage from '../pages/ProductPage';
import TestData from '../test-data/TestData.json'; 
import AddToCard from '../pages/AddTocard';
import RemoveProduct from '../pages/RemoveProduct';
import SetQuantity from '../pages/setQuantity';
import Payment from '../pages/payment';
import contact from '../pages/contact';


type MyFixtures = {
    homePage: HomePage;
    signupPage: SignupPage;
    loginPage: LoginPage;
    productPage: ProductPage;
    addToCard: AddToCard;
    removeProduct: RemoveProduct;
    setQuantity: SetQuantity;
    userData: typeof TestData;
    payment: Payment;
    contactUs:contact;
}
export const test = base.extend<MyFixtures>({
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);

    },
    signupPage: async ({ page }, use) => {
        const signupPage = new SignupPage(page);
        await use(signupPage);
    },
    addToCard: async ({ page }, use) => {
        const addToCard = new AddToCard(page);
        await use(addToCard);
    },
    removeProduct: async ({ page }, use) => {
        const removeProduct = new RemoveProduct(page);
        await use(removeProduct);
    },
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    productPage: async ({ page }, use) => {
        const productPage = new ProductPage(page);
        await use(productPage);
    },
    userData: async ({ }, use) => {
        await use(TestData);
    },
    setQuantity: async ({ page }, use) => {
        const setQuantity = new SetQuantity(page);
        await use(setQuantity);
    }, 
    payment: async ({ page }, use) => {
        const payment = new Payment(page);
        await use(payment);
    }, 
    contactUs:async({page},use)=>{
        const contactUs=new contact(page);
        await use(contactUs)

    }
});
export { expect } from '@playwright/test';