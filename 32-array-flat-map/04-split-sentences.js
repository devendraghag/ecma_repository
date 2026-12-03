/*
Program: 04 — one-to-many string tokens
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.flatMap()
Concept: one-to-many string tokens
What you will learn:
How to use Array.flatMap() for this use case.
*/

console.log(["a b","c d"].flatMap(s => s.split(" ")).join(","));

/*
Expected Output:

a,b,c,d
*/
