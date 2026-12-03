/*
Program: 05 — reject when one rejects
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Promise.all()
Concept: reject when one rejects
What you will learn:
How to use Promise.all() for this use case.
*/

Promise.all([Promise.resolve(1),Promise.reject(new Error("bad"))]).catch(e=>console.log(e.message));

/*
Expected Output:

bad
*/
