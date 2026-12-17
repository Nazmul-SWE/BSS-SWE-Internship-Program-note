

// 1. Creating an Object
const student = {
    name: "Nazmul",
    age: 24,
    department: "CSE",
    university: "University of Asia Pacific"
};

console.log(student.name);
console.log(student.age);

// 2. Adding, Updating and Deleting Properties
// Add a new property
student.email = "nazmulmriha680@gmail.com";
// Update an existing property
student.age = 25;
// Remove a property
delete student.email;
console.log(student);


// 3. Loop Through an Object
let studentInfo = "";
for (let key in student) {
    studentInfo += key + ": " + student[key] + "\n";
}
console.log(studentInfo);

// 4. Object Methods
const person = {
    firstName: "Nazmul",
    lastName: "Mridha",
    age: 24,

    getFullName: function() {
        return this.firstName + " " + this.lastName;
    },

    getDetails: function() {
        return this.getFullName() + " is " + this.age + " years old.";
    }
};

console.log(person.getFullName());
console.log(person.getDetails());

// 5. Object Reference
const person1 = {
    name: "Nazmul",
    age: 24
};

// Both variables refer to the same object
const person2 = person1;
person2.age = 30;
console.log(person1.age); // 30
console.log(person2.age); // 30


// 6. Constructor Function
function Person(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;

    this.getFullName = function() {
        return this.firstName + " " + this.lastName;
    };
}

const personA = new Person("Nazmul", "Mridha", 24);
const personB = new Person("Rahim", "Ahmed", 25);
const personC = new Person("Karim", "Hasan", 28);

console.log(personA.getFullName());
console.log(personB.getFullName());
console.log(personC.getFullName());

// 7. Car Constructor
function Car(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;

    this.getCarInfo = function() {
        return this.brand + " " + this.model + " (" + this.year + ")";
    };
}
const car1 = new Car("Toyota", "Corolla", 2022);
const car2 = new Car("Honda", "Civic", 2023);
console.log(car1.getCarInfo());
console.log(car2.getCarInfo());


// 8. Bank Account
function BankAccount(owner, balance) {
    this.owner = owner;
    this.balance = balance;

    this.deposit = function(amount) {
        if (amount > 0) {
            this.balance += amount;
            return "Deposit successful.";
        }

        return "Invalid amount.";
    };

    this.withdraw = function(amount) {
        if (amount <= 0) {
            return "Invalid amount.";
        }

        if (amount > this.balance) {
            return "Insufficient balance.";
        }

        this.balance -= amount;
        return "Withdrawal successful.";
    };

    this.getBalance = function() {
        return this.balance;
    };
}

const account = new BankAccount("Nazmul", 5000);
console.log(account.deposit(2000));
console.log(account.withdraw(1000));
console.log(account.getBalance());

// 9. Nested Objects
const profile = {
    name: "Nazmul",
    address: {
        city: "Dhaka",
        country: "Bangladesh"
    },
    skills: {
        frontend: "JavaScript",
        backend: "Python"
    }
};
console.log(profile.address.city);
console.log(profile.skills.backend);





