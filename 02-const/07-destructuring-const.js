/*
Program: 07 — destructuring into constants
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: const
Concept: destructuring into constants
What you will learn:
How to use const for this specific use case.
*/

const user = { id: 7, name: "Neha" };
const { id, name } = user;
console.log(id, name);

/*
Expected Output:

7 Neha
*/
