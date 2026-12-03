/*
Program: 01 — first fulfilled result
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promise.any()
Concept: first fulfilled result
What you will learn:
How to use Promise.any() for this use case.
*/

Promise.any([Promise.resolve("A"),Promise.resolve("B")]).then(console.log);

/*
Expected Output:

A
*/
