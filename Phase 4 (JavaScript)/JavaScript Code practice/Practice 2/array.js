const cars = ["Saab", "Volvo", "BMW"];
cars[0]; // "Saab"
// Arrays are a special type of objects. The typeof operator in JavaScript returns "object" for arrays.
// Array Properties and Methods
cars.length; // 3

// Accessing the First Array Element:
cars[0]; // "Saab"
// last array element
cars[3]= "Mercedes"; // adds a new element to the array
cars.length; // 4
cars;// ["Saab", "Volvo", "BMW", "Mercedes"]
cars[cars.length - 1]; // "Mercedes"

// Looping Array Elements:
const fruits = ["Banana", "Orange", "Apple", "Mango"];
for (let i=0; i<fruits.length; i++) {
    console.log("Index:"+i+" value:"+fruits[i]);}

fruits.push("Kiwi"); // adds a new element to the end of an array
fruits.pop(); // removes the last element of an array
fruits; // ["Banana", "Orange", "Apple", "Mango"]
fruits.shift(); // removes the first element of an array
fruits; // ["Orange", "Apple", "Mango"]
fruits.unshift("Lemon"); // adds a new element to the beginning of an array 
fruits; // ["Lemon", "Orange", "Apple", "Mango"]


// Associative Arrays
const person = [];
person[0] = "John";
person[1] = "Doe";
person[2] = 46;
person.length;    // Will return 3
person[0];        // Will return "John"

// Object Arrays
person["firstName"] = "John";
person["lastName"] = "Doe";
person["age"] = 46;
person.length;     // Will return 0
person[0];         // Will return undefined


// Array or object?

const person1 = {firstName:"John", lastName:"Doe", age:46};
const person2 = ["John", "Doe", 46];
typeof person1; // object
typeof person2; // object
// But we can check this by using Array.isArray() method
Array.isArray(person1); // false
Array.isArray(person2); // true


// Array to string
fruits.toString(); // "Banana,Orange,Apple,Mango"
typeof fruits; // object
typeof fruits.toString(); // string