/*
Program: 06 — mask interpolated value
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Tagged Template Literals
Concept: mask interpolated value
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function mask(strings,...values){return strings[0]+"***"+strings[1];} console.log(mask`Token ${"secret"}`);

/*
Expected Output:

Token ***
*/
