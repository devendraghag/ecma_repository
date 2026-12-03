/*
Program: 02 — mixed fulfillment and rejection
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promise.allSettled()
Concept: mixed fulfillment and rejection
What you will learn:
How to use Promise.allSettled() for this use case.
*/

Promise.allSettled([Promise.resolve("ok"),Promise.reject(new Error("bad"))]).then(r=>console.log(r.map(x=>x.status).join(",")));

/*
Expected Output:

fulfilled,rejected
*/
