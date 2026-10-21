/*
Program: 03 — create Promise
Difficulty: Easy
Feature: Promises
Concept: create Promise
What you will learn:
How to use Promises for this specific use case.
*/

const p = new Promise((resolve) => resolve(42));
p.then((v) => console.log(v));

/*
Expected Output:

42
*/
