/*
Program: 08 - strict receiver
Difficulty: Hard
Feature: Function apply
Edition: ES3
Concept: strict receiver
What you will learn:
Pass an array-like argument list and an explicit receiver. Focus: strict receiver.
*/

function read() {
    "use strict";
    return this;
}
console.log(read.apply(undefined, []));
/*
Expected Output:

undefined
*/
