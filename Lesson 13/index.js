// 1. Object

// car , student, person, teacher, etc

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  color: "Red",
};

// factory function and constructor functions

const cat = {
  cod: "Meow",
  sound: function () {
    console.log(this.cod);
  },
};

const dog = {
  sound: function () {
    console.log("wuf");
  },
};

function createAnimal(name, cod) {
  return {
    name: name,
    cod: cod,
    sound: function () {
      console.log(`Animal is ${this.name} and it says ${this.cod}`);
    },
  };
}

const animal1 = createAnimal("Ari", "Maac");
const animal2 = createAnimal("dog", "Wuf");

function createStudent(firstName, lastName, age = 18) {
  return {
    firstName: firstName,
    lastName: lastName,
    age: age,
    fullName: function () {
      return `${this.firstName} ${this.lastName}`;
    },
    great: function () {
      console.log(
        `Hello, my name is ${this.fullName()} and I am ${this.age} years old.`
      );
    },
  };
}

const student1 = createStudent("Ahmed", "Bashiir", 20);
const student2 = createStudent("Anzal", "Farah");

// console.log(student1.fullName());

function createTeacher(name, subject, phone) {
  return {
    name, // shorthand for name: name
    subject, // shorthand for subject: subject
    phone, // shorthand for phone: phone
    teach() {
      // shorthand for teach: function() {}
      console.log(
        `Hello, I am ${this.name}, I teach ${this.subject} and my phone number is ${this.phone}`
      );
    },
  };
}

const teacher1 = createTeacher("Mr. Ali", "Math", "123-456-7890");

const lastName = "Bashiir";
console.log(lastName);
function displayName() {
  const firstName = "Farah";
}
