/*
Program: 01 — pass callback
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Callback Functions
Concept: pass callback
What you will learn:
How to use Callback Functions for this use case.
*/

function run(cb){cb();} run(()=>console.log("done"));

/*
Expected Output:

done
*/
