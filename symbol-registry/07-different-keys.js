/*
Program: 07 - different keys
Difficulty: Hard
Feature: Symbol Registry
Edition: ES2015
Concept: different keys
What you will learn:
Compare unique symbols with shared symbols from the global registry. Focus: different keys.
*/

console.log(Symbol.for("A") === Symbol.for("B"));
/*
Expected Output:

false
*/
