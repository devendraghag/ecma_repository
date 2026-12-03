/*
Program: 07 — sequential delayed consumption
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Medium-Hard
Feature: for await...of
Concept: sequential delayed consumption
What you will learn:
How to use for await...of for this use case.
*/

async function* gen(){for(const v of ["A","B"]){await new Promise(r=>setTimeout(r,1)); yield v;}} (async()=>{for await(const v of gen()) console.log(v);})();

/*
Expected Output:

A
B
*/
