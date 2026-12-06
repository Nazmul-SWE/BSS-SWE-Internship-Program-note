// Constant Arrays:
const array = [1, 2, 3, 4, 5];
console.log(array); // [1,2,3,4,5]
array[0] = 10;
console.log(array); // [10,2,3,4,5]
array.push(6);
console.log(array); // [10,2,3,4,5,6]

// Constant Objects:
const car = { type: "Fiat", model: "500", color: "white" };
console.log(car); // { type: "Fiat", model: "500", color: "white" }
car.color = "red";
car.owner ="Nazmul";
console.log(car); // { type: "Fiat", model: "500", color: "red", owner: "Nazmul" }


/*When to use JavaScript const?
Always declare a variable with const when you know that the value should not be changed.

Use const when you declare:

A new Array
A new Object
A new Function
A new RegExp */