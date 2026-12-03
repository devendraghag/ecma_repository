/*
Program: 01 — finally after fulfillment
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promise.finally()
Concept: finally after fulfillment
What you will learn:
How to use Promise.finally() for this use case.
*/

Promise.resolve("ok").finally(()=>console.log("cleanup")).then(console.log);

/*
Expected Output:

cleanup
ok
*/
