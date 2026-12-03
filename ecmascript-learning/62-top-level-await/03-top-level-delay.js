/*
Program: 03 — await delayed initialization
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Easy
Feature: Top-Level await
Concept: await delayed initialization
What you will learn:
How to use Top-Level await for this use case.
*/

const delay = ms => new Promise(r => setTimeout(r, ms));
await delay(5);
console.log("ready");

/*
Expected Output:

ready
*/
