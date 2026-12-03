/*
Program: 02 — Set to array
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.from()
Concept: Set to array
What you will learn:
How to use Array.from() for this specific use case.
*/

console.log(Array.from(new Set([1,2,2,3])).join(","));

/*
Expected Output:

1,2,3
*/
