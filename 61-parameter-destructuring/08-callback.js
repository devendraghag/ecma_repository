/*
Program: 08 — destructuring in callback
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Parameter Destructuring
Concept: destructuring in callback
What you will learn:
How to use Parameter Destructuring for this use case.
*/

const users=[{name:"A"},{name:"B"}]; console.log(users.map(({name})=>name).join(","));

/*
Expected Output:

A,B
*/
