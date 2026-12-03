/*
Program: 04 — reset loading flag
Difficulty: Medium
Feature: Promise.finally()
Concept: reset loading flag
What you will learn:
How to use Promise.finally() for this use case.
*/

let loading = true;
Promise.resolve("done")
    .finally(() => {
        loading = false;
    })
    .then(() => console.log(loading));

/*
Expected Output:

false
*/
