/*
Program: 04 - unregistered key
Difficulty: Medium
Feature: Symbol Registry
Edition: ES2015
Concept: unregistered key
What you will learn:
Compare unique symbols with shared symbols from the global registry. Focus: unregistered key.
*/

console.log(Symbol.keyFor(Symbol("id")));
/*
Expected Output:

undefined
*/
