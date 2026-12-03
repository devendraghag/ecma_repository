/*
Program: 02 - identity
Difficulty: Easy
Feature: Object Literal Prototype
Edition: ES2015
Concept: identity
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: identity.
*/

const p = {};
console.log(Object.getPrototypeOf({ __proto__: p }) === p);
/*
Expected Output:

true
*/
