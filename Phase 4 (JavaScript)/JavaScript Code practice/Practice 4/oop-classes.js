// Practice OOP and Classes
// These examples use simple classes and objects.

const classOutput = document.querySelector("#class-output");

function showClassResult(message) {
    const line = document.createElement("p");
    line.textContent = message;
    classOutput.appendChild(line);
}

// Problem 1: Create a basic Person class.
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    sayHello() {
        return "Hello, my name is " + this.name + ".";
    }
}

const person1 = new Person("Nazmul", 24);
showClassResult(person1.sayHello());


// Problem 2: Add a method that checks the person's age.
Person.prototype.isAdult = function () {
    return this.age >= 18;
};

showClassResult(person1.name + " is an adult: " + person1.isAdult());


// Problem 3: Create a child class using inheritance.
class Employee extends Person {
    constructor(name, age, jobTitle) {
        super(name, age);
        this.jobTitle = jobTitle;
    }

    getJobInfo() {
        return this.name + " works as a " + this.jobTitle + ".";
    }
}

const employee1 = new Employee("Sakib", 25, "Web Developer");
showClassResult(employee1.getJobInfo());


// Problem 4: Use a private field.
class BankAccount {
    #balance;

    constructor(owner, balance) {
        this.owner = owner;
        this.#balance = balance;
    }

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
        }
    }

    getBalance() {
        return this.#balance;
    }
}

const account1 = new BankAccount("Mina", 1000);
account1.deposit(500);
showClassResult(account1.owner + "'s balance: Tk " + account1.getBalance());


// Problem 5: Use a static method.
class MathHelper {
    static double(number) {
        return number * 2;
    }
}

showClassResult("Double of 12: " + MathHelper.double(12));
