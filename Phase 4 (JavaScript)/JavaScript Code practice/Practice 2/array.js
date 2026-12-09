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

// Joining Array Elements
fruits.join(" * "); // "Banana * Orange * Apple * Mango"
console.log(fruits); // ["Banana", "Orange", "Apple", "Mango"]

// Popping and Pushing
const fruits1 = ["Banana", "Orange", "Apple", "Mango"];
const poppedFruit = fruits1.pop(); // removes the last element ("Mango") from fruits1
const pushedFruit = fruits1.push("Kiwi"); // adds a new element ("Kiwi") to fruits1
fruits1; // ["Banana", "Orange", "Apple", "Kiwi"]


// Shipting and Unshifting
const fruits2 = ["Banana", "Orange", "Apple", "Mango"];
const shiftedFruit = fruits2.shift(); // removes the first element ("Banana") from fruits2
const unshiftedFruit = fruits2.unshift("Lemon"); // adds a new element ("Lemon") to fruits2
fruits2; // ["Lemon", "Orange", "Apple", "Mango"]

// Deleting Array Elements
const fruits3 = ["Banana", "Orange", "Apple", "Mango"];
delete fruits3[0]; // removes the first element ("Banana") from fruits3
fruits3; // [empty, "Orange", "Apple", "Mango"]



// Merging (Concatenating) Arrays
// concat two arrays
const myGirls = ["Cecilie", "Lone"];
const myBoys = ["Emil", "Tobias", "Linus"];
const myChildren = myGirls.concat(myBoys); // creates a new array with elements from both myGirls and myBoys
myChildren; // ["Cecilie", "Lone", "Emil", "Tobias", "Linus"]

// concat three arrays
const arr1 = ["Cecilie", "Lone"];
const arr2 = ["Emil", "Tobias", "Linus"];
const arr3 = ["Robin", "Morgan"];
const myChildren1 = arr1.concat(arr2, arr3); // creates a new array with elements from arr1, arr2, and arr3
myChildren1; // ["Cecilie", "Lone", "Emil", "Tobias", "Linus", "Robin", "Morgan"]
const myChildren2 = arr1.concat(arr3 , arr2); // creates a new array with elements from arr1, arr3, and arr2
myChildren2; // ["Cecilie", "Lone", "Robin", "Morgan", "Emil", "Tobias", "Linus"]


// Slicing an Array
const fruits4 = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
const citrus = fruits4.slice(1, 3); // creates a new array with elements from index 1 to index 3 (not included)
citrus; // ["Orange", "Lemon"]


    