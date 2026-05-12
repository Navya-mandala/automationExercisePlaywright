import {Page, test} from "@playwright/test"
export default class contact{
   
    constructor(private page:Page){

    }
    async clickContactPage(){
        await this.page.getByText("Contact us").click();
    }

async fillContactForm(){


    await this.page.getByRole('textbox', { name: 'Name' }).fill('abc');

    await this.page.getByRole('textbox', { name: 'Email', exact: true }).fill('abc@gmail.com');

    await this.page.getByRole('textbox', { name: 'Subject' }).fill('hi');

  await this.page.getByRole('textbox', { name: 'Your Message Here' }).fill('hello');
   await this.page.locator('input[type="file"]')
      .setInputFiles('test-data/TestData.json');
  this.page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await this.page.getByRole('button', { name: 'Submit' }).click();

    }
}