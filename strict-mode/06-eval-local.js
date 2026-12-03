/*
Program: 06 - eval local
Difficulty: Medium
Feature: Strict Mode
Edition: ES5
Concept: eval local
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: eval local.
*/

function f() {
    "use strict";
    eval("var isolated = 1");
    console.log(typeof isolated);
}
f();
/*
Expected Output:

undefined
*/
