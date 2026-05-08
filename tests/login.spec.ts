import {test} from '../fixture/baseFixture';


test.describe('User Login', () => {

    test.beforeEach(async ({ homePage }) => {
        await homePage.goto();
        await homePage.clickSignupLogin();
    });

    test('valid login', async ({ loginPage, homePage , userData}) => {
        const user = userData.validUser;
        await loginPage.login(user.email, user.password);

        await loginPage.verifySuccessfulLogin();
        await homePage.logout();
        await homePage.verifyRedirectToLogin();

    });

    test('invalid login', async ({ loginPage, homePage , userData   }) => {
        const user = userData.invalidUser;
        await loginPage.login(user.email, user.password);
        await loginPage.verifyLoginError();
    });

});