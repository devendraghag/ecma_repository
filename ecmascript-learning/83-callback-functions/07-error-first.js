/*
Program: 07 — error-first callback concept
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Callback Functions
Concept: error-first callback concept
What you will learn:
How to use Callback Functions for this use case.
*/

function read(cb){cb(null,"data");} read((err,data)=>console.log(err??data));

/*
Expected Output:

data
*/
