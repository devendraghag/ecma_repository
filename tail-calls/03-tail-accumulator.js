/*
Program: 03 - tail accumulator
Difficulty: Easy
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: tail accumulator
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: tail accumulator.
*/

"use strict";
function sum(n, total = 0) {
    return n === 0 ? total : sum(n - 1, total + n);
}
console.log(sum(5));
/*
Expected Output:

15
*/
