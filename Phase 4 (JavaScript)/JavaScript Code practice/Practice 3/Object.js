const person = {
  name: "Nazmul",
  age: 24,
  getName: function () {
    return "Nazmul"; //This called method, in a object if we create this type function
  },
};
// A primitive data type is a data type that can only store a single primitive value.,
// Primitive values are immutable but object are mutable, Object are addressed by reference, not by value.
//Create an Object
const person1 = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue",
};

// Try to create a copy
const x = person1;

// Also we can change the property value
x.age = 10;

// We can add another property outside the object
person1.country = "Bangladesh";
console.log(person1);
console.log;
// for in loop
let text = "";
for (let x in person1) {
  text += person1[x] + " ";
}

document.getElementById("demo").innerHTML = text;
// Object method

const person2 = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};
console.log(person2.fullName);

// Constructor function
function Person(first, last, age) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.fullName = function () {
    return this.firstName + " " + this.lastName;
  };
}
const nazmul = new Person("Nazmul", "Mridha", 24);
const rohim = new Person("Rohim", "", 30);
console.log(nazmul.fullName());

