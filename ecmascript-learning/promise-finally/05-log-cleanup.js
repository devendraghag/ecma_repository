/*
Program: 05 — cleanup logging
Difficulty: Medium
Feature: Promise.finally()
Concept: cleanup logging
What you will learn:
How to use Promise.finally() for this use case.
*/

Promise.resolve("x")
    .finally(() => console.log("finished"))
    .then(() => {});

/*
Expected Output:

finished
*/
