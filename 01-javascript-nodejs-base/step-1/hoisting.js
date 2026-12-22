/* When a variable is displayed before its cration with "var", hoisting raises this variable, returning undefined in the terminal and continues the execution of the script, when the same happens but now with the variable being declared with "let", "const" or globally, the system stops and does not advance the execution of the script */

console.log(num);

var num = 1;
console.log(num);

// console.log(num2);
// let num2 = 2;
// console.log(num2);