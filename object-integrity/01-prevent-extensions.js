/*
Program: 01 - prevent extensions
Difficulty: Easy
Feature: Object Integrity
Edition: ES5
Concept: prevent extensions
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: prevent extensions.
*/

console.log(Object.isExtensible(Object.preventExtensions({})));
/*
Expected Output:

false
*/
