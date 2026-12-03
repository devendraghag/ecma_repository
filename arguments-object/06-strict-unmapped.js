/*
Program: 06 - strict unmapped
Difficulty: Medium
Feature: Arguments Object
Edition: ES1+
Concept: strict unmapped
What you will learn:
Compare normal-function arguments with arrays, rest parameters, and lexical arrow access. Focus: strict unmapped.
*/

function f(a) {
    "use strict";
    arguments[0] = 9;
    return a;
}
console.log(f(1));
/*
Expected Output:

1
*/
