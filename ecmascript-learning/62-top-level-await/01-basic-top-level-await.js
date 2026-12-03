/*
Program: 01 — await a resolved Promise at module scope
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Top-Level await
Concept: await a resolved Promise at module scope
What you will learn:
How to use Top-Level await for this use case.
*/

const value = await Promise.resolve(10);
console.log(value);

/*
Expected Output:

10
*/
