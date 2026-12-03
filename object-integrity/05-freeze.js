/*
Program: 05 - freeze
Difficulty: Medium
Feature: Object Integrity
Edition: ES5
Concept: freeze
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: freeze.
*/

console.log(Object.isFrozen(Object.freeze({ a: 1 })));
/*
Expected Output:

true
*/
