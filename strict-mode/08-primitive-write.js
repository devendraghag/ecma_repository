/*
Program: 08 - primitive write
Difficulty: Hard
Feature: Strict Mode
Edition: ES5
Concept: primitive write
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: primitive write.
*/

function f() {
    "use strict";
    try {
        const n = 1;
        n.extra = true;
    } catch (e) {
        console.log(e.name);
    }
}
f();
/*
Expected Output:

TypeError
*/
