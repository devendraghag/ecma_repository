/*
Program: 09 — options object pattern
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Parameter Destructuring
Concept: options object pattern
What you will learn:
How to use Parameter Destructuring for this use case.
*/

function request({method="GET",timeout=1000}={}){console.log(`${method}:${timeout}`);} request({method:"POST"});

/*
Expected Output:

POST:1000
*/
