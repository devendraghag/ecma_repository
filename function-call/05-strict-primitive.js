/*
Program: 05 - strict primitive
Difficulty: Medium
Feature: Function call
Edition: ES3
Concept: strict primitive
What you will learn:
Invoke a normal function with an explicit receiver and individual arguments. Focus: strict primitive.
*/

function read() {
    "use strict";
    return typeof this;
}
console.log(read.call(7));
/*
Expected Output:

number
*/
