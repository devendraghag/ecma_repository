/*
Program: 01 - this
Difficulty: Easy
Feature: Strict Mode
Edition: ES5
Concept: this
What you will learn:
Use strict directives to expose errors and prevent accidental implicit behavior. Focus: this.
*/

function f() {
    "use strict";
    return this;
}
console.log(f());
/*
Expected Output:

undefined
*/
