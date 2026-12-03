/*
Program: 08 - implications
Difficulty: Hard
Feature: Object Integrity
Edition: ES5
Concept: implications
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: implications.
*/

const x = Object.freeze({ a: 1 });
console.log(Object.isExtensible(x), Object.isSealed(x), Object.isFrozen(x));
/*
Expected Output:

false true true
*/
