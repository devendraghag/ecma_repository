/*
Program: 08 - small factorial accumulator
Difficulty: Hard
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: small factorial accumulator
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: small factorial accumulator.
*/

function factorial(n, total = 1) {
    return n <= 1 ? total : factorial(n - 1, total * n);
}
console.log(factorial(5));
/*
Expected Output:

120
*/
