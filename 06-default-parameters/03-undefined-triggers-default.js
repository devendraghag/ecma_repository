/*
Program: 03 — undefined behavior
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Default Parameters
Concept: undefined behavior
What you will learn:
How to use Default Parameters for this specific use case.
*/

function show(value = 10) { console.log(value); }
show(undefined);

/*
Expected Output:

10
*/
