/*
Program: 08 - default unmapped
Difficulty: Hard
Feature: Arguments Object
Edition: ES1+
Concept: default unmapped
What you will learn:
Compare normal-function arguments with arrays, rest parameters, and lexical arrow access. Focus: default unmapped.
*/

function f(a = 1) {
    arguments[0] = 9;
    return a;
}
console.log(f(2));
/*
Expected Output:

2
*/
