/*
Program: 07 - prototype
Difficulty: Hard
Feature: Reflect
Edition: ES2015
Concept: prototype
What you will learn:
Use explicit reflection operations with predictable return values. Focus: prototype.
*/

const p = {};
const x = {};
console.log(Reflect.setPrototypeOf(x, p), Reflect.getPrototypeOf(x) === p);
/*
Expected Output:

true true
*/
