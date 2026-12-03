/*
Program: 02 - non tail addition
Difficulty: Easy
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: non tail addition
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: non tail addition.
*/

function next(n) {
    return n + 1;
}
function run(n) {
    return 1 + next(n);
}
console.log(run(2));
/*
Expected Output:

4
*/
