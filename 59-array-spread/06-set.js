/*
Program: 06 — spread Set into array
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array Spread
Concept: spread Set into array
What you will learn:
How to use Array Spread for this use case.
*/

console.log([...new Set([1,2,2,3])].join(","));

/*
Expected Output:

1,2,3
*/
