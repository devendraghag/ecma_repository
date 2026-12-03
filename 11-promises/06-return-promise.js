/*
Program: 06 — return Promise from then
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Promises
Concept: return Promise from then
What you will learn:
How to use Promises for this specific use case.
*/

Promise.resolve(5).then(v=>Promise.resolve(v+5)).then(v=>console.log(v));

/*
Expected Output:

10
*/
