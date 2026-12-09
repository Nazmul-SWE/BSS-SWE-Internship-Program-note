// JavaScript String Length
let text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let length =text.length;
// console.log(length);

// CharAt() Method
let str = "HELLO WORLD";
let char =str.charAt(0);
// console.log(char);


/* - at() → support Negative index  
- charAt() → Character return  not support Negative index
- charCodeAt() →Gives Character- numeric code return
 */
str.at(-1);        // "D"
str.charAt(1);     // "E"
str.charCodeAt(1);// 69
console.log(str.charCodeAt(1));    

// JavaScript String concat() Method
let str1 = "Nazmul";
let str2 = "Mridha";
let result = str1.concat(" ", str2);
//  console.log(result);

// All string methods return a new string. They don't modify the original string.

// Extracting string parts 
// slice(start, end) → return a part of a string from start to end (end not included)
let str3 = "Apple, Banana, Kiwi";
let part = str3.slice(7, 13);
// console.log(part);
text.slice(-12); // "Banana, Kiwi"
text.slice(-12, -6); // "Banana"

// substring(start, end) → return a part of a string from start to end (end not included)
 str3.substring(7, 13); // "Banana"

// Converting uppercase and Lowercase
let text1 = "Hello World";
text1.toUpperCase(); // "HELLO WORLD"
text1.toLowerCase(); // "hello world"


// Replacing String Content
text1.replace("World", "Everyone"); // "Hello Everyone"

// JavaScript String split()
let text2 = "Hello, World!";
let arr = text2.split(", "); // ["Hello", "World!"]
// console.log(arr);

// String indexOf() Method
let text3 = "Please locate where 'locate' occurs!";
let index = text3.indexOf("locate"); // 7
// console.log(index);