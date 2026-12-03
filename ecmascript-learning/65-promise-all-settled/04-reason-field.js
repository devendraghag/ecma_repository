/*
Program: 04 — read rejection reason
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Promise.allSettled()
Concept: read rejection reason
What you will learn:
How to use Promise.allSettled() for this use case.
*/

Promise.allSettled([Promise.reject(new Error("x"))]).then(r=>console.log(r[0].reason.message));

/*
Expected Output:

x
*/
