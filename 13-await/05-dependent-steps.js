/*
Program: 05 — dependent operation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: await
Concept: dependent operation
What you will learn:
How to use await for this specific use case.
*/

async function run(){const user=await Promise.resolve({id:2}); const order=await Promise.resolve(user.id*100); console.log(order);} run();

/*
Expected Output:

200
*/
