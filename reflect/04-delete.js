/*
Program: 04 - delete
Difficulty: Medium
Feature: Reflect
Edition: ES2015
Concept: delete
What you will learn:
Use explicit reflection operations with predictable return values. Focus: delete.
*/

const x = { a: 1 };
console.log(Reflect.deleteProperty(x, "a"));
/*
Expected Output:

true
*/
