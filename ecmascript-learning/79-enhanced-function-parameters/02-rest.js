/*
Program: 02 — rest parameter
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Enhanced Function Parameters
Concept: rest parameter
What you will learn:
How to use Enhanced Function Parameters for this use case.
*/

function sum(...n){console.log(n.reduce((a,b)=>a+b,0));} sum(1,2,3);

/*
Expected Output:

6
*/
