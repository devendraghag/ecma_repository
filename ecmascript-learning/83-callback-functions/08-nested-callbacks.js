/*
Program: 08 — nested callback flow
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Callback Functions
Concept: nested callback flow
What you will learn:
How to use Callback Functions for this use case.
*/

function one(cb){cb(1);} function two(v,cb){cb(v+1);} one(a=>two(a,b=>console.log(b)));

/*
Expected Output:

2
*/
