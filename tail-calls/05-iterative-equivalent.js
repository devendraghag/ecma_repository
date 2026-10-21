/*
Program: 05 - iterative equivalent
Difficulty: Medium
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: iterative equivalent
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: iterative equivalent.
*/

function sum(n) {
    let total = 0;
    while (n > 0) total += n--;
    return total;
}
console.log(sum(5));
/*
Expected Output:

15
*/
