import {test} from "@playwright/test"

test("Xpath locator", async({page})=>{

    await page.goto("https://www.saucedemo.com/");
    await page.locator("//input[@name='user-name']").fill("standard_user");
    await page.locator("//input[@name='password']").fill("secret_sauce");
    await page.locator("//input[@class='submit-button btn_action']").click();

});

test("css locator",async({page})=>{

    await page.goto("https://www.saucedemo.com/");
    //classname (htmltag.classname)
    //here i have used .first() method because username password both have same class name
    await page.locator("input.input_error").first().fill("standard_user"); 
    //id (htmltag#idValue)
    await page.locator("input#password").fill("secret_sauce");
    //attribute [attributeName=attributeValue]
    await page.locator("[type=submit]").click();
});


test("Text Locator", async({page})=>{

    await page.goto("https://www.saucedemo.com/");
    await page.locator("//input[@name='user-name']").fill("standard_user");
    await page.locator("//input[@name='password']").fill("secret_sauce");
    await page.locator("//input[@class='submit-button btn_action']").click();

    //text='textValue'  if we use single quote for text value then it will be case sensitive
    //await page.locator("text='Sauce Labs Backpack'").click();

    //text=textValue  if we does not use single quote for text value then it will not be a case sensitive
    await page.locator("text=Sauce LABS Backpack").click();
});

test("ID/Data_Test locator", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator("id=user-name").fill("standard_user");
    await page.locator("id=password").fill("secret_sauce");
    await page.locator("data-test=login-button").click();
});

test("Locators method options", async({page})=>{

    //has locator option
    await page.goto("https://www.saucedemo.com/");
    await page.locator(".form_group", {has : page.locator("input#user-name")}).click();
    await page.locator(".form_group", {has : page.locator("input#user-name")}).pressSequentially("standard_user");

    //hasnot locator option
    await page.locator(".form_group", {hasNot : page.locator("input#user-name")}).click();
    await page.locator(".form_group", {hasNot : page.locator("input#user-name")}).pressSequentially("secret_sauce");

    await page.locator("[type=submit]").click();

    //hasText locator option
    //await page.locator("//a", {hasText : "Sauce Labs Backpack"}).click();

    //hasNotText locator option
    //Click the inventory item whose name does not start with or contain "Sauce" using Playwright's `hasNotText` locator option with a regex pattern.
    await page.locator(".inventory_item_name", {hasNotText : /Sauce.*/}).click();

})