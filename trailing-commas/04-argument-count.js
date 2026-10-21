/*
Program: 04 - argument count
Difficulty: Medium
Feature: Trailing Commas
Edition: ES2017
Concept: argument count
What you will learn:
Use trailing commas in parameters and calls without introducing extra arguments. Focus: argument count.
*/

function f(a,) {
    return arguments.length;
}
console.log(f(1,));
/*
Expected Output:

1
*/
