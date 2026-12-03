/*
Program: 02 — exclude one field
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object Rest
Concept: exclude one field
What you will learn:
How to use Object Rest for this use case.
*/

const {password,...safe}={name:"A",password:"x"}; console.log(JSON.stringify(safe));

/*
Expected Output:

{"name":"A"}
*/
