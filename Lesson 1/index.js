// varibale naming rules:
// 1. Variable name should not start with number 
// 2. Variable name should not contain space
// 3. Variable name should not contain special characters except underscore ( _ ) and dollar sign ( $ )
// 4. Variable name should not be a reserved keyword
// 5. Variable name should be meaningful and descriptive
// 6. Variable name should be in camelCase or snake_case taxRateOfAll tax_rate_of_all
// 7. Variable name should not be too long or too short
// 8. Varibles should start with letter or underscore or dollar sign



// varibale types :

// Value type 
// 1. Number
// 2. String
// 3. Boolean
// 4. Undefined
// 5. Null


// let, var, const, nothing

let number = 10;
console.log(number); // Output: 10
number = 15;
console.log(number); // Output: 15 
var number_2 = 20;
const number$3 = 30;
number4 = 50;
number4 = 60; // This will work because 'number4' is not declared with let or const
let name = "John Doe";
let isActive = true;
let a; // Undefined
let notDefined = undefined; // Undefined
let emptyValue = null; // Null




let b = 20;
b = true;
b = 'ali'



const taxRate = 0.17; // Constant value, cannot be changed

const PI = 3.14; // Constant value, cannot be changed




// Reference type ama not value type
// 1. Object
// 2. Array
// 3. Function



// object 
let obj = {}

let qof = {
    name: "Qasim", 
    age: 25,
    sex: 'Male',
    address:{
        country: "Pakistan",
        city: "Karachi",
    }
}


// Array
let arr = [];

let numbers = [1, 2, 3, 4, 5];
let names = ["Ali", "Ahmed", "Sara", "Fatima"];

names[2] = "Aisha"; // Update the third element
let mixedArray = [1, "Ali", true, null, { name: "Ahmed" }, [1, 2, 3]];
