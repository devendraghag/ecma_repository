/*
Program: 06 — rest in parameter destructuring
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Parameter Destructuring
Concept: rest in parameter destructuring
What you will learn:
How to use Parameter Destructuring for this use case.
*/

function inspect({id,...rest}){console.log(id,Object.keys(rest).join(","));} inspect({id:1,a:2,b:3});

/*
Expected Output:

1 a,b
*/
