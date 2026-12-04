"use strict";
class loginPage {
    nameVal;
    age;
    constructor(nameVal, age) {
        console.log("loginPage class's constructor called");
        this.nameVal = nameVal;
        this.age = age;
    }
    login() {
        console.log("logged in");
    }
}
//Constructor
const loginPageObj = new loginPage("Rahul", 28);
loginPageObj.login();
console.log(loginPageObj.nameVal);
