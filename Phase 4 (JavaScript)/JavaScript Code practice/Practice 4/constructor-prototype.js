// 01 - Constructor Functions and Prototypes

const constructorOutput = document.querySelector("#constructor-output");

function showConstructorResult(message) {
    const line = document.createElement("p");
    line.textContent = message;
    constructorOutput.appendChild(line);
}

// Problem 1: Create a Student using a constructor function.
function Student(name, age, department) {
    this.name = name;
    this.age = age;
    this.department = department;
}

const student1 = new Student("Rahim", 22, "CSE");
const student2 = new Student("Mitu", 21, "EEE");

showConstructorResult("Student 1: " + student1.name + ", " + student1.age);
showConstructorResult("Student 2: " + student2.name + ", " + student2.department);


// Problem 2: Add a method through the prototype.
// Every Student object can use this same method.
Student.prototype.introduce = function () {
    return "Hi, I am " + this.name + " from " + this.department + ".";
};

showConstructorResult(student1.introduce());


// Problem 3: Create a Book constructor.
function Book(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
}

Book.prototype.getDetails = function () {
    return this.title + " by " + this.author + " - Tk " + this.price;
};

const myBook = new Book("JavaScript Basics", "John", 450);
showConstructorResult(myBook.getDetails());

