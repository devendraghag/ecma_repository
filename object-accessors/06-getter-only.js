/*
Program: 06 - getter only
Difficulty: Medium
Feature: Getters and Setters
Edition: ES5
Concept: getter only
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: getter only.
*/

function f() {
    "use strict";
    const x = {
        get value() {
            return 7;
        }
    };
    try {
        x.value = 9;
    } catch (e) {
        console.log(e.name);
    }
}
f();
/*
Expected Output:

TypeError
*/
