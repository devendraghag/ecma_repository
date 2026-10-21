/*
Program: 02 — ignore earlier rejection
Difficulty: Easy
Feature: Promise.any()
Concept: ignore earlier rejection
What you will learn:
How to use Promise.any() for this use case.
*/

Promise.any([
    Promise.reject("bad"),
    new Promise((r) => setTimeout(() => r("good"), 5))
]).then(console.log);

/*
Expected Output:

good
*/
