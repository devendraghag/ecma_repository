/*
Program: 01 - tail return
Difficulty: Easy
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: tail return
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: tail return.
*/

function next(n) {
    return n + 1;
}
function run(n) {
    "use strict";
    return next(n);
}
console.log(run(2));
/*
Expected Output:

3
*/
