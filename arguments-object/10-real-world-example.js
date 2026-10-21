/*
Program: 10 - rest difference
Difficulty: Real-world / Interview
Feature: Arguments Object
Edition: ES1+
Concept: rest difference
What you will learn:
Compare normal-function arguments with arrays, rest parameters, and lexical arrow access. Focus: rest difference.
*/

function f(first, ...rest) {
    console.log(arguments.length, rest.length, Array.isArray(rest));
}
f("header", 10, 20);
/*
Expected Output:

3 2 true
*/
