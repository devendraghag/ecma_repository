/*
Program: 09 - callee restricted
Difficulty: Hard
Feature: Strict Mode
Edition: ES5
Concept: callee restricted
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: callee restricted.
*/

function f() {
    "use strict";
    try {
        console.log(arguments.callee);
    } catch (e) {
        console.log(e.name);
    }
}
f();
/*
Expected Output:

TypeError
*/
