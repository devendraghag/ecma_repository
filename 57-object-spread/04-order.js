/*
Program: 04 — spread order matters
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object Spread
Concept: spread order matters
What you will learn:
How to use Object Spread for this use case.
*/

const obj={role:"ADMIN",...{role:"USER"}}; console.log(obj.role);

/*
Expected Output:

USER
*/
