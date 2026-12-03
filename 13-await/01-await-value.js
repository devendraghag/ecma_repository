/*
Program: 01 — await resolved value
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: await
Concept: await resolved value
What you will learn:
How to use await for this specific use case.
*/

async function run(){const v=await Promise.resolve(10); console.log(v);} run();

/*
Expected Output:

10
*/
