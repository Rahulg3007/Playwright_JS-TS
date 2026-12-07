import {test} from '@playwright/test';

test("GetBy methods", async ({page}) =>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
   //GetByLabel
    await page.getByLabel("Email Add").fill("testcodeautomate@gmail.com");
   // await page.getByLabel("Email Add", {exact:true}).fill("testcodeautomate@gmail.com");
    await page.getByLabel("Password:").fill("testcode@123");

   //GetByPlaceHolder
   await page.getByPlaceholder("Enter your full name").fill("Rahul Gavhane");

   //GetByText
   const text = await page.getByText("Click the button").textContent();
   console.log(text);

   //GetByAltText
   await page.getByAltText("logo image").click();

   //GetByTitle
   await page.getByTitle("Home page link").click();

   //GetByRole
   await page.getByRole('button', { name: 'Upload Single File' }).click();

   //GetById
   await page.getByTestId("edit-profile-btn").click();

})