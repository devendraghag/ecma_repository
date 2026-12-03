/*
Program: 02 — finally after rejection
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promise.finally()
Concept: finally after rejection
What you will learn:
How to use Promise.finally() for this use case.
*/

Promise.reject(new Error("bad")).finally(()=>console.log("cleanup")).catch(e=>console.log(e.message));

/*
Expected Output:

cleanup
bad
*/
