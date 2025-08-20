

const home = "\n1.Balance\n2.Deposit\n3.Withdraw\n4.Exit";
const home2 = "\n1.Go back\n2.Exit";
const mypin = "1234";
let balance = 1000;
let deposit = () => {
    const amount = prompt("Enter the amount to deposit:");
    if (amount && !isNaN(amount) && Number(amount) > 0) {
        balance += Number(amount);
        alert(`You have successfully deposited $${amount}. Your new balance is $${balance}.`);
    } else {
        alert("Invalid amount. Please try again.");
        deposit();
    }
};
let withdraw = () => {
    const amount = prompt("Enter the amount to withdraw:"); 
    if (amount && !isNaN(amount) && Number(amount) > 0 && Number(amount) <= balance) {
        balance -= Number(amount);
        alert(`You have successfully withdrawn $${amount}. Your new balance is $${balance}.`);
    } else if (amount && isNaN(amount)) {
        alert("Invalid amount. Please enter a number.");
        withdraw();
    } else if (amount && Number(amount) > balance) {
        alert("Insufficient funds. Please try again.");
        withdraw();
    } else {
        alert("Invalid amount. Please try again.");
        withdraw();
    } 
}                              



login();
function login() {
    const checkpin = prompt(" Welcome! Pleace Enter your pin");
    if (checkpin === mypin) {
        // alert(`Login successful ${home}`);
        const choice = prompt(`Login successful ${home}`);
                if (choice === "1") {
                alert(`Your balance is: $${balance}`);
                login();
        } else if (choice === "2") {
                deposit();
                // alert(`Your new balance is: $${balance}`);
                login();
        }           else if (choice === "3") {
                withdraw();
                // alert(`Your new balance is: $${balance}`);
                login();
        }   else if (choice === "4") {
                alert("Thank you for using our service. Goodbye!");
        }1234

        
    } else if (checkpin !== mypin) {
        const checkSecondTime = prompt(`Incorrect pin, please try again. ${home2}`);
            switch (checkSecondTime) {
                case "1":
                    login();
                    break;
                default:
                    alert("Thank you for using our service. Goodbye!");
                    break;
                
         }
        
    }
}

// home()
// function home() {
//     const choice = prompt(`Welcome! Please choose an option: ${home}`);
//     switch (choice) {
//         case "1":
//             alert(`Your balance is: $${balance}`);
//             home();
//             break;
//         case "2":
//             deposit();
//             break;
//         case "3":
//             withdraw();
//             break;
//         case "4":
//             alert("Thank you for using our service. Goodbye!");
//             break;
//         default:
//             alert("Invalid choice, please try again.");
//             home();
//             break;
//     }
// }