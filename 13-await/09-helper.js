/*
Program: 09 — await helper function
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: await
Concept: await helper function
What you will learn:
How to use await for this specific use case.
*/

const get=async n=>n*2;
async function run(){console.log(await get(6));} run();

/*
Expected Output:

12
*/
