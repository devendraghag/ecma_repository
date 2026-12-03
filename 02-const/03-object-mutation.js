/*
Program: 03 — object mutation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: const
Concept: object mutation
What you will learn:
How to use const for this specific use case.
*/

const user = { name: "Amit", role: "USER" };
user.role = "ADMIN";
console.log(user.role);

/*
Expected Output:

ADMIN
*/
