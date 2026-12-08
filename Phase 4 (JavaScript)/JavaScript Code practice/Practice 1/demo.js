const car ={
    type: "Fiat",
    model: "500",
    color: "white"
}
console.log(car.type);
console.log(car['model']);
console.log(car);
console.log(typeof car);


// This keyword 

const person = {
  firstName: "John",
  lastName: "Doe",
  id: 5566,
   getFullName: function() {
    return this.firstName + " "+this.lastName + " "+this.id;
   }
};

console.log(person.getFullName());
console.log(person.getFullName().toUpperCase());