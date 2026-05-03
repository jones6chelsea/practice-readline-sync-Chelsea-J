const readline = require('readline-sync');
let name = readline.question('What is your name?');
console.log("Hello, " + name + "!");

let answer1 = readline.question("What is the term for a whole number, negative or postive? ");
console.log(answer1);

let answer2 = readline.question("What is an example of a variable? ");
console.log(answer2);

let answer3 = readline.question("How many data type conversions are there? ");
console.log(answer3);

let answer4 = readline.question("What common is used to create a directory? ");
console.log(answer4);

const input = require('readline-sync');
let num1 = Number(input.questionInt("Enter a number: "));
let num2 = Number(input.questionInt("Enter another number: "));
console.log(num1 + num2);
