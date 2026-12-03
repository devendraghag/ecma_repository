/*
Program: 04 - delete fixed
Difficulty: Medium
Feature: Strict Mode
Edition: ES5
Concept: delete fixed
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: delete fixed.
*/

function f() {
    "use strict";
    const x = Object.defineProperty({}, "a", { value: 1 });
    try {
        delete x.a;
    } catch (e) {
        console.log(e.name);
    }
}
f();
/*
Expected Output:

TypeError
*/
