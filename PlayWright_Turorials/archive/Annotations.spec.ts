import {firefox, test} from '@playwright/test'

//test.skip(({browserName})=>browserName==="firefox") //this test will run tests on all broweser but it will not run on firefox
// test.slow(({browserName})=>browserName==='chromium');  //it will wait 3x more time only on chrome browser

test.describe("Running test 1 and 2", async()=>{
    test("Pratice Test 1", async({page})=>{
    console.log("starting practice test 1");
    console.log("ending practice test 1");
});

test("Pratice Test 2", async({page})=>{
    console.log("starting practice test 2");
    console.log("ending practice test 2");
});
});


// test.only("Pratice Test 3 only annotation", async({page})=>{
//     console.log("starting practice test 3");
//     console.log("ending practice test 3");
// });
 
//Approch 1
// test.skip("Pratice Test 4 skip annotation", async({page})=>{
//     console.log("starting practice test 4");
//     console.log("ending practice test 4");
// });

//Approch 2
test("Pratice Test 4 skip annotation", async({page, browserName})=>{
    test.skip(browserName==="firefox")
    console.log("starting practice test 4");
    console.log("ending practice test 4");
});

test.fixme("Pratice Test 5 fixme annoation", async({page})=>{
    console.log("starting practice test 5");
    console.log("ending practice test 5");
});

test("Pratice Test 6 slow annotation", async({page, browserName})=>{
    //we should alway use slow annoation inside the test body
    test.slow();
    //test.slow(browserName==='chromium');  //it will wait 3x more time only on chrome browser
    console.log("starting practice test 6");
    console.log("ending practice test 6");
});

test("Pratice Test 7 fail annoation", async({page})=>{
     //we should alway use slow annoation inside the test body
    test.fail();
    console.log("starting practice test 7");
    console.log("ending practice test 7");
});

test("Pratice Test 8 fail annoation", async({page, browserName})=>{
     //we should alway use slow annoation inside the test body
    test.fail(browserName==='firefox');
    console.log("starting practice test 7");
    console.log("ending practice test 7");
});