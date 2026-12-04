class LoginPage{
   
   //constructor
   constructor(company){
    this.nameVal = "Rahul"
    this.age = 28
    this.company = company
   }
   
    //method1
    login(){
        console.log(`my company name is ${this.company}`)
    }

    //method2
    sayHello(){
        console.log("Hello")
    }
}

//to run method we need to create object of class
//object

const loginPageObject = new LoginPage()
console.log(loginPageObject.nameVal)
console.log(loginPageObject.company)

const loginPageObject2 = new LoginPage("Coforge")
console.log(loginPageObject2.company)
loginPageObject2.login() 