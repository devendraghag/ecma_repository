/*
Program: 04 — array-like object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.from()
Concept: array-like object
What you will learn:
How to use Array.from() for this specific use case.
*/

const like={0:"A",1:"B",length:2}; console.log(Array.from(like).join(","));

/*
Expected Output:

A,B
*/
