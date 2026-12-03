/*
Program: 02 — single values stay single
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.flatMap()
Concept: single values stay single
What you will learn:
How to use Array.flatMap() for this use case.
*/

console.log([1,2,3].flatMap(n => n*2).join(","));

/*
Expected Output:

2,4,6
*/
