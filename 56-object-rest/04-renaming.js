/*
Program: 04 — rename and rest
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object Rest
Concept: rename and rest
What you will learn:
How to use Object Rest for this use case.
*/

const {name:userName,...rest}={name:"A",role:"ADMIN"}; console.log(userName,rest.role);

/*
Expected Output:

A ADMIN
*/
