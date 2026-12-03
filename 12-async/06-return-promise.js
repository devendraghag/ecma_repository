/*
Program: 06 — return existing Promise
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: async
Concept: return existing Promise
What you will learn:
How to use async for this specific use case.
*/

async function load(){return Promise.resolve(10);}
load().then(console.log);

/*
Expected Output:

10
*/
