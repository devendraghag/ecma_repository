/*
Program: 09 — sequential async flow
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Promises
Concept: sequential async flow
What you will learn:
How to use Promises for this specific use case.
*/

const step=n=>Promise.resolve(n+1);
step(1).then(step).then(step).then(v=>console.log(v));

/*
Expected Output:

4
*/
