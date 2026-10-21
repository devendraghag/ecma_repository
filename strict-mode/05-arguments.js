/*
Program: 05 - arguments
Difficulty: Medium
Feature: Strict Mode
Edition: ES5
Concept: arguments
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: arguments.
*/

function f(a) {
    "use strict";
    arguments[0] = 9;
    console.log(a);
}
f(1);
/*
Expected Output:

1
*/
