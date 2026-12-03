/*
Program: 01 - array arguments
Difficulty: Easy
Feature: Function apply
Edition: ES3
Concept: array arguments
What you will learn:
Pass an array-like argument list and an explicit receiver. Focus: array arguments.
*/

function add(a, b) {
    return a + b;
}
console.log(add.apply(null, [2, 3]));
/*
Expected Output:

5
*/
