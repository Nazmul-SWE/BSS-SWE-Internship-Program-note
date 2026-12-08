function add(a, b) {
  return a + b;
}
function sub(a, b) {
  return a - b;
}

function mul(a, b) {
  return a * b;
}

function div(a, b) {
  return a / b;
}

console.log(add(10, 5)); // Output: 15
console.log(sub(10, 5)); // Output: 5
console.log(mul(10, 5)); // Output: 50
console.log(div(10, 5)); // Output: 2


// Problem solve Farenheit to Celsius conversion
function farenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;   
}
console.log(farenheitToCelsius(32)); // Output: 0
console.log(farenheitToCelsius(212)); // Output: 100


// Writing full name of mine
 function fullName(firstName, LastName){
    console.log(firstName +" "+ LastName);
 }

 fullName("Nazmul", "Mridha"); // Output: Nazmul Mridha



