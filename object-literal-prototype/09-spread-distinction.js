/*
Program: 09 - spread distinction
Difficulty: Hard
Feature: Object Literal Prototype
Edition: ES2015
Concept: spread distinction
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: spread distinction.
*/

const source = { ["__proto__"]: 7 };
const x = { ...source };
console.log(Object.getPrototypeOf(x) === Object.prototype, x["__proto__"]);
/*
Expected Output:

true 7
*/
