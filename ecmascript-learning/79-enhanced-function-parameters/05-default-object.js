/*
Program: 05 — default object for destructuring
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Enhanced Function Parameters
Concept: default object for destructuring
What you will learn:
How to use Enhanced Function Parameters for this use case.
*/

function connect({host="localhost"}={}){console.log(host);} connect();

/*
Expected Output:

localhost
*/
