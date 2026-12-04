// type user = {
//     username : string,
//     password : string,
//     age : number
// }

// const userDetails : user ={
//     username : "Rahulg123",
//     password : "Rahul@123",
//     age : 28
// }

// console.log(userDetails.age)


/**
 * Restricts a value to only one of three exact text options:
 * "pending", "approved", or "rejected".
 * Any other word or typo will show an error.
 */
type Status = "pending" | "approved" | "rejected";

//const testStatus : Status = "invalid"  //we will get error because invalid option is not present in status variable
const testStatus : Status = "approved"
console.log(testStatus)