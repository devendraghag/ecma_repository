/*
Program: 02 — callback receives data
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Callback Functions
Concept: callback receives data
What you will learn:
How to use Callback Functions for this use case.
*/

function process(value,cb){cb(value*2);} process(5,console.log);

/*
Expected Output:

10
*/
