/*
Program: 01 - count
Difficulty: Easy
Feature: Arguments Object
Edition: ES1+
Concept: count
What you will learn:
Compare normal-function arguments with arrays, rest parameters, and lexical arrow access. Focus: count.
*/

function f() {
    return arguments.length;
}
console.log(f(1, 2, 3));
/*
Expected Output:

3
*/
