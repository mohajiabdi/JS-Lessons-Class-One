let age = 60;
let gender = "male"

// logical operators

// And operator && 
// returns true only if all statements are true
// or operator || 
// returns true if at least one statement is true
// not operator !


// logical operator with non-boolean values
// JavaScript will convert non-boolean values to boolean

    // falsy values
// 0 
// "" ''
// null
// undefined
// NaN --- not a number
// false

// truthy values is everything else

// example

let userColor;
let defaultColor = "orange";


let isOn= true;

function switchOnOff(){
    isOn = !isOn;
   // console.log("isOn: ", isOn);
}


let x = 5;
let y = 10;
let z = y;
y = x;
x = z;