/*
Program: 01 — object property names
Difficulty: Easy
Feature: for...in
Concept: object property names
What you will learn:
How to use for...in for this specific use case.
*/

const user = { name: "A", age: 30 };
for (const key in user) console.log(key);

/*
Expected Output:

name
age
*/
