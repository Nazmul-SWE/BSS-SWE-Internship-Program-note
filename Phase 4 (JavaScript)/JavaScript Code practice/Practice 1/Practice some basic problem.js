//Problem1: Declare PI = 3.14 as a constant and r = 5 as a variable. Print the circle area.
const PI =3.14;
let r = 5;
console.log("Area :" ,PI*r*r);

//Problem2: Write a function that returns the larger of two numbers
function largerNumber(num1, num2) {
  if (num1 > num2) {
    return num1;
  } else {
    return num2;
  } 
}
console.log("Larger number is: ", largerNumber(10, 20));




/* Problem3: Write a function that takes a number as input and returns whether it is even or odd.
*/
function evenOrOdd(num) {   
if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  } 
}
console.log("Number is: ", evenOrOdd(7));

/* Problem4: Write a function that takes a string as input and returns the number of vowels in the string.
*/
function countVowels(str) {
  let count = 0;
  const vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}
console.log("Number of vowels is: ", countVowels("Hello, World!"));


/* Problem5: Print the sum of 1 to 5 using a loop. */
let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log("Sum of 1 to 5 is: ", sum);