// Array forEach():
const numbers =[45,4,9,16,25];
function myFunction(value, index, array) {
// console.log(value);
// console.log(index);
// console.log(array);
// console.log("---------");

}
numbers.forEach(myFunction);
 


// Array map():
const numbers1 =[45,4,9,16,25]; 
function myFunction1(value){
    return value * 2;
}

const result1 = numbers1.map(myFunction1);
// console.log(result1); // [90, 8, 18, 32, 50]


// Array filter():  
function myFunction2(value,index,array){
    return value >18;
}
const newResult = numbers.filter(myFunction2);
console.log(newResult); 

// Array reduce:

let sum = numbers.reduce(myFunction);
console.log(sum);
function myFunction(total, value, index, array) {
  return total + value;
}