/*
Program: 06 — await Promise.all
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: await
Concept: await Promise.all
What you will learn:
How to use await for this specific use case.
*/

async function run(){const [a,b]=await Promise.all([Promise.resolve(1),Promise.resolve(2)]); console.log(a+b);} run();

/*
Expected Output:

3
*/
