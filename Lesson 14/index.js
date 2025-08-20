// factory functoin and

// camelCase   oneTwoThree

function createCircle(radius) {
  return {
    radius,
    getRadius() {
      console.log(`The radius is ${this.radius}`);
    },
  };
}

const circle1 = createCircle(5);

// constructor functions
// PascalCase
function StoreStduentInfo(name, age) {
  //let this = {};
  this.name = name;
  this.age = age;
  this.info = function () {
    console.log(`Student Name is ${this.name} The age is ${this.age}`);
  };
  //return this;
}
// this and new
const student1 = new StoreStduentInfo("Ahmed", 20);

// arrow functions

function Person(name) {
  // function Person() {}
  (this.name = name),
    (this.greet = function () {
      console.log(`Hello, my name is ${this.name}`);
    });
}

const person1 = new Person("Ali");
const person2 = new Person("Aisha");
const person3 = new Person("Hassan");

//dynamic object creation and usage

// const person = {
//   name: "ali",
//   age: 25,
//   address: {
//     city: "Mogadishu",
//     country: "Somalia",
//   },
//   gender: "male",
// };

const person = {};

person.name = "Asad";
person.id = "12345";
person.age = 30;

person.name = "Ahmed";
// delete person.id;

// person = []; waa qalad // This will throw an error because person is not a constant reference

// new Object() method

const circle = new Object(); // {}

const string = ""; // new string();
let n = 0; // new Number();
const boolean = true; // new Boolean();
n = new Number(5);
//console.log(typeof string); // "string"
//console.log(typeof n); // "number"
//console.log(typeof boolean); // "boolean"

// Variable types

// Primitive types/ value types:
// string,
// number,
// boolean,
// null,
// undefined,

// Reference types/ object types / address types:
// object,
// array,
// function

let x = 5;
let y = x; // y is a copy of x

x = 10; // y remains 5

y = x; // y is now 10

const colors = { color1: "red", color2: "blue", color3: "green", value: 3 };
y = colors.color1; // y is now "red"

colors.color1 = "yellow"; // y remains "red"

let z = { value: 10 };

colors.value = z.value; // colors.value is now 10
y = z.value; // y is now 10

z.value = 20; // y remains 10
