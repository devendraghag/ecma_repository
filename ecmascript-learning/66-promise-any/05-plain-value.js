/*
Program: 05 — plain value can fulfill
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Promise.any()
Concept: plain value can fulfill
What you will learn:
How to use Promise.any() for this use case.
*/

Promise.any([42,Promise.resolve(7)]).then(console.log);

/*
Expected Output:

42
*/
