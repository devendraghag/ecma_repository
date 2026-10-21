/*
Program: 04 - convert
Difficulty: Medium
Feature: Arguments Object
Edition: ES1+
Concept: convert
What you will learn:
Compare normal-function arguments with arrays, rest parameters, and lexical arrow access. Focus: convert.
*/

function f() {
    return Array.from(arguments).reduce((a, b) => a + b, 0);
}
console.log(f(1, 2, 3));
/*
Expected Output:

6
*/
