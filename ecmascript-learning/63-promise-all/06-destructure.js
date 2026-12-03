/*
Program: 06 — destructure results
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Promise.all()
Concept: destructure results
What you will learn:
How to use Promise.all() for this use case.
*/

Promise.all([Promise.resolve("A"),Promise.resolve("B")]).then(([a,b])=>console.log(`${a}:${b}`));

/*
Expected Output:

A:B
*/
