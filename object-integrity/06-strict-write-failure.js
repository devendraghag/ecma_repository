/*
Program: 06 - strict write failure
Difficulty: Medium
Feature: Object Integrity
Edition: ES5
Concept: strict write failure
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: strict write failure.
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
