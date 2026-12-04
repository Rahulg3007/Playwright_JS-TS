import {chromium, test} from "@playwright/test";

test('getting start with playwright', async ({page })=>{
    
    // const browser = await chromium.launch();
    // const context = await browser.newContext();
    // const page = await context.newPage();
    await page.goto('https://www.google.com/');
    await page.getByRole('button',{name:'Google apps'}).click();
    console.log('starting with first test')

});

test('2nd test',()=>{
    console.log('2nd test case')
})