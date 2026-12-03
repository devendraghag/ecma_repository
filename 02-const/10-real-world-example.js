/*
Program: 10 — const with let in business logic
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: const
Concept: const with let in business logic
What you will learn:
How to use const for this specific use case.
*/

const baseSalary = 50000;
let bonus = 0;
const rating = 5;
if (rating === 5) bonus = 10000;
const finalSalary = baseSalary + bonus;
console.log(finalSalary);

/*
Expected Output:

60000
*/
