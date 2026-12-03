/*
Program: 07 — finally can replace outcome if it throws
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Promise.finally()
Concept: finally can replace outcome if it throws
What you will learn:
How to use Promise.finally() for this use case.
*/

Promise.resolve("ok").finally(()=>{throw new Error("cleanup failed");}).catch(e=>console.log(e.message));

/*
Expected Output:

cleanup failed
*/
