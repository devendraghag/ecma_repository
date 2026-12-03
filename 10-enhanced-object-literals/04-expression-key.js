/*
Program: 04 — computed expression key
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Enhanced Object Literals
Concept: computed expression key
What you will learn:
How to use Enhanced Object Literals for this specific use case.
*/

const prefix="user";
const obj={ [`${prefix}Id`]:101 };
console.log(obj.userId);

/*
Expected Output:

101
*/
