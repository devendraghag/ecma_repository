/*
Program: 04 — empty iterable
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Promise.all()
Concept: empty iterable
What you will learn:
How to use Promise.all() for this use case.
*/

Promise.all([]).then(v=>console.log(v.length));

/*
Expected Output:

0
*/
