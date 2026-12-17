import {test, expect} from '@playwright/test';

test("Auto Retrying Assertion", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
  
    await expect (page.locator('[data-test="login-button"]')).toHaveCount(1);
    await expect (page.locator('[data-test="login-button"]')).toBeEnabled();
  //await expect (page.locator('[data-test="login-button"]')).toBeDisabled();
    await expect (page.locator('[data-test="login-button"]')).toBeVisible();
  //await expect (page.locator('[data-test="login-button"]')).toBeHidden();
    await expect (page.locator('[data-test="login-button"]')).toHaveText("Login");
    await expect (page.locator('[data-test="login-button"]')).toHaveAttribute("data-test", "login-button");
    await expect (page.locator('[data-test="login-button"]')).toHaveId("login-button");
    await expect (page.locator('[data-test="login-button"]')).toHaveClass("submit-button btn_action");
    await expect (page).toHaveURL("https://www.saucedemo.com/");

    const pageTitle = await page.title();
    await expect (page).toHaveTitle(pageTitle);

    

});

test("Non retrying Assertion", async({page})=>{

    //expect(1).toBe(2)

    await page.goto("https://www.saucedemo.com/");
    const pageTitle1 = await page.title();
    //for non retrying assertion there is no need to use await keyword
    expect("Swag Lab").toBe(pageTitle1);
});

test("Negative Matchers", async({page})=>{

    await page.goto("https://www.saucedemo.com/");
    await expect(page).not.toHaveTitle("Google");
});

test("Custom Error Message", async({page})=>{

    await page.goto("https://www.saucedemo.com/");
    await expect(page, "This is custom error message set by coder").not.toHaveTitle("Swag Labs");
});

test("Soft Assert", async({page})=>{

    await page.goto("https://www.saucedemo.com/");
    await expect.soft(page).not.toHaveTitle("Swag Labs");
    console.log("Testing soft assert")
});