/*
Program: 03 - null
Difficulty: Easy
Feature: Object Literal Prototype
Edition: ES2015
Concept: null
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: null.
*/

console.log(Object.getPrototypeOf({ __proto__: null }));
/*
Expected Output:

null
*/
