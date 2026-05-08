import {test, expect} from '../fixture/baseFixture';


test.describe('User Registration', () => {
    test('should register a new user successfully',async({signupPage,homePage,userData})=> {
        const user= userData.registerUser;
        console.log('User object:', user);
        await homePage.goto();
        await homePage.clickSignupLogin();
        await signupPage.fillSignupForm(user.name, user.email, user.password, user.firstName, user.lastName, user.address, user.city, user.state, user.zipcode, user.mobile);
        await signupPage.verifyAccountCreated();
    });
});


