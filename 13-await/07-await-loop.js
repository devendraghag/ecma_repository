/*
Program: 07 — await in loop
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: await
Concept: await in loop
What you will learn:
How to use await for this specific use case.
*/

async function run(){for(const n of [1,2,3]) console.log(await Promise.resolve(n));} run();

/*
Expected Output:

1
2
3
*/
