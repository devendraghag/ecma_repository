/*
Program: 02 — rejected Promise
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promises
Concept: rejected Promise
What you will learn:
How to use Promises for this specific use case.
*/

Promise.reject(new Error("FAIL")).catch(error => console.log(error.message));

/*
Expected Output:

FAIL
*/
