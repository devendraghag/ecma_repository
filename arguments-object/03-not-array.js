/*
Program: 03 - not array
Difficulty: Easy
Feature: Arguments Object
Edition: ES1+
Concept: not array
What you will learn:
Compare normal-function arguments with arrays, rest parameters, and lexical arrow access. Focus: not array.
*/

function f() {
    return Array.isArray(arguments);
}
console.log(f(1));
/*
Expected Output:

false
*/
