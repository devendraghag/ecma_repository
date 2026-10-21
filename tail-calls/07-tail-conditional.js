/*
Program: 07 - tail conditional
Difficulty: Hard
Feature: Tail Position and Iterative Alternatives
Edition: ES2015
Concept: tail conditional
What you will learn:
Identify proper tail positions without assuming engine tail-call optimization. Focus: tail conditional.
*/

function positive(n) {
    return n > 0 ? "yes" : "no";
}
function classify(n) {
    return positive(n);
}
console.log(classify(1));
/*
Expected Output:

yes
*/
