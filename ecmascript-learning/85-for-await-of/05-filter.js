/*
Program: 05 — filter during consumption
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: for await...of
Concept: filter during consumption
What you will learn:
How to use for await...of for this use case.
*/

async function* gen(){yield 1;yield 2;yield 3;} (async()=>{for await(const v of gen()) if(v%2===1) console.log(v);})();

/*
Expected Output:

1
3
*/
