/*
Program: 06 - object key
Difficulty: Medium
Feature: Symbol Registry
Edition: ES2015
Concept: object key
What you will learn:
Compare unique symbols with shared symbols from the global registry. Focus: object key.
*/

const key = Symbol.for("id");
console.log({ [key]: 42 }[Symbol.for("id")]);
/*
Expected Output:

42
*/
