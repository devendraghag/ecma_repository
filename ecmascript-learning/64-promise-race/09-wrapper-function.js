/*
Program: 09 — reusable race wrapper
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Promise.race()
Concept: reusable race wrapper
What you will learn:
How to use Promise.race() for this use case.
*/

const fastest=(...ps)=>Promise.race(ps); fastest(Promise.resolve("x"),Promise.resolve("y")).then(console.log);

/*
Expected Output:

x
*/
