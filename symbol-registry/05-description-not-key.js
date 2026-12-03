/*
Program: 05 - description not key
Difficulty: Medium
Feature: Symbol Registry
Edition: ES2015
Concept: description not key
What you will learn:
Compare unique symbols with shared symbols from the global registry. Focus: description not key.
*/

console.log(Symbol("id").description, Symbol.keyFor(Symbol("id")));
/*
Expected Output:

id undefined
*/
