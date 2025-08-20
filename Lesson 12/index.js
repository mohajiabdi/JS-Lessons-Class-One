// let num = 0;
// while (num < 10) {
//   console.log(num);
//   num++;
// }

// for (let i = 1; ; i++) {
//   console.log(i);
// }

// Type of Loops
// 1. for loop
// 2. while loop
// 3. do while loop

//4. for in loop
//5. for of loop

const person = {
  name: "Ali",
  age: 30,
  address: "123 Street Name",
};

// for (let key in person) {
//   console.log(`${key} = ${person[key]}`);
// }
// console.log(person[age]);

const colors = ["red", "yellow", "Orange", "Blue"];
// for (let index in colors) {
//   console.log(`${index} : ${colors[index]}`);
// }

// console.log(colors[1]);

// for (let one of colors) {
//   console.log(one);
// }

const numbers = [1, 2, 3, 4, 5];
let sum = 0;
for (let one of numbers) {
  sum += one;
}

// console.log(sum);

const salaan = "Seelayahay";

// for (let xaraf of salaan) {
//   console.log(xaraf);
// }

// break and continue
// for (let i = 0; i < 10; i++) {
//   // console.log(i);
//   if (i == 5) break;
// }

// for (let i = 0; i < 10; i++) {
//   if (i == 5) continue;
//   console.log(i);
// }

let count = 0;
while (true) {
  console.log(count);
  count++;
  if (count > 5) break;
}
