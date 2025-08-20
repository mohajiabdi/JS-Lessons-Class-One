const home = "1.Balance\n2.Deposit\n3.Withdraw\n4.Exit";
const home2 = "1.Go Back\n2.Exit";
const myPin = 1234;
let balance = 1000;

login();

function login() {
  const checkPin = prompt(`Ku soo Dhawoow adeega EVc-Plus\n
        Fadlan geli PIN-kaaga: `);
  if (checkPin == myPin) {
    // If the PIN is correct, proceed to the main menu
    Home();
  } else {
    const checkSecondTime = prompt(
      `Pinka aad Gelisay waa Khalad\nDib ugu noqo Fadlan\n${home2}`
    );
    switch (checkSecondTime) {
      case "1":
        login();
        break;
      default:
        alert("Waad Mahadsantahay, Nabad Gelyo");
    }
  }
}

function Home() {
  const choice = prompt(`Fadlan dooro adeegga aad rabto:\n\n${home}`);
  switch (choice) {
    case "1":
      // balance
      break;
    case "1":
      // deposit
      break;
    case "1":
      // withdraw
      break;
    default:
      // exit
      alert("Waad Mahadsantahay, Nabad Gelyo");
  }
}
