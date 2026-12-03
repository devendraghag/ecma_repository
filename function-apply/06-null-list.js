/*
Program: 06 - null list
Difficulty: Medium
Feature: Function apply
Edition: ES3
Concept: null list
What you will learn:
Pass an array-like argument list and an explicit receiver. Focus: null list.
*/

function count() {
    return arguments.length;
}
console.log(count.apply(null, null));
/*
Expected Output:

0
*/
