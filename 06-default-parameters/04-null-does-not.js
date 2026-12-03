/*
Program: 04 — null does not trigger default
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Default Parameters
Concept: null does not trigger default
What you will learn:
How to use Default Parameters for this specific use case.
*/

function show(value = 10) { console.log(value); }
show(null);

/*
Expected Output:

null
*/
