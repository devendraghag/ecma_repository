/*
Program: 07 — short-circuit evaluation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Logical Operators
Concept: short-circuit evaluation
What you will learn:
How to use Logical Operators for this use case.
*/

let called=false; false && (called=true); console.log(called);

/*
Expected Output:

false
*/
