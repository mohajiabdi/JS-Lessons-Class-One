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
      if (Number(num1) < Number(num2)) {
        alert(
          "The difference of ${num2} and ${num1} is " +
            (Number(num2) - Number(num1))
        );
      } else {
        alert(
          `The Difference of ${num1} and ${num2} is ${
            Number(num1) - Number(num2)
          }`
        );
      }
      break;
    case "3":
      alert(
        `The Product of ${num1} and ${num2} is ${Number(num1) * Number(num2)}`
      );
      break;
    case "4":
      if (Number(num1) < Number(num2)) {
        alert(
          `The Quotient of ${num2} and ${num1} is ${
            Number(num2) / Number(num1)
          }`
        );
      } else {
        alert(
          `The Quotient of ${num1} and ${num2} is ${
            Number(num1) / Number(num2)
          }`
        );
      }
      break;
    case "5":
      alert(`Thank you for using the calculator!`);
      break;
    default:
      alert("Invalid Choice");
  }
}

//1.  pin code
//2. itus haraaga, lacag dir, lacag ku shubo, exit
