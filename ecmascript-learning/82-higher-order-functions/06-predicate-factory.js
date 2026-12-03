/*
Program: 06 — return predicate function
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Higher-Order Functions
Concept: return predicate function
What you will learn:
How to use Higher-Order Functions for this use case.
*/

const greaterThan=n=>value=>value>n; console.log([1,5,10].filter(greaterThan(4)).join(","));

/*
Expected Output:

5,10
*/
