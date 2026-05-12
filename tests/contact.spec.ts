import {test} from "../fixture/baseFixture"

test("contact us",async({homePage,contactUs})=>{

   await homePage.goto();
   await contactUs.clickContactPage();
   await contactUs.fillContactForm();
    
})