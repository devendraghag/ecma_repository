/*
Program: 05 — Promise chaining
Difficulty: Medium
Feature: Promises
Concept: Promise chaining
What you will learn:
How to use Promises for this specific use case.
*/

Promise.resolve(2)
    .then((v) => v * 3)
    .then((v) => console.log(v));

/*
Expected Output:

6
*/
