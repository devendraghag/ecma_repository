/*
Program: 04 - strict null
Difficulty: Medium
Feature: Function call
Edition: ES3
Concept: strict null
What you will learn:
Invoke a normal function with an explicit receiver and individual arguments. Focus: strict null.
*/

function read() {
    "use strict";
    return this;
}
console.log(read.call(null));
/*
Expected Output:

null
*/
