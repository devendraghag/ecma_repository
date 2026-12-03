/*
Program: 09 — module initialization ordering concept
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Top-Level await
Concept: module initialization ordering concept
What you will learn:
How to use Top-Level await for this use case.
*/

const first = await Promise.resolve("config");
const second = `${first}-ready`;
console.log(second);

/*
Expected Output:

config-ready
*/
