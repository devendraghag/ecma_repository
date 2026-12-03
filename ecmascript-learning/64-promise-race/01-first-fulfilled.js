/*
Program: 01 — first settlement can fulfill
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Easy
Feature: Promise.race()
Concept: first settlement can fulfill
What you will learn:
How to use Promise.race() for this use case.
*/

Promise.race([Promise.resolve("A"), new Promise(r=>setTimeout(()=>r("B"),10))]).then(console.log);

/*
Expected Output:

A
*/
