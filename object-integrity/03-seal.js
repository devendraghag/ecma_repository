/*
Program: 03 - seal
Difficulty: Easy
Feature: Object Integrity
Edition: ES5
Concept: seal
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: seal.
*/

console.log(Object.isSealed(Object.seal({ a: 1 })));
/*
Expected Output:

true
*/
