/*
Program: 05 — empty iterable
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Promise.allSettled()
Concept: empty iterable
What you will learn:
How to use Promise.allSettled() for this use case.
*/

Promise.allSettled([]).then(r=>console.log(r.length));

/*
Expected Output:

0
*/
