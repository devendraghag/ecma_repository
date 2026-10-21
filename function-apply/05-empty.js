/*
Program: 05 - empty
Difficulty: Medium
Feature: Function apply
Edition: ES3
Concept: empty
What you will learn:
Pass an array-like argument list and an explicit receiver. Focus: empty.
*/

function count() {
    return arguments.length;
}
console.log(count.apply(null, []));
/*
Expected Output:

0
*/
