class loginPage{

    nameVal : string
    age : number
    constructor(nameVal : string, age : number){
        console.log("loginPage class's constructor called")
        this.nameVal = nameVal
        this.age = age
    }

    login() : void{
        console.log("logged in")
    }
}

//Constructor
const loginPageObj = new loginPage("Rahul", 28)

loginPageObj.login()
console.log(loginPageObj.nameVal)