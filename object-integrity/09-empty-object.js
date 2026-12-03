/*
Program: 09 - empty object
Difficulty: Hard
Feature: Object Integrity
Edition: ES5
Concept: empty object
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: empty object.
*/

const x = Object.preventExtensions({});
console.log(Object.isSealed(x), Object.isFrozen(x));
/*
Expected Output:

true true
*/
