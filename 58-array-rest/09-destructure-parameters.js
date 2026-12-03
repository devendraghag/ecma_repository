/*
Program: 09 — array parameter destructuring
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array Rest
Concept: array parameter destructuring
What you will learn:
How to use Array Rest for this use case.
*/

function process([type,...values]){console.log(type,values.join(","));} process(["SUM",1,2,3]);

/*
Expected Output:

SUM 1,2,3
*/
