/*
Program: 03 - frozen write
Difficulty: Easy
Feature: Strict Mode
Edition: ES5
Concept: frozen write
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: frozen write.
*/

function f() {
    "use strict";
    const x = Object.freeze({ a: 1 });
    try {
        x.a = 2;
    } catch (e) {
        console.log(e.name);
    }
}
f();
/*
Expected Output:

TypeError
*/
