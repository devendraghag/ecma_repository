/*
Program: 04 — copy object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Spread Operator
Concept: copy object
What you will learn:
How to use Spread Operator for this specific use case.
*/

const user = { id:1, name:"A" };
const copy = { ...user };
console.log(copy.name);

/*
Expected Output:

A
*/
