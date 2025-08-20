let a = 10;
let b = 20;


// true = 1
// false = 0

// console.log('a > b: ' + (a>b));
// console.log("a < b: " + (a<b));
// console.log("a >= b: " + (a>=b));
// console.log("a <= b: " + (a<=b));


// literal template ``

// console.log(`a > b: ${a > b} iyo`);
// console.log(`a < b: ${a < b}`);
// console.log(`a >= b: ${a >= b}`);
// console.log(`a <= b: ${a <= b}`);



// Equality Operators
// ==   is loose equality  it checks value only
// === is strict equality  it checks value and type


//in Equality Operators
// !=   is loose in-equality  it checks value only
// !== is strict in-equality  it checks value and type


let age = 18;

// Ternary Operator
// condition ? true : false

console.log(age >=18 ? "You are adult, and can be hired" : "You are minor and can not be hired");


let temprature = 9; 

let weather = temprature > 30 ? "Hot" : temprature > 20 ? "warm" : temprature > 10 ? "Cool" : "freezing";