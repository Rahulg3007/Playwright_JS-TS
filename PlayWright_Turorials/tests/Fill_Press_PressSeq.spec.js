import {test} from '@playwright/test'

test('Fill press and pressSeq practice', async({page})=>{

    // await page.goto("https://ultimateqa.com/filling-out-forms/");
    // await page.locator('#et_pb_contact_name_0').fill('Rahul');
    // await page.locator('#et_pb_contact_message_0').fill('This  is a demo message');

    // await page.goto('https://www.google.com/');
    // await page.getByRole('combobox', { name: 'Search' }).pressSequentially('Playwright');
    // await page.getByRole('combobox', { name: 'Search' }).pressSequentially('Playwright', {delay:1000});

    await page.goto('https://www.google.com/');
     await page.getByRole('combobox', { name: 'Search' }).fill('playwright');
    // await page.getByRole('combobox', { name: 'Search' }).press('ArrowDown+ArrowDown');
    //  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
     await page.getByRole('combobox', { name: 'Search' }).press("Backspace");
})