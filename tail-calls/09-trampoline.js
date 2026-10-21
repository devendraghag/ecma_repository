/*
Program: 09 - trampoline
Difficulty: Hard
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: trampoline
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: trampoline.
*/

function bounce(step) {
    while (typeof step === "function") step = step();
    return step;
}
function sum(n, total = 0) {
    return n === 0 ? total : () => sum(n - 1, total + n);
}
console.log(bounce(sum(10000)));
/*
Expected Output:

50005000
*/
