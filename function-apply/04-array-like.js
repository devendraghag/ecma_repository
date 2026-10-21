/*
Program: 04 - array like
Difficulty: Medium
Feature: Function apply
Edition: ES3
Concept: array like
What you will learn:
Pass an array-like argument list and an explicit receiver. Focus: array like.
*/

function join(a, b) {
    return a + b;
}
console.log(join.apply(null, { 0: "A", 1: "B", length: 2 }));
/*
Expected Output:

AB
*/
