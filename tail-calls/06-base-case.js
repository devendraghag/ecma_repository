/*
Program: 06 - base case
Difficulty: Medium
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: base case
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: base case.
*/

function sum(n, total = 0) {
    return n === 0 ? total : sum(n - 1, total + n);
}
console.log(sum(0));
/*
Expected Output:

0
*/
