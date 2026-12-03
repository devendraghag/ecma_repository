/*
Program: 02 - registered
Difficulty: Easy
Feature: Symbol Registry
Edition: ES2015
Concept: registered
What you will learn:
Compare unique symbols with shared symbols from the global registry. Focus: registered.
*/

console.log(Symbol.for("id") === Symbol.for("id"));
/*
Expected Output:

true
*/
