/*
Program: 08 — async enables await
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: async
Concept: async enables await
What you will learn:
How to use async for this specific use case.
*/

async function run(){const v=await Promise.resolve(5); return v*2;}
run().then(console.log);

/*
Expected Output:

10
*/
