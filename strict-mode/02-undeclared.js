/*
Program: 02 - undeclared
Difficulty: Easy
Feature: Strict Mode
Edition: ES5
Concept: undeclared
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: undeclared.
*/

function f() {
    "use strict";
    try {
        courseUndeclared = 1;
    } catch (e) {
        console.log(e.name);
    }
}
f();
/*
Expected Output:

ReferenceError
*/
