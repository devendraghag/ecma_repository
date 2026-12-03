/*
Program: 07 — error propagation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Promises
Concept: error propagation
What you will learn:
How to use Promises for this specific use case.
*/

Promise.resolve().then(()=>{throw new Error("boom");}).catch(e=>console.log(e.message));

/*
Expected Output:

boom
*/
