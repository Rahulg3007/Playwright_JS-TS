//Function

// function sayHello(): void{
//     console.log("Hi Rahul")
// }
// sayHello()

// const sayHello2 = (): void =>{
//     console.log("Hi Rahul2")
// }
// sayHello2()


//Functions with parameters
// function add1(num1: number, num2: number):void{
//     console.log(num1 + num2)
// }

// add1(20, 30)

//function with return type
// const add2 = (num1:number, num2:number) : number =>{
//     return(num1+num2)
// }

// const addition = add2(10,20)
// console.log(addition)

//optional parameter

function greet(name?: string){
    console.log(`Hi ${name}`)
}

greet()   //not getting any error bcz we have set a parameter as a optional
greet("Rahul")