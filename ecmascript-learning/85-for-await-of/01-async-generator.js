/*
Program: 01 — consume async generator
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: for await...of
Concept: consume async generator
What you will learn:
How to use for await...of for this use case.
*/

async function* gen(){yield 1;yield 2;} (async()=>{for await(const v of gen()) console.log(v);})();

/*
Expected Output:

1
2
*/
