/*
Program: 09 — compose async functions
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: async
Concept: compose async functions
What you will learn:
How to use async for this specific use case.
*/

async function one(){return 1;}
async function two(){return (await one())+1;}
two().then(console.log);

/*
Expected Output:

2
*/
