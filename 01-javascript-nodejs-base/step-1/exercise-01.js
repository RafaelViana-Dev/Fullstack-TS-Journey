// Personalized welcome
let fullName = "Rafael Viana";
console.log(`Hello ${fullName}! how are you ?`);

// Age calculation
let currentYear = 2026;
let yearOfBirth = 2008;
console.log("You have ", currentYear - yearOfBirth, " years");

// Location message
let country = "Brasil";
let state = "Tocantins";
let city = "Araguaína";
console.log(`You are in ${city} - ${state}, ${country}`);

// Variable type
let hasWallet = true;
console.log(typeof hasWallet);

// Simple banking simulation
let balance = 0;
balance = balance + 200;
balance = balance - 50;
console.log("Your balance is $",balance);

// Average grade
let mathematics = 8;
let portugues = 10;
let sciences = 9;
let average = (mathematics + portugues + sciences) / 3;
console.log("Average grade is ", average);

// Salary adjustment
let wage = 3000;
let increase = (wage * 10) / 100;
let newSalary = wage + increase;
console.log("You received a raise for your excellent service; your new salary is $", newSalary);

// Click counter
let clicks = 0;
console.log("Clicks: ", clicks);

clicks = 1;
console.log("Clicks: ", clicks);

clicks = 2;
console.log("Clicks: ", clicks);

clicks = 3;
console.log("The button was clicked", clicks ,"times");

// Constants cannot be changed
const pi = 3.14;
// pi = 3;
/* When attempting to change the constant "pi", the compiler threw a "TypeError: Assignment to constant variable", 
indicating that the variable is of a constant type and cannot be modified*/

// Concatenating different types
let aiModel = "Gemini";
let aiFamilly = 4;
let concatenation = aiModel + aiFamilly;
console.log(concatenation); 
console.log(typeof concatenation);