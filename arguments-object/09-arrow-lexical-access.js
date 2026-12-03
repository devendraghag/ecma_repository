/*
Program: 09 - arrow lexical access
Difficulty: Hard
Feature: Arguments Object
Edition: ES1+
Concept: arrow lexical access
What you will learn:
Compare normal-function arguments with arrays, rest parameters, and lexical arrow access. Focus: arrow lexical access.
*/

function f(a) {
    return (() => arguments[0])();
}
console.log(f(7));
/*
Expected Output:

7
*/
