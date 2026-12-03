/*
Program: 08 — chain immutable updates
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.with()
Concept: chain immutable updates
What you will learn:
How to use Array.with() for this use case.
*/

console.log([1,2,3].with(0,10).with(2,30).join(","));

/*
Expected Output:

10,2,30
*/
