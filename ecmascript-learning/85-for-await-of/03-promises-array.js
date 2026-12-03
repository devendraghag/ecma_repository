/*
Program: 03 — consume iterable of Promises
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: for await...of
Concept: consume iterable of Promises
What you will learn:
How to use for await...of for this use case.
*/

(async()=>{for await(const v of [Promise.resolve("A"),Promise.resolve("B")]) console.log(v);})();

/*
Expected Output:

A
B
*/
