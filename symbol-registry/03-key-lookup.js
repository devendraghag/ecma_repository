/*
Program: 03 - key lookup
Difficulty: Easy
Feature: Symbol Registry
Edition: ES2015
Concept: key lookup
What you will learn:
Compare unique symbols with shared symbols from the global registry. Focus: key lookup.
*/

console.log(Symbol.keyFor(Symbol.for("id")));
/*
Expected Output:

id
*/
