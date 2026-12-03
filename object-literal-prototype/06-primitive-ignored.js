/*
Program: 06 - primitive ignored
Difficulty: Medium
Feature: Object Literal Prototype
Edition: ES2015
Concept: primitive ignored
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: primitive ignored.
*/

console.log(Object.getPrototypeOf({ __proto__: 7 }) === Object.prototype);
/*
Expected Output:

true
*/
