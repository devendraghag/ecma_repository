/*
Program: 07 - own overrides
Difficulty: Hard
Feature: Object Literal Prototype
Edition: ES2015
Concept: own overrides
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: own overrides.
*/

const x = { __proto__: { role: "USER" }, role: "ADMIN" };
console.log(x.role);
/*
Expected Output:

ADMIN
*/
