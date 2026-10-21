/*
Program: 02 - index
Difficulty: Easy
Feature: Arguments Object
Edition: ES1+
Concept: index
What you will learn:
Compare normal-function arguments with arrays, rest parameters, and lexical arrow access. Focus: index.
*/

function f() {
    return arguments[0];
}
console.log(f("A", "B"));
/*
Expected Output:

A
*/
