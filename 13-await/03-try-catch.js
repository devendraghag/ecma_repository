/*
Program: 03 — catch rejected Promise
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: await
Concept: catch rejected Promise
What you will learn:
How to use await for this specific use case.
*/

async function run(){try{await Promise.reject(new Error("no"));}catch(e){console.log(e.message);}} run();

/*
Expected Output:

no
*/
