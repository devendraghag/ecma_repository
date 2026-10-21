/*
Program: 09 — error without cause
Difficulty: Hard
Feature: Error cause
Concept: error without cause
What you will learn:
How to use Error cause for this use case.
*/

const e = new Error("plain");
console.log(e.cause);

/*
Expected Output:

undefined
*/
