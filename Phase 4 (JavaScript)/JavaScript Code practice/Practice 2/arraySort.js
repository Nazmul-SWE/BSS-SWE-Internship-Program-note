// Sort array:
const fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits; // ["Banana", "Orange", "Apple", "Mango"]
fruits.sort(); // ["Apple", "Banana", "Mango", "Orange"]

// Reverse array
fruits.reverse(); // ["Orange", "Mango", "Banana", "Apple"] Alphabetically decending order


// Sorting Numbers:
const points =  [40, 100, 1, 5, 25, 10];
points.sort();  // [1, 10, 100, 25, 40, 5] (Incorrect sorting)
// If numbers are sorted as strings, "25" is bigger than "100", because "2" is bigger than "1".Because of this, the sort() method will produce incorrect result when sorting numbers.You can fix this by providing a compare function:
points.sort(function(a, b){return a - b}); // [1, 5, 10, 25, 40, 100] (Correct sorting) Ascending order
points.sort(function(a, b){return b - a}); // [100, 40, 25, 10, 5, 1] (Correct sorting) Descending order
// Math.max() and Math.min() can be used to find the highest and lowest number in an array:
Math.max.apply(null, points); // 100
Math.min.apply(null, points); // 1  

// 