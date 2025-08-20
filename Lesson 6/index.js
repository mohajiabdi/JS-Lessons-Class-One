
let age = 35;

if (age > 20){
    console.log("You are older than 20");
}else{
    console.log("You are not older than 20");
}


let temperature = 20; // in Celsius

if (temperature < 0) {
  console.log("It's freezing cold!");
} else if (temperature >= 0 && temperature < 10) {
  console.log("It's very cold.");
} else if (temperature >= 10 && temperature < 20) {
  console.log("It's a bit chilly.");
} else if (temperature >= 20 && temperature < 30) {
  console.log("It's pleasant.");
} else {
  console.log("It's hot!");
}
// Output: It's pleasant.


let num = 7;

if (num % 3 == 0 && num % 5 == 0){
    console.log("fizzbuzz");
}else if (num % 3 == 0 ){
    console.log("fizz");
}else if (num % 5 == 0){
    console.log("buzz");
}else {
    console.log("not divisible by 3 or 5");
}