/*
Program: 03 — throw becomes rejection
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: async
Concept: throw becomes rejection
What you will learn:
How to use async for this specific use case.
*/

async function fail(){throw new Error("bad");}
fail().catch(e=>console.log(e.message));

/*
Expected Output:

bad
*/
