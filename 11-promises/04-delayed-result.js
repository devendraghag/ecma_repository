/*
Program: 04 — asynchronous completion
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Medium
Feature: Promises
Concept: asynchronous completion
What you will learn:
How to use Promises for this specific use case.
*/

new Promise(resolve=>setTimeout(()=>resolve("done"),10)).then(v=>console.log(v));

/*
Expected Output:

done
*/
