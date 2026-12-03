/*
Program: 08 - fake prototype
Difficulty: Hard
Feature: Array isArray
Edition: ES5
Concept: fake prototype
What you will learn:
Distinguish actual arrays from array-like objects and typed arrays. Focus: fake prototype.
*/

console.log(Array.isArray(Object.create(Array.prototype)));
/*
Expected Output:

false
*/
