/*
Program: 04 - not own property
Difficulty: Medium
Feature: Object Literal Prototype
Edition: ES2015
Concept: not own property
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: not own property.
*/

console.log(Object.hasOwn({ __proto__: {} }, "__proto__"));
/*
Expected Output:

false
*/
