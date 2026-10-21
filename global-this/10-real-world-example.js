/*
Program: 10 - capability check
Difficulty: Real-world / Interview
Feature: globalThis
Edition: ES2020
Concept: capability check
What you will learn:
Access the global object consistently while distinguishing local and module bindings. Focus: capability check.
*/

console.log(typeof globalThis.Promise === "function");
/*
Expected Output:

true
*/
