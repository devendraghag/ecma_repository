/*
Program: 03 — filter by returning empty arrays
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.flatMap()
Concept: filter by returning empty arrays
What you will learn:
How to use Array.flatMap() for this use case.
*/

console.log([1,2,3,4].flatMap(n => n%2===0 ? [n] : []).join(","));

/*
Expected Output:

2,4
*/
