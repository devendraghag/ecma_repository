/*
Program: 05 — returning object literal
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Arrow Functions
Concept: returning object literal
What you will learn:
How to use Arrow Functions for this specific use case.
*/

const createUser = name => ({ name, active: true });
console.log(JSON.stringify(createUser("Asha")));

/*
Expected Output:

{"name":"Asha","active":true}
*/
