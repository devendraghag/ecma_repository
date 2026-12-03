/*
Program: 05 - default
Difficulty: Medium
Feature: Trailing Commas
Edition: ES2017
Concept: default
What you will learn:
Use trailing commas in parameters and calls without introducing extra arguments. Focus: default.
*/

function f(a = 7,) {
    return a;
}
console.log(f());
/*
Expected Output:

7
*/
