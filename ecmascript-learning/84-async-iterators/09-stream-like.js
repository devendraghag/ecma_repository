/*
Program: 09 — stream-like delayed sequence
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Async Iterators
Concept: stream-like delayed sequence
What you will learn:
How to use Async Iterators for this use case.
*/

async function* stream(){for(const x of ["A","B"]) {await Promise.resolve(); yield x;}} (async()=>{const it=stream(); console.log((await it.next()).value);})();

/*
Expected Output:

A
*/
