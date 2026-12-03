/*
Program: 07 — parallel independent initialization
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Top-Level await
Concept: parallel independent initialization
What you will learn:
How to use Top-Level await for this use case.
*/

const [a, b] = await Promise.all([Promise.resolve(1), Promise.resolve(2)]);
console.log(a + b);

/*
Expected Output:

3
*/
