/*
Program: 05 - spread
Difficulty: Medium
Feature: Arguments Object
Edition: ES1+
Concept: spread
What you will learn:
Compare normal-function arguments with arrays, rest parameters, and lexical arrow access. Focus: spread.
*/

function f() {
    return [...arguments].join(",");
}
console.log(f("A", "B"));
/*
Expected Output:

A,B
*/
