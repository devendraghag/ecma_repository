/*
Program: 08 — rethrow after await
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: await
Concept: rethrow after await
What you will learn:
How to use await for this specific use case.
*/

async function run(){try{await Promise.reject(new Error("x"));}catch(e){throw new Error(`wrapped:${e.message}`);}} run().catch(e=>console.log(e.message));

/*
Expected Output:

wrapped:x
*/
