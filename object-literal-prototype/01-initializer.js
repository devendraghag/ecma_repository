/*
Program: 01 - initializer
Difficulty: Easy
Feature: Object Literal Prototype
Edition: ES2015
Concept: initializer
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: initializer.
*/

const p = { role: "USER" };
const x = { __proto__: p };
console.log(x.role);
/*
Expected Output:

USER
*/
