import {test} from '@playwright/test'

// test.beforeEach('practice beforeEach', async()=>{
//     console.log("Executing beforeEach block");
// });

// test.afterEach('practice afterEach', async()=>{
//     console.log("Executing afterEach block");
// });

// test.beforeAll('practice beforeAll', async()=>{
//     console.log("Executing beforeAll block");
// });

// test.afterAll('practice afterAll', async()=>{
//     console.log("Executing afterAll block");
// });

test('pratice test 1', async({page})=>{
    console.log("starting pratice test 1");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    console.log("ending practice test 1");

});

test('pratice test 2', async({page})=>{
    console.log("starting pratice test 2");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    console.log("ending practice test 2");


});

test('pratice test 3', async({page})=>{
    console.log("starting pratice test 3");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    console.log("ending practice test 3");


});

test.describe('practice describe', async()=>{

//     test.beforeEach('practice beforeEach', async()=>{
//     console.log("Executing beforeEach block");
// });

//         test.afterEach('practice afterEach', async()=>{
//         console.log("Executing afterEach block");
// });

//         test.beforeAll('practice beforeAll', async()=>{
//         console.log("Executing beforeAll block");
// });

           test.afterAll('practice afterAll', async()=>{
           console.log("Executing afterAll block");
});

    test('pratice test 4', async({page})=>{
    console.log("starting pratice test 4");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    console.log("ending practice test 4");


});

test('pratice test 5', async({page})=>{
    console.log("starting pratice test 5");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    console.log("ending practice test 5");


});

test('pratice test 6', async({page})=>{
    console.log("starting pratice test 6");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    console.log("ending practice test 6");


});

});

test('pratice test 7', async({page})=>{
    console.log("starting pratice test 7");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    console.log("ending practice test 7");


});

