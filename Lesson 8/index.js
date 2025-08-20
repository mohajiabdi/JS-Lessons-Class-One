// while loop
// daabac 0 ilaa 6
let i = 5;

// for (let i = 0; i < 6; i++)

while (i < -10) {
  console.log(i);
  i++;
}
let sum = 0;
let num = 1;
while (num <= 10) {
  sum = sum + num;
  num++;
}

do {
  console.log(i);
  i++;
} while (i < 10);

// alert
// prompt

// let num1 = prompt("Enter First Number");
// let num2 = prompt("Enter Second Number");
let option =
  "Choose Your Operation:-  \n1. Add\n2. Subtract\n3. Multiply\n4. Divide\n5. Exit";
let choice;

// This is a simple calculator using while loop
// It will keep asking for the operation until the user chooses to exit
while (choice != 5) {
  let num1 = prompt("Enter First Number");
  let num2 = prompt("Enter Second Number");
  choice = prompt(option);
  switch (choice) {
    case "1":
      // Number (num1) + Number(num2) this is used to convert string to number
      alert(`The sum of ${num1} and ${num2} is ${Number(num1) + Number(num2)}`);
      break;
    case "2":
      alert(
        `The Difference of ${num1} and ${num2} is ${
          Number(num1) - Number(num2)
        }`
      );
      break;
    case "3":
      alert(
        `The Product of ${num1} and ${num2} is ${Number(num1) * Number(num2)}`
      );
      break;
    case "4":
      alert(
        `The Quotient of ${num1} and ${num2} is ${Number(num1) / Number(num2)}`
      );
      break;
    case "5":
      alert(`Thank you for using the calculator!`);
      break;
    default:
      alert("Invalid Choice");
  }
}
