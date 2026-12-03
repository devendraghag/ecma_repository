/*
Program: 03 — fulfilled value passes through
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promise.finally()
Concept: fulfilled value passes through
What you will learn:
How to use Promise.finally() for this use case.
*/

Promise.resolve(5).finally(()=>99).then(console.log);

/*
Expected Output:

5
*/
