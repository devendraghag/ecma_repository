/*
Program: 09 — combine destructuring and rest
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Enhanced Function Parameters
Concept: combine destructuring and rest
What you will learn:
How to use Enhanced Function Parameters for this use case.
*/

function inspect({id,...rest}){console.log(id,Object.keys(rest).length);} inspect({id:1,a:2,b:3});

/*
Expected Output:

1 2
*/
