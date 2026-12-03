/*
Program: 05 - computed data key
Difficulty: Medium
Feature: Object Literal Prototype
Edition: ES2015
Concept: computed data key
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: computed data key.
*/

const x = { ["__proto__"]: 7 };
console.log(Object.hasOwn(x, "__proto__"), x["__proto__"]);
/*
Expected Output:

true 7
*/
