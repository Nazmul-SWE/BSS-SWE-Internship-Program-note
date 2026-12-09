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
// If not found, it returns -1

// LastIndexOf() Method
let text4 = "Please locate where 'locate' occurs!";
let lastIndex = text4.lastIndexOf("locate"); // 21
// console.log(lastIndex);
// It gives the position of the last occurrence of a specified value in a string. It returns -1 if the value is not found.

// JavaScript String search() Method
let text5 = "Please locate where 'locate' occurs!";
let searchIndex = text5.search("locate"); // 7
// console.log(searchIndex);
// It searches a string for a specified value and returns the position of the match. It returns -1 if no match is found.

//indexOf() vs search() → Both methods return the position of the first occurrence of a specified text in a string. However, there are some differences:
// 1. The indexOf() method cannot take a regular expression as an argument, while the search() method can.Like text.search(/locate/); 
// 2. The indexOf() method returns the index of the first occurrence of the specified value, while the search() method returns the index of the first match of the specified regular expression.


// String match() Method
let text6 = "The rain in SPAIN stays mainly in the plain";
let matches = text6.match(/ain/g); // ["ain", "ain", "ain"]
// console.log(matches);
// It searches a string for a match against a regular expression, and returns the matches, as an Array object. If no matches are found, null is returned.   

// String includes() Method
let text7 = "Hello world, welcome to the universe.";
let includesResult = text7.includes("world"); // true
// console.log(includesResult);
// It checks whether a string contains a specified value, returning true or false as appropriate.