/*
Program: 10 - bounded processing
Difficulty: Real-world / Interview
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: bounded processing
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: bounded processing.
*/

let count = 0;
for (let i = 0; i < 10000; i++) count++;
console.log(count);
/*
Expected Output:

10000
*/
