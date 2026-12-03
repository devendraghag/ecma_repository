/*
Program: 05 — empty iterable
Difficulty: Medium
Feature: Promise.allSettled()
Concept: empty iterable
What you will learn:
How to use Promise.allSettled() for this use case.
*/

Promise.allSettled([]).then((r) => console.log(r.length));

/*
Expected Output:

0
*/
