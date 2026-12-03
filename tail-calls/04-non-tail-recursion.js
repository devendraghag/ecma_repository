/*
Program: 04 - non tail recursion
Difficulty: Medium
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: non tail recursion
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: non tail recursion.
*/

function sum(n) {
    return n === 0 ? 0 : n + sum(n - 1);
}
console.log(sum(5));
/*
Expected Output:

15
*/
